#!/bin/zsh
set -euo pipefail

LABEL="com.thewallbuilding.agent-bridge"
PLIST="$HOME/Library/LaunchAgents/${LABEL}.plist"
REPO="/Users/mr.sazonov/.gemini/antigravity/scratch/the-wall-building"
WORKER="${REPO}/scripts/agent-bridge/bridge_worker.py"
UID_NUM="$(id -u)"

case "${1:-status}" in
  start)
    if [[ ! -f "$PLIST" ]]; then
      echo "Missing plist: $PLIST" >&2
      exit 1
    fi
    launchctl enable "gui/${UID_NUM}/${LABEL}" 2>/dev/null || true
    launchctl bootstrap "gui/${UID_NUM}" "$PLIST" 2>/dev/null || launchctl kickstart -k "gui/${UID_NUM}/${LABEL}"
    echo "Started launchd agent: ${LABEL}"
    ;;
  stop)
    launchctl bootout "gui/${UID_NUM}/${LABEL}" 2>/dev/null || launchctl unload "$PLIST" 2>/dev/null || true
    echo "Stopped launchd agent: ${LABEL}"
    ;;
  disable)
    launchctl bootout "gui/${UID_NUM}/${LABEL}" 2>/dev/null || launchctl unload -w "$PLIST" 2>/dev/null || true
    launchctl disable "gui/${UID_NUM}/${LABEL}" 2>/dev/null || true
    echo "Disabled launchd agent: ${LABEL}. (To also pause Antigravity sidecar, toggle 'The Wall Building Agent Bridge' OFF in Antigravity Automations.)"
    ;;
  status)
    echo "=== launchd status ==="
    launchctl print "gui/${UID_NUM}/${LABEL}" 2>/dev/null | head -n 20 || echo "${LABEL} is NOT loaded"
    echo "=== bridge task statuses ==="
    /usr/bin/python3 "$WORKER" --status
    ;;
  test-readonly)
    /usr/bin/python3 "$WORKER" --once --dry-run --skip-fetch --runner "bridge-ctl-test"
    ;;
  *)
    echo "Usage: $0 {start|stop|disable|status|test-readonly}" >&2
    exit 1
    ;;
esac
