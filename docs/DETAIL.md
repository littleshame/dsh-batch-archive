# Batch archive

Batch-archive and restore DeepSeek Harness sessions across workspaces, without
opening any conversation.

## What it does

- Choose a workspace (or "All workspaces") to narrow the session list.
- Filter by status (not archived / archived), by automation type (manual /
  subagent / scheduled / automated), and by keyword over the session title.
- Sort by last-activity time, newest or oldest first.
- Multi-select with per-row checkboxes, a select-all control, and file-manager
  range selection: click a row, then Shift-click another to select every row in
  between (repeated Shift-clicks extend the run), then archive or restore every
  selected session in one action.
- The interface inherits the active DSH theme (colors and fonts), in both light
  and dark mode.

## What "archive" means

Archiving uses DSH's native Workspace archive set. An archived session is hidden
from grouping surfaces and is blocked from running model steps until restored.
Workspace accounting is untouched, so restoring returns the session to its
previous position. Restoring is always possible from this page's "Archived"
view.

## Usage

1. Open the sidebar and click **Batch archive**.
2. Pick a workspace and the filters you want.
3. Tick the sessions to archive (or use **Select all**).
4. Choose whether to stop running work, then click **Archive N**.
5. Switch the status filter to **Archived** to review or restore sessions.

Selection is scoped to the current view: changing the workspace, status, type or
search term drops selected sessions that are no longer visible, so one button
press never acts on rows you cannot see. A failed item stays ticked for a retry.

## Limitations

- "Scheduled" automation is detected from the Host schedule catalog: it covers
  sessions a task targets (`session` and `new_once` targets) and sessions
  involved in task management. A `new` target creates a fresh session on every
  delivery with no durable link back to the task, so those sessions cannot be
  identified as scheduled afterwards.
- A running session is archived only when "Stop running work" is enabled;
  otherwise that item is reported as still running and left selected for retry.
- Sessions whose logs no longer exist report "Session not found" per item; the
  remaining selection still archives.
