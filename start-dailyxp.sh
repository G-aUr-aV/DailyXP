#!/usr/bin/env bash
set -e

cd -- "$(dirname -- "$(readlink -f -- "$0")")"

if [[ "${1:-}" == '--open' ]] && command -v xdg-open >/dev/null; then
    (sleep 3; xdg-open http://localhost:5173) &
fi

exec npm run dev
