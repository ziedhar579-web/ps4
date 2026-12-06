#!/usr/bin/env bash
# SISKYL GoldHEN host - serveur HTTP local (Linux / macOS)
# Usage: ./start-host.sh [port]
set -e
ROOT="$(cd "$(dirname "$0")" && pwd)"
PORT="${1:-8080}"
cd "$ROOT"
exec python3 "$ROOT/serve.py" "$PORT"
