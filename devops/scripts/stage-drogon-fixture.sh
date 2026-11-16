#!/usr/bin/env bash
# Stage the Demo_Drogon fixture (EPC + HDF5) into a destination directory.
#
# Two sizes exist:
#   * small  - data/Demo_Drogon.{epc,h5} committed in THIS repo (~370 KB + ~2.2 MB,
#              whitelisted in .gitignore). This is what CI and the Bruno/Postman
#              Drogon suites use.
#   * full   - the complete Drogon model (tens of MB of HDF5). Never committed here;
#              for local testing point DROGON_DATA_DIR at a directory holding
#              Demo_Drogon.epc + Demo_Drogon.h5 (e.g. an open-etp-server/data checkout).
#
# Usage:  stage-drogon-fixture.sh <dest-dir>
# Exit:   0 when Demo_Drogon.epc is present in <dest-dir>, 1 otherwise
#         (callers skip the Drogon folder).
set -uo pipefail

DEST="${1:?usage: $0 <dest-dir>}"
FILES="Demo_Drogon.epc Demo_Drogon.h5"
REPO_ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
SRC_DIR="${DROGON_DATA_DIR:-$REPO_ROOT/data}"

if [ ! -f "$SRC_DIR/Demo_Drogon.epc" ]; then
  echo "Drogon fixture unavailable: $SRC_DIR/Demo_Drogon.epc not found; Drogon folder will be skipped."
  exit 1
fi

mkdir -p "$DEST"
if [ "$(cd "$SRC_DIR" && pwd)" = "$(cd "$DEST" && pwd)" ]; then
  echo "Drogon fixture already in place: $DEST"
else
  for f in $FILES; do
    [ -f "$SRC_DIR/$f" ] && cp "$SRC_DIR/$f" "$DEST/$f"
  done
  echo "Drogon fixture staged: $SRC_DIR -> $DEST"
fi

ls -l "$DEST"/Demo_Drogon.* 2>/dev/null
