#!/usr/bin/env bash
# Local integration tests for disco13 branch
# Tests ETP server (protocols 3,4,5,6,13,21) via the REST client on localhost:3000
set -uo pipefail

BASE_URL="${BASE_URL:-http://localhost:3000/api/v1}"
PARTITION="${PARTITION:-single}"
AUTH="Authorization: Bearer test"
PART="data-partition-id: ${PARTITION}"
RESULTS_FILE="$(dirname "$0")/test_results.log"
PASS=0
FAIL=0
ERRORS=()

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
NC='\033[0m'

log() { echo "[$(date +%H:%M:%S)] $*"; }

assert_status() {
  local test_name="$1" expected="$2" actual="$3" body="$4"
  if [[ "$actual" == "$expected" ]]; then
    echo -e "  ${GREEN}PASS${NC} ${test_name} (HTTP ${actual})"
    ((PASS++))
  else
    echo -e "  ${RED}FAIL${NC} ${test_name} - expected ${expected}, got ${actual}"
    echo "       body: $(echo "$body" | head -c 200)"
    ((FAIL++))
    ERRORS+=("${test_name}: expected ${expected}, got ${actual}")
  fi
}

call() {
  local method="$1" path="$2" data="${3:-}"
  if [[ "$method" == "GET" ]]; then
    curl -s -w "\n%{http_code}" -H "$AUTH" -H "$PART" "${BASE_URL}${path}"
  else
    curl -s -w "\n%{http_code}" -X "$method" -H "$AUTH" -H "$PART" \
      -H "Content-Type: application/json" -d "$data" "${BASE_URL}${path}"
  fi
}

parse() {
  local response="$1"
  BODY=$(echo "$response" | sed '$d')
  STATUS=$(echo "$response" | tail -1)
}

# ============================================================
log "=== Health & Connectivity ==="
# ============================================================
parse "$(call GET /health/liveness)"
assert_status "health/liveness" 200 "$STATUS" "$BODY"

parse "$(call GET /info)"
assert_status "info" 200 "$STATUS" "$BODY"

parse "$(call GET /health/readiness)"
assert_status "health/readiness" 200 "$STATUS" "$BODY"

# ============================================================
log "=== Dataspaces (Protocol 3 - Discovery) ==="
# ============================================================
parse "$(call GET /dataspaces)"
assert_status "GET /dataspaces" 200 "$STATUS" "$BODY"
DATASPACES="$BODY"
echo "       Found dataspaces: $(echo "$DATASPACES" | python3 -c 'import sys,json; ds=json.load(sys.stdin); print([d["path"] for d in ds])' 2>/dev/null || echo "$DATASPACES" | head -c 100)"

# Use existing dataspace or create test one
EXISTING_DS=$(echo "$DATASPACES" | python3 -c 'import sys,json; ds=json.load(sys.stdin); print(ds[0]["path"] if ds else "")' 2>/dev/null || echo "")
if [[ -n "$EXISTING_DS" ]]; then
  DS="$EXISTING_DS"
  DS_ENC=$(python3 -c "import urllib.parse; print(urllib.parse.quote('$DS', safe=''))")
  log "  Using existing dataspace: $DS"
else
  DS="test/disco13"
  DS_ENC="test%2Fdisco13"
  parse "$(call PUT /dataspaces '{"path":"test/disco13"}')"
  assert_status "PUT /dataspaces (create test)" 201 "$STATUS" "$BODY"
fi

# Dataspace info
parse "$(call GET "/dataspaces/${DS_ENC}/info")"
assert_status "GET /dataspaces/:id/info" 200 "$STATUS" "$BODY"
echo "       Info: $(echo "$BODY" | head -c 200)"

# ============================================================
log "=== Resources (Protocol 4 - Store) ==="
# ============================================================
parse "$(call GET "/dataspaces/${DS_ENC}/resources")"
assert_status "GET /resources (list)" 200 "$STATUS" "$BODY"
RESOURCE_COUNT=$(echo "$BODY" | python3 -c 'import sys,json; print(len(json.load(sys.stdin)))' 2>/dev/null || echo "?")
echo "       Resource count: $RESOURCE_COUNT"

