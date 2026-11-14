# Local Testing - disco13 branch

## Setup

Both containers run on the `drogonresqml_default` Docker network, sharing the existing PostgreSQL.

### Running containers

| Container | Image | Port |
|---|---|---|
| `drogonresqml-etp-server-1` | `open-etp-server-disco13:latest` | 9002 |
| `etp-client-disco13` | `open-etp-client-disco13:latest` | 3000 (→80) |
| `drogonresqml-postgres-1` | `postgres:latest` | 5432 |

### Quick commands

```bash
# Run all tests
bash localtest/run_tests.sh

# Manual curl (always include these headers)
curl -H "Authorization: Bearer test" -H "data-partition-id: single" \
  http://localhost:3000/api/v1/dataspaces

# Server logs
docker logs -f drogonresqml-etp-server-1

# Client logs
docker logs -f etp-client-disco13

# Restart server (preserves PG data)
docker restart drogonresqml-etp-server-1

# Rebuild from CI (after new push)
docker pull community.opengroup.org:5555/osdu/platform/domain-data-mgmt-services/reservoir/open-etp-server/open-etp-server-disco13:latest
docker stop drogonresqml-etp-server-1 && docker rm drogonresqml-etp-server-1
# Then re-run the docker run command from below
```

### Restore original setup

```bash
docker stop etp-client-disco13 && docker rm etp-client-disco13
docker stop drogonresqml-etp-server-1 && docker rm drogonresqml-etp-server-1
docker run -d --name drogonresqml-etp-server-1 --network drogonresqml_default -p 9002:9002 \
  -e POSTGRESQL_CONN_STRING="host=drogonresqml-postgres-1 port=5432 dbname=rddms user=foo password=bar" \
  -e RDMS_DATA_PARTITION_MODE=single -e RDMS_DATA_CONNECTIVITY_MODE=standalone \
  community.opengroup.org:5555/osdu/platform/domain-data-mgmt-services/reservoir/open-etp-server/open-etp-server-main:latest \
  openETPServer server --start --overwrite --authN none --authZ none
```

## Grid interop round-trip (GRDECL ⇄ RESQML IJK)

Cross-tool validation of the reservoir-grid lane: the etpclient TS builders map an
Eclipse/OPM corner-point deck (incl. **split faults**) to RESQML split coordinate
lines and back; [grid_roundtrip.py](grid_roundtrip.py) confirms the geometry +
properties against an **independent** tool (xtgeo), so a bug in our geometry code
cannot hide behind our own reader.

```bash
# Requires: npx tsc (compiled dist) + xtgeo/numpy in the venv
npx tsc
python localtest/grid_roundtrip.py
```

- `[1]` our GRDECL → TS round-trip → xtgeo reads it → compare per-corner XYZ + PORO
- `[2]` xtgeo writes a GRDECL → our importer round-trips it (read a foreign deck)
- `[3]` optional live full-store round-trip through the REST `/grids` routes:

```bash
GRID_REST_BASE=http://localhost:3001/api/v1 \
GRID_REST_DATASPACE=demo/grid \
GRID_REST_CRS_UUID=<crs-uuid> \
GRID_REST_TOKEN=test GRID_REST_PARTITION=single \
  python localtest/grid_roundtrip.py
```

The TS geometry transform does ~1M cells in <150 ms per direction, so the black
box [grid_ts_roundtrip.js](grid_ts_roundtrip.js) (`GRDECL → corner-point →
RESQML IJK → corner-point → GRDECL`) is cheap to run standalone too.
