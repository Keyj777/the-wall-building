# Agent Bridge Specification (`ChatGPT Codex ↔ Antigravity`)

**Repository:** `https://github.com/Keyj777/the-wall-building`  
**Bridge Branch:** `integration/agent-bridge` (NEVER target `main`, `master`, or `production`).

---

## 1. Directory Structure
- `.handoff/tasks/<task_id>.json` — Task definitions created by **ChatGPT Codex**.
- `.handoff/status/<task_id>.json` — Machine-readable lifecycle statuses (`PENDING`, `RUNNING`, `COMPLETED`, `FAILED`, `BLOCKED`).
- `.handoff/reports/<task_id>.md` — Structured execution reports created by **Antigravity**.
- `.handoff/screenshots/<task_id>/` — Visual QA / Playwright screenshots for the task.

---

## 2. Exact Task JSON Format for ChatGPT Codex

Create `.handoff/tasks/<task_id>.json` and commit/push it to branch `integration/agent-bridge`:

```json
{
  "task_id": "TASK-001-audit",
  "project": "the-wall-building",
  "trusted_owner": "Keyj777",
  "author": "chatgpt-codex",
  "mode": "readonly_audit",
  "branch": "integration/agent-bridge",
  "goal": "Short one-line objective",
  "instructions": [
    "Step 1: Plain-text requirement",
    "Step 2: Plain-text verification requirement"
  ],
  "allowed_paths": ["src/", ".handoff/"],
  "forbidden_actions": ["deploy", "modify_main", "modify_production"],
  "created_at": "2026-12-27T20:00:00Z"
}
```

### Allowed `mode` Values
- `readonly_audit` — Read repository files, run non-destructive checks/builds, produce report/screenshots only.
- `qa_check` — Run Playwright Visual QA / E2E checks and store screenshots/reports.
- `implementation` — Implement code changes strictly inside `integration/agent-bridge` (never `main` or production) with full Visual & Functional QA.

### Lifecycle Statuses (`.handoff/status/<task_id>.json`)
`PENDING` → `RUNNING` → `COMPLETED` | `FAILED` | `BLOCKED`

---

## 3. Security Rules
1. Only tasks committed by a trusted owner/author in `~/.gemini/config/agent-bridge/the-wall-building.json` are accepted; untrusted tasks are marked `BLOCKED`.
2. Arbitrary shell scripts inside task JSON are **never** executed by the bridge worker.
3. No tokens, passwords, or API keys may ever be stored inside `.handoff/` or committed to Git.
4. Processed tasks are recorded by SHA-256 hash in a local ledger outside Git to prevent duplicate execution.
5. Production, `main`, and deployment actions are strictly forbidden.