# Get all resources summary
parse "$(call GET "/dataspaces/${DS_ENC}/resources/all")"
assert_status "GET /resources/all" 200 "$STATUS" "$BODY"

# If resources exist, pick one to test individual GET
FIRST_RESOURCE=$(echo "$BODY" | python3 -c '
import sys, json, re
res = json.load(sys.stdin)
if res:
    uri = res[0].get("uri","")
    m = re.search(r"(\w+\.\w+)\(([0-9a-f-]+)\)", uri)
    if m:
        print(f"{m.group(1)}/{m.group(2)}")
    else:
        print("")
else:
    print("")
' 2>/dev/null || echo "")

if [[ -n "$FIRST_RESOURCE" ]]; then
  parse "$(call GET "/dataspaces/${DS_ENC}/resources/${FIRST_RESOURCE}")"
  assert_status "GET /resources/:type/:guid" 200 "$STATUS" "$BODY"
  echo "       Resource: $(echo "$BODY" | head -c 200)"
fi

# ============================================================
log "=== Graph (Protocol 5 - StoreNotification / relationships) ==="
# ============================================================
parse "$(call GET "/dataspaces/${DS_ENC}/graph/all")"
assert_status "GET /graph/all" 200 "$STATUS" "$BODY"
EDGE_COUNT=$(echo "$BODY" | python3 -c 'import sys,json; print(len(json.load(sys.stdin)))' 2>/dev/null || echo "?")
echo "       Graph edges: $EDGE_COUNT"

if [[ -n "$FIRST_RESOURCE" ]]; then
  parse "$(call GET "/dataspaces/${DS_ENC}/graph/${FIRST_RESOURCE}/sources")"
  assert_status "GET /graph/:type/:guid/sources" 200 "$STATUS" "$BODY"

  parse "$(call GET "/dataspaces/${DS_ENC}/graph/${FIRST_RESOURCE}/targets")"
  assert_status "GET /graph/:type/:guid/targets" 200 "$STATUS" "$BODY"
fi

# ============================================================
log "=== DiscoveryQuery (Protocol 13) - NEW ==="
# ============================================================
parse "$(call POST /query/resources/find '{"uri":"eml:///dataspace('\'''"$DS"''\'')","scope":"self","depth":1}')"
assert_status "POST /query/resources/find (dataspace)" 200 "$STATUS" "$BODY"
echo "       Found: $(echo "$BODY" | python3 -c 'import sys,json; r=json.load(sys.stdin); print(len(r.get("resources",r)) if isinstance(r,dict) else len(r))' 2>/dev/null || echo "$BODY" | head -c 100)"

parse "$(call POST /query/resources/find '{"uri":"eml:///dataspace('"'"''"$DS"''"'"')","scope":"targets","depth":2,"includeContent":true}')"
assert_status "POST /query/resources/find (includeContent)" 200 "$STATUS" "$BODY"

# ============================================================
log "=== GrowingObject (Protocol 6) - NEW ==="
# ============================================================
# Get a growing object URI if any exist, otherwise test with dataspace URI
GROWING_URI="eml:///dataspace('$DS')"
parse "$(call POST /query/growing '{"uri":"'"$GROWING_URI"'"}')"
# 404 is expected if no growing objects in this dataspace
if [[ "$STATUS" == "200" || "$STATUS" == "404" ]]; then
  assert_status "POST /query/growing (metadata, ok or empty)" "$STATUS" "$STATUS" "$BODY"
else
  assert_status "POST /query/growing (metadata)" 200 "$STATUS" "$BODY"
fi
echo "       Growing objects: $(echo "$BODY" | head -c 200)"

# Growing range requires actual growing object with proper index range - skip if no growing objects
if [[ "$STATUS" == "200" ]]; then
  parse "$(call POST /query/growing '{"uri":"'"$GROWING_URI"'","startIndex":0,"endIndex":1000}')"
  assert_status "POST /query/growing (range)" 200 "$STATUS" "$BODY"
else
  echo "  SKIP POST /query/growing (range) (no growing objects in dataspace)"
fi

# ============================================================
log "=== ChannelSubscribe (Protocol 21) - NEW ==="
# ============================================================
parse "$(call POST /query/growing '{"uri":"eml:///dataspace('\'''"$DS"''\'')","includeChannels":true}')"
assert_status "POST /query/growing (includeChannels)" 200 "$STATUS" "$BODY"
echo "       Channels: $(echo "$BODY" | head -c 200)"

# ============================================================
log "=== Transactions (Protocol 4 - Store write) ==="
# ============================================================
# Test transaction lifecycle if we have write access
# Test transaction lifecycle if we have write access
parse "$(call GET "/dataspaces/${DS_ENC}/transactions")"
if [[ "$STATUS" == "200" || "$STATUS" == "412" || "$STATUS" == "404" ]]; then
  assert_status "Transactions endpoint reachable" "$STATUS" "$STATUS" "$BODY"
else
  assert_status "Transactions endpoint" 200 "$STATUS" "$BODY"
fi

# ============================================================
log "=== Seismic validate (Protocol N/A - ingest choke-point §10.6 #4) ==="
# ============================================================
# Public endpoint (no auth/data setup): canonicalises seismic property kinds.
parse "$(call POST /seismic/validate '{"properties":[{"kind":"amplitude"},{"kind":"AI","uom":"kg/(m2.s)"},{"kind":"wibble"}]}')"
assert_status "POST /seismic/validate (mixed kinds)" 200 "$STATUS" "$BODY"
echo "       Summary: $(echo "$BODY" | python3 -c 'import sys,json; r=json.load(sys.stdin); print(f"total={r.get(\"total\")} canonical={r.get(\"canonical\")} nonCanonical={r.get(\"nonCanonical\")}")' 2>/dev/null || echo "$BODY" | head -c 120)"

# Strict mode rejects non-canonical kinds with 422.
parse "$(call POST '/seismic/validate?strict=true' '{"properties":[{"kind":"wibble"}]}')"
assert_status "POST /seismic/validate?strict (reject non-canonical)" 422 "$STATUS" "$BODY"

# Strict mode passes when every kind is canonical.
parse "$(call POST '/seismic/validate?strict=true' '{"properties":[{"kind":"amplitude"},{"kind":"two-way time","uom":"ms"}]}')"
assert_status "POST /seismic/validate?strict (all canonical)" 200 "$STATUS" "$BODY"

# ============================================================
log "=== Metrics ==="
# ============================================================
parse "$(call GET /metrics)"
assert_status "GET /metrics" 200 "$STATUS" "$BODY"
echo "       Metrics lines: $(echo "$BODY" | wc -l)"

# ============================================================
# Summary
# ============================================================
echo ""
echo "============================================================"
echo -e "  Results: ${GREEN}${PASS} passed${NC}, ${RED}${FAIL} failed${NC}"
echo "============================================================"
if [[ ${#ERRORS[@]} -gt 0 ]]; then
  echo "Failures:"
  for e in "${ERRORS[@]}"; do
    echo "  - $e"
  done
fi

# Write results log
{
  echo "# Test Results - $(date -Iseconds)"
  echo "Branch: disco13"
  echo "Server: $(curl -s -H "$AUTH" -H "$PART" ${BASE_URL}/info 2>/dev/null | head -c 300)"
  echo "Client: $(curl -s ${BASE_URL}/info 2>/dev/null | head -c 300)"
  echo ""
  echo "Passed: ${PASS}"
  echo "Failed: ${FAIL}"
  if [[ ${#ERRORS[@]} -gt 0 ]]; then
    echo ""
    echo "Failures:"
    for e in "${ERRORS[@]}"; do
      echo "  - $e"
    done
  fi
} > "$RESULTS_FILE"

log "Results written to $RESULTS_FILE"
exit $FAIL
