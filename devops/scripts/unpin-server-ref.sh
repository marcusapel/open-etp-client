#!/usr/bin/env bash
# ---------------------------------------------------------------------------
# unpin-server-ref.sh
#
# TEMPORARY tooling for the coordinated RESQML 2.3 work on the `disco13`
# feature branches of open-etp-client and open-etp-server.
#
# The client carries cross-repo scaffolding (marked with `TEMP-SERVER-PIN`) in:
#   - `.gitlab-ci.yml`                        (pins RDMS_ETP_IMAGE to disco13)
#   - `devops/osdu/build/open-etp-client.yml` (bruno smoke vs the disco13 server)
# so the docker-compose integration tests run against the open-etp-server image
# built from the `disco13` branch instead of `main`.
#
# Run this script to REVERT that scaffolding once BOTH repositories have merged
# their `disco13` work to `main`. It removes the marked block(s) from both files,
# after which config.default.env's default (open-etp-server-main:latest) applies
# again.
#
# Usage:
#   ./devops/scripts/unpin-server-ref.sh          # remove the pin(s) (default)
#   ./devops/scripts/unpin-server-ref.sh --check   # report if pin(s) are present
# ---------------------------------------------------------------------------
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
START='>>> TEMP-SERVER-PIN'
END='<<< TEMP-SERVER-PIN'

# Every file that may carry a TEMP-SERVER-PIN block (image pin + bruno smoke).
PINNED_FILES=(
  "$REPO_ROOT/.gitlab-ci.yml"
  "$REPO_ROOT/devops/osdu/build/open-etp-client.yml"
)

found_any=0
for f in "${PINNED_FILES[@]}"; do
  [[ -f "$f" ]] || continue
  grep -qF "$START" "$f" && found_any=1
done

if [[ "$found_any" -eq 0 ]]; then
  echo ">> No TEMP-SERVER-PIN block found in any pinned file (already reverted)."
  exit 0
fi

if [[ "${1:-}" == "--check" ]]; then
  for f in "${PINNED_FILES[@]}"; do
    [[ -f "$f" ]] || continue
    if grep -qF "$START" "$f"; then
      echo ">> TEMP-SERVER-PIN block(s) present in ${f#$REPO_ROOT/}:"
      sed -n "/$START/,/$END/p" "$f"
      echo
    fi
  done
  exit 0
fi

# Delete every line from a start marker to the matching end marker (inclusive)
# in each pinned file.
for f in "${PINNED_FILES[@]}"; do
  [[ -f "$f" ]] || continue
  if grep -qF "$START" "$f"; then
    sed -i "/$START/,/$END/d" "$f"
    echo ">> Removed TEMP-SERVER-PIN block(s) from ${f#$REPO_ROOT/}."
  fi
done

echo ">> Integration tests now use config.default.env (open-etp-server-main:latest)."
echo ">> Review + commit the change:"
echo "     git -C \"$REPO_ROOT\" add ${PINNED_FILES[*]/#$REPO_ROOT\//} && git -C \"$REPO_ROOT\" commit -m 'chore: unpin integration server image + bruno smoke back to main'"
