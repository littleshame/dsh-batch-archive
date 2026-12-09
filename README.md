# dsh-batch-archive

A [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) plugin that
adds a **Batch archive** page to the sidebar for batch-archiving and restoring
sessions across workspaces.

See `docs/DETAIL.md` for functionality, usage, and limitations.

## Install

From the DSH Web UI: **Plugins → Add plugin**, then enter the package name.

```text
dsh-batch-archive
```

Or with the profile's plugin manager, passing the same npm spec.

## Features

- Pick a workspace (or all workspaces) to narrow the list.
- Filter by status (not archived / archived / all), by automation type
  (manual / subagent / scheduled / automated), and by keyword.
- Sort by last-activity time, newest or oldest first.
- Multi-select with checkboxes, a select-all control, and file-manager style
  Shift-range selection.
- Batch archive or restore in one action, with per-item failure reporting;
  failed items stay selected for a retry.
- Inherits the active DSH theme (colors and fonts) in light and dark mode.

## How archiving works

It uses DSH's native Workspace archive set: an archived session is hidden from
grouping surfaces and blocked from running model steps until restored. Nothing
is deleted, and workspace accounting is untouched, so restoring returns the
session to its previous position.

## Development

The bundle is a linked local package while developing:

```powershell
# install the working copy into the current profile
# (Plugins → Add plugin → choose this directory)
```

Edit `client.js` for the browser UI (`index.js` is the Host half, intentionally
empty) and refresh the page to pick up changes.

## License

MIT
