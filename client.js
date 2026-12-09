window.__ModuleLoader__.load({
  id: '@local/dsh-batch-archive',
  factory(require) {
    const React = require('react');
    const {
      useMemo, useState, useEffect, useCallback, useSyncExternalStore,
    } = React;

    const NS = 'dsh-batch-archive';

    const zh = {
      panel: '批量归档',
      title: '批量归档',
      workspaceLabel: '工作区',
      workspaceAll: '全部工作区',
      searchPlaceholder: '搜索会话标题',
      sortLabel: '排序',
      sortNewest: '最近优先',
      sortOldest: '最早优先',
      statusLabel: '状态',
      statusAll: '全部',
      statusActive: '未归档',
      statusArchived: '已归档',
      automationLabel: '类型',
      automationAll: '全部会话',
      automationNormal: '普通',
      automationSubagent: '子代理',
      automationScheduled: '计划任务',
      automationAutomated: '自动化',
      selectedCount: '已选 {count} 项',
      selectAll: '全选',
      clearSelection: '清空',
      rangeHint: 'Shift + 点击可连续选择范围',
      stopActivity: '停止运行中任务',
      archiveAction: '归档',
      unarchiveAction: '取消归档',
      archiveBatch: '归档 {count} 项',
      unarchiveBatch: '取消归档 {count} 项',
      reportSuccessArchive: '已归档 {count} 个会话',
      reportSuccessUnarchive: '已恢复 {count} 个会话',
      reportFailed: '{count} 个失败',
      reportMore: '…另有 {count} 项未列出',
      reportDismiss: '关闭',
      working: '处理中…',
      emptyActive: '当前没有未归档的会话',
      emptyArchived: '没有已归档的会话',
      emptyNoMatch: '没有符合筛选条件的会话',
      emptyAll: '暂无会话',
      loading: '加载中…',
      loadError: '会话列表加载失败',
      retry: '重试',
      tagSubagent: '子代理',
      tagScheduled: '计划任务',
      tagArchived: '已归档',
      tagRunning: '运行中',
      errSessionActive: '会话正在运行（未停止）',
      errNotFound: '会话不存在',
      errUnknown: '归档失败',
    };

    const en = {
      panel: 'Batch archive',
      title: 'Batch archive',
      workspaceLabel: 'Workspace',
      workspaceAll: 'All workspaces',
      searchPlaceholder: 'Search session titles',
      sortLabel: 'Sort',
      sortNewest: 'Newest first',
      sortOldest: 'Oldest first',
      statusLabel: 'Status',
      statusAll: 'All',
      statusActive: 'Not archived',
      statusArchived: 'Archived',
      automationLabel: 'Type',
      automationAll: 'All sessions',
      automationNormal: 'Manual',
      automationSubagent: 'Subagent',
      automationScheduled: 'Scheduled',
      automationAutomated: 'Automated',
      selectedCount: '{count} selected',
      selectAll: 'Select all',
      clearSelection: 'Clear',
      rangeHint: 'Hold Shift and click to select a range',
      stopActivity: 'Stop running work',
      archiveAction: 'Archive',
      unarchiveAction: 'Restore',
      archiveBatch: 'Archive {count}',
      unarchiveBatch: 'Restore {count}',
      reportSuccessArchive: 'Archived {count} sessions',
      reportSuccessUnarchive: 'Restored {count} sessions',
      reportFailed: '{count} failed',
      reportMore: '\u2026and {count} more',
      reportDismiss: 'Dismiss',
      working: 'Working\u2026',
      emptyActive: 'No unarchived sessions here',
      emptyArchived: 'Nothing archived',
      emptyNoMatch: 'No sessions match your filters',
      emptyAll: 'No sessions yet',
      loading: 'Loading\u2026',
      loadError: 'Could not load sessions',
      retry: 'Retry',
      tagSubagent: 'Subagent',
      tagScheduled: 'Scheduled',
      tagArchived: 'Archived',
      tagRunning: 'Running',
      errSessionActive: 'Session is still running',
      errNotFound: 'Session not found',
      errUnknown: 'Archive failed',
    };

    const CSS = `
      .dba-page { display: flex; flex-direction: column; width: 100%; height: 100%; min-width: 0; min-height: 0; overflow: hidden; color: var(--dsw-alias-label-primary); background: var(--dsw-alias-bg-base); font-size: 14px; line-height: 1.6; }
      .dba-pageScroll { flex: 1; min-height: 0; overflow: auto; scrollbar-gutter: stable; }
      .dba-pageContent { max-width: 960px; margin: 0 auto; padding: 0 clamp(24px, 4vw, 48px) 48px; }
      .dba-heading { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px; padding-top: 28px; margin-bottom: 20px; }
      .dba-heading h1 { margin: 0; font-size: 20px; line-height: 28px; font-weight: 500; }
      .dba-toolbar { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px; margin-bottom: 12px; }
      .dba-fieldLabel { color: var(--dsw-alias-label-tertiary); font-size: 13px; }
      .dba-select, .dba-input { box-sizing: border-box; height: 32px; padding: 0 10px; border: 0.5px solid var(--dsw-alias-border-l3); border-radius: var(--dsw-radius-sm); background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-primary); font: inherit; font-size: 13px; line-height: 20px; }
      .dba-select:hover, .dba-input:hover { border-color: var(--dsw-alias-border-l2); }
      .dba-select:focus, .dba-input:focus { outline: none; border-color: var(--dsw-alias-state-business-primary); }
      .dba-select { max-width: 240px; }
      .dba-input::placeholder { color: var(--dsw-alias-label-caption); }
      .dba-search { position: relative; display: flex; flex: 1; min-width: 180px; align-items: center; }
      .dba-searchIcon { position: absolute; left: 10px; color: var(--dsw-alias-label-tertiary); pointer-events: none; display: flex; }
      .dba-search .dba-input { width: 100%; padding-left: 30px; }
      .dba-filters { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 20px; margin-bottom: 14px; }
      .dba-chipGroup { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
      .dba-chip { display: inline-flex; flex: none; align-items: center; height: 28px; padding: 0 10px; border: 0; border-radius: 14px; background: transparent; color: var(--dsw-alias-label-tertiary); font: inherit; font-size: 14px; line-height: 22px; white-space: nowrap; cursor: pointer; }
      .dba-chip:hover { background: var(--dsw-alias-interactive-bg-hover); }
      .dba-chip:disabled { opacity: 0.5; cursor: default; }
      .dba-chip-active { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }
      .dba-chip:focus-visible, .dba-btn:focus-visible, .dba-select:focus-visible, .dba-input:focus-visible, .dba-checkbox:focus-visible, .dba-reportDismiss:focus-visible { outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary)); outline-offset: 1px; }
      .dba-report { display: flex; align-items: flex-start; gap: 10px; margin: 0 0 14px; padding: 12px 14px; border-radius: 10px; background: var(--dsw-alias-bg-module-platform); color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 20px; }
      .dba-reportMain { flex: 1; min-width: 0; }
      .dba-reportFail { color: var(--dsw-alias-state-error-primary); }
      .dba-reportDismiss { flex: none; border: 0; background: transparent; color: var(--dsw-alias-label-secondary); font: inherit; font-size: 12px; cursor: pointer; padding: 0 4px; }
      .dba-reportDismiss:hover { background: var(--dsw-alias-interactive-bg-hover); border-radius: 4px; }
      .dba-list { display: flex; flex-direction: column; gap: 2px; margin: 0; padding: 0; list-style: none; }
      .dba-row { display: flex; align-items: center; gap: 12px; width: 100%; box-sizing: border-box; padding: 8px; border-radius: 12px; cursor: pointer; user-select: none; }
      .dba-row:hover { background: var(--dsw-alias-interactive-bg-hover); }
      .dba-row-selected { background: var(--dsw-alias-interactive-bg-hover); }
      .dba-checkbox { flex: none; width: 16px; height: 16px; margin: 0; accent-color: var(--dsw-alias-state-business-primary); cursor: pointer; }
      .dba-rowMain { flex: 1; min-width: 0; }
      .dba-rowTitle { overflow: hidden; font-weight: 500; line-height: 23px; text-overflow: ellipsis; white-space: nowrap; }
      .dba-rowTitleDim { color: var(--dsw-alias-label-tertiary); }
      .dba-rowMeta { display: block; margin-top: 2px; color: var(--dsw-alias-label-tertiary); font-size: 13px; line-height: 21px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .dba-rowSide { flex: none; display: flex; align-items: center; gap: 6px; }
      .dba-tag { display: inline-flex; align-items: center; height: 20px; padding: 0 8px; border-radius: 10px; background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-secondary); font-size: 11px; line-height: 18px; white-space: nowrap; }
      .dba-tagAccent { color: var(--dsw-alias-state-business-primary); }
      .dba-tagRunning { color: var(--dsw-alias-state-success-primary); }
      .dba-empty { display: flex; flex-direction: column; align-items: center; padding: 48px 20px; text-align: center; color: var(--dsw-alias-label-tertiary); font-size: 14px; }
      .dba-emptyTitle { margin: 0 0 12px; color: var(--dsw-alias-label-tertiary); font-size: 14px; line-height: 1.6; font-weight: 400; }
      .dba-actionbar { flex: none; border-top: 0.5px solid var(--dsw-alias-border-l3); background: var(--dsw-alias-bg-base); }
      .dba-actionbarInner { max-width: 960px; margin: 0 auto; padding: 10px clamp(24px, 4vw, 48px); display: flex; flex-wrap: wrap; align-items: center; gap: 12px; }
      .dba-btn { display: inline-flex; align-items: center; justify-content: center; gap: 6px; height: 32px; padding: 0 14px; border: 0.5px solid transparent; border-radius: 16px; font: inherit; font-size: 13px; line-height: 20px; font-weight: 500; cursor: pointer; white-space: nowrap; }
      .dba-btn:disabled { opacity: 0.5; cursor: default; }
      .dba-btnPrimary { background: var(--dsw-alias-button-info-fill); color: var(--dsw-alias-label-on-color); }
      .dba-btnPrimary:hover:not(:disabled) { background: var(--dsw-alias-button-info-hover); }
      .dba-btnOutline { background: transparent; border-color: var(--dsw-alias-border-l3); color: var(--dsw-alias-label-primary); }
      .dba-btnOutline:hover:not(:disabled) { background: var(--dsw-alias-interactive-bg-hover); }
      .dba-btnDanger { background: transparent; border-color: var(--dsw-alias-border-l3); color: var(--dsw-alias-state-error-primary); }
      .dba-btnDanger:hover:not(:disabled) { background: var(--dsw-alias-interactive-bg-hover-danger); }
      .dba-spacer { flex: 1; }
      .dba-stopToggle { display: inline-flex; align-items: center; gap: 6px; color: var(--dsw-alias-label-secondary); font-size: 13px; cursor: pointer; }
      .dba-stopToggle input { margin: 0; accent-color: var(--dsw-alias-state-business-primary); }
    `;

    function cx() {
      const out = [];
      for (let i = 0; i < arguments.length; i++) if (arguments[i]) out.push(arguments[i]);
      return out.join(' ');
    }

    function fmt(t, key, count) {
      return t(key).replace(/\{count\}/g, String(count));
    }

    const timeFormatter = new Intl.DateTimeFormat(undefined, {
      year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit',
    });
    function formatTime(ms) {
      if (!ms || !Number.isFinite(ms)) return '';
      return timeFormatter.format(new Date(ms));
    }

    function describeError(t, err) {
      const rpc = err && err.rpcError;
      const code = rpc ? rpc.code : undefined;
      if (code === 'workspace/session-active') return t('errSessionActive');
      if (code === 'session/not-found') return t('errNotFound');
      const msg = err && (err.message || String(err));
      return msg || t('errUnknown');
    }

    function IconArchive(props) {
      const size = props && props.size ? props.size : 16;
      return React.createElement('svg', {
        viewBox: '0 0 48 48', width: size, height: size, 'aria-hidden': true, fill: 'none',
      },
        React.createElement('rect', { x: 10, y: 14, width: 28, height: 22, rx: 3, stroke: 'currentColor', strokeWidth: 3 }),
        React.createElement('path', { d: 'M10 21.5h28', stroke: 'currentColor', strokeWidth: 3 }),
        React.createElement('path', { d: 'M24 26.5v9', stroke: 'currentColor', strokeWidth: 3, strokeLinecap: 'round' }),
        React.createElement('path', { d: 'm19.5 31.5 4.5 4 4.5-4', stroke: 'currentColor', strokeWidth: 3, strokeLinecap: 'round', strokeLinejoin: 'round' }),
      );
    }

    function IconSearch() {
      return React.createElement('svg', { viewBox: '0 0 24 24', width: 14, height: 14, fill: 'none', 'aria-hidden': true },
        React.createElement('circle', { cx: 11, cy: 11, r: 6, stroke: 'currentColor', strokeWidth: 1.8 }),
        React.createElement('path', { d: 'm20 20-4-4', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' }),
      );
    }

    function PanelIcon(props) {
      return React.createElement(IconArchive, { size: props.size });
    }

    function Chip(props) {
      return React.createElement('button', {
        type: 'button',
        role: 'radio',
        'aria-checked': props.active ? 'true' : 'false',
        className: cx('dba-chip', props.active && 'dba-chip-active'),
        disabled: props.disabled === true,
        onClick: props.onClick,
      }, props.label);
    }

    function ArchivePage(props) {
      const { t, workspaces, sessions, scheduleRemote, remote } = props;

      const [workspaceId, setWorkspaceId] = useState('');
      const [statusFilter, setStatusFilter] = useState('active');
      const [automationFilter, setAutomationFilter] = useState('all');
      const [sortOrder, setSortOrder] = useState('desc');
      const [keyword, setKeyword] = useState('');
      const [selected, setSelected] = useState(() => new Set());
      const [anchorId, setAnchorId] = useState(null);
      const [stopActivity, setStopActivity] = useState(true);
      const [busy, setBusy] = useState(false);
      const [report, setReport] = useState(null);
      const [scheduledIds, setScheduledIds] = useState(() => new Set());

      const subscribeWs = useCallback((cb) => workspaces.list.subscribe(cb), [workspaces]);
      const getWs = useCallback(() => workspaces.list.getSnapshot(), [workspaces]);
      const ws = useSyncExternalStore(subscribeWs, getWs);

      const subscribeSs = useCallback((cb) => sessions.list.subscribe(cb), [sessions]);
      const getSs = useCallback(() => sessions.list.getSnapshot(), [sessions]);
      const ss = useSyncExternalStore(subscribeSs, getSs);

      useEffect(() => {
        try { if (typeof sessions.refresh === 'function') sessions.refresh(); } catch (_e) { /* ignore */ }
      }, [sessions]);

      useEffect(() => {
        if (!scheduleRemote || typeof scheduleRemote.catalog !== 'function') {
          setScheduledIds(new Set());
          return undefined;
        }
        let disposed = false;
        const load = async () => {
          try {
            const res = await scheduleRemote.catalog();
            if (disposed) return;
            const ids = new Set();
            if (res && res.ok) {
              for (const task of res.value) {
                for (const id of task.involvedSessionIds || []) ids.add(id);
                const target = task.target;
                if (target && typeof target.sessionId === 'string') ids.add(target.sessionId);
              }
            }
            setScheduledIds(ids);
          } catch (_e) {
            if (!disposed) setScheduledIds(new Set());
          }
        };
        load();
        let off;
        try { off = remote && remote.$on ? remote.$on('schedule/changed', load) : undefined; } catch (_e) { off = undefined; }
        return () => { disposed = true; if (off) off(); };
      }, [scheduleRemote, remote]);

      const archivedSet = useMemo(() => new Set(ws.archivedSessionIds || []), [ws.archivedSessionIds]);

      const workspaceOptions = useMemo(() => {
        const items = ws.items || [];
        return items.map((w) => ({ id: w.workspaceId, title: w.title, count: (w.sessionIds || []).length }));
      }, [ws.items]);

      const rows = useMemo(() => {
        let allIds;
        if (workspaceId === '') {
          allIds = ss.ids || [];
        } else {
          const wsRow = (ws.items || []).find((w) => w.workspaceId === workspaceId);
          allIds = wsRow ? (wsRow.sessionIds || []) : [];
        }
        const seen = new Set();
        const out = [];
        const kw = keyword.trim().toLowerCase();
        for (const id of allIds) {
          if (seen.has(id)) continue;
          seen.add(id);
          const s = ss.byId[id];
          if (!s) continue;
          const isArchived = archivedSet.has(id);
          if (statusFilter === 'active' && isArchived) continue;
          if (statusFilter === 'archived' && !isArchived) continue;
          const isSubagent = s.origin === 'subagent';
          const isScheduled = scheduledIds.has(id);
          if (automationFilter === 'normal' && (isSubagent || isScheduled)) continue;
          if (automationFilter === 'subagent' && !isSubagent) continue;
          if (automationFilter === 'scheduled' && !isScheduled) continue;
          if (automationFilter === 'automated' && !(isSubagent || isScheduled)) continue;
          if (kw) {
            const hay = ((s.displayTitle || '') + ' ' + (s.title || '') + ' ' + id).toLowerCase();
            if (hay.indexOf(kw) === -1) continue;
          }
          out.push({ id, s, isArchived, isSubagent, isScheduled });
        }
        out.sort((a, b) => (sortOrder === 'asc' ? a.s.updatedAt - b.s.updatedAt : b.s.updatedAt - a.s.updatedAt));
        return out;
      }, [ws.items, ss, workspaceId, statusFilter, automationFilter, sortOrder, keyword, scheduledIds, archivedSet]);

      const visibleIds = useMemo(() => rows.map((r) => r.id), [rows]);
      const selectedCount = selected.size;
      const allVisibleSelected = visibleIds.length > 0 && visibleIds.every((id) => selected.has(id));
      const someVisibleSelected = visibleIds.some((id) => selected.has(id));

      // Keep the selection inside the current view: a filter change must never
      // leave the button acting on sessions the user can no longer see.
      const visibleKey = visibleIds.join('\u0000');
      useEffect(() => {
        const allowed = new Set(visibleIds);
        setSelected((prev) => {
          let changed = false;
          const next = new Set();
          for (const id of prev) {
            if (allowed.has(id)) next.add(id); else changed = true;
          }
          return changed ? next : prev;
        });
        setAnchorId((prev) => (prev !== null && !allowed.has(prev) ? null : prev));
      }, [visibleKey]);

      const toggleSelect = (id) => {
        if (busy) return;
        setSelected((prev) => {
          const next = new Set(prev);
          if (next.has(id)) next.delete(id); else next.add(id);
          return next;
        });
      };
      // File-manager range select: a Shift click extends from the last plain
      // click to the clicked row, additive so repeated Shift clicks grow the run.
      const handleRowClick = (id, shiftKey) => {
        if (busy) return;
        if (shiftKey && anchorId !== null) {
          const from = visibleIds.indexOf(anchorId);
          const to = visibleIds.indexOf(id);
          if (from !== -1 && to !== -1) {
            const lo = Math.min(from, to);
            const hi = Math.max(from, to);
            setSelected((prev) => {
              const next = new Set(prev);
              for (let i = lo; i <= hi; i += 1) next.add(visibleIds[i]);
              return next;
            });
            return;
          }
        }
        setAnchorId(id);
        toggleSelect(id);
      };
      const selectAllVisible = () => {
        setSelected((prev) => { const next = new Set(prev); for (const id of visibleIds) next.add(id); return next; });
        setAnchorId(visibleIds.length > 0 ? visibleIds[0] : null);
      };
      const clearSelection = () => { setSelected(new Set()); setAnchorId(null); };

      const isArchivedView = statusFilter === 'archived';
      // Each row knows its own archived state, so one batch never mixes intents.
      const rowsById = new Map(rows.map((r) => [r.id, r]));
      const toArchive = [];
      const toRestore = [];
      for (const id of selected) {
        const row = rowsById.get(id);
        if (row === undefined) continue;
        if (row.isArchived) toRestore.push(id); else toArchive.push(id);
      }
      let actionIds;
      let actionMode;
      if (isArchivedView) { actionIds = toRestore; actionMode = 'unarchive'; }
      else if (toArchive.length > 0) { actionIds = toArchive; actionMode = 'archive'; }
      else { actionIds = toRestore; actionMode = 'unarchive'; }
      const actionLabel = fmt(
        t,
        actionMode === 'archive' ? 'archiveBatch' : 'unarchiveBatch',
        actionIds.length,
      );

      const runAction = async () => {
        if (busy || actionIds.length === 0) return;
        setBusy(true);
        setReport(null);
        const ids = actionIds.slice();
        const mode = actionMode;
        const settled = await Promise.allSettled(ids.map((id) => (mode === 'archive'
          ? workspaces.archiveSession(id, { stopActivity })
          : workspaces.unarchiveSession(id))));
        const failed = [];
        const failedIds = new Set();
        settled.forEach((r, i) => {
          if (r.status === 'fulfilled') return;
          failed.push({ id: ids[i], msg: describeError(t, r.reason) });
          failedIds.add(ids[i]);
        });
        // Successful items leave the selection; failures stay ticked for a retry,
        // together with anything this batch did not touch.
        const kept = new Set(failedIds);
        for (const id of selected) if (ids.indexOf(id) === -1) kept.add(id);
        setSelected(kept);
        setBusy(false);
        setReport({ success: ids.length - failed.length, failed, mode });
      };

      const statusChips = [
        { value: 'active', label: t('statusActive') },
        { value: 'archived', label: t('statusArchived') },
        { value: 'all', label: t('statusAll') },
      ];
      const automationChips = [
        { value: 'all', label: t('automationAll') },
        { value: 'normal', label: t('automationNormal') },
        { value: 'subagent', label: t('automationSubagent') },
        { value: 'scheduled', label: t('automationScheduled') },
        { value: 'automated', label: t('automationAutomated') },
      ];

      const loading = ws.state === 'loading' || ss.phase === 'pending';
      const loadError = ws.state === 'error';

      const filterActive = keyword.trim() !== '' || automationFilter !== 'all' || workspaceId !== '';
      const emptyTitle = filterActive
        ? t('emptyNoMatch')
        : statusFilter === 'archived' ? t('emptyArchived')
          : statusFilter === 'active' ? t('emptyActive') : t('emptyAll');

      const heading = React.createElement('div', { className: 'dba-heading' },
        React.createElement('h1', null, t('title')),
      );

      const workspaceSelect = React.createElement('label', { className: 'dba-fieldLabel' },
        t('workspaceLabel'),
        React.createElement('select', {
          className: 'dba-select',
          value: workspaceId,
          disabled: busy,
          onChange: (e) => setWorkspaceId(e.target.value),
          'aria-label': t('workspaceLabel'),
        },
          React.createElement('option', { value: '' }, t('workspaceAll')),
          workspaceOptions.map((w) => React.createElement('option', { key: w.id, value: w.id }, `${w.title} (${w.count})`)),
        ),
      );

      const search = React.createElement('div', { className: 'dba-search' },
        React.createElement('span', { className: 'dba-searchIcon' }, React.createElement(IconSearch)),
        React.createElement('input', {
          className: 'dba-input',
          type: 'search',
          placeholder: t('searchPlaceholder'),
          value: keyword,
          disabled: busy,
          onChange: (e) => setKeyword(e.target.value),
          'aria-label': t('searchPlaceholder'),
        }),
      );

      const sortSelect = React.createElement('label', { className: 'dba-fieldLabel' },
        t('sortLabel'),
        React.createElement('select', {
          className: 'dba-select',
          value: sortOrder,
          disabled: busy,
          onChange: (e) => setSortOrder(e.target.value),
          'aria-label': t('sortLabel'),
        },
          React.createElement('option', { value: 'desc' }, t('sortNewest')),
          React.createElement('option', { value: 'asc' }, t('sortOldest')),
        ),
      );

      const filters = React.createElement('div', { className: 'dba-filters' },
        React.createElement('span', { className: 'dba-fieldLabel' }, t('statusLabel')),
        React.createElement('div', { className: 'dba-chipGroup', role: 'radiogroup', 'aria-label': t('statusLabel') },
          statusChips.map((c) => React.createElement(Chip, {
            key: c.value, label: c.label, active: statusFilter === c.value, disabled: busy,
            onClick: () => setStatusFilter(c.value),
          })),
        ),
        React.createElement('span', { className: 'dba-fieldLabel' }, t('automationLabel')),
        React.createElement('div', { className: 'dba-chipGroup', role: 'radiogroup', 'aria-label': t('automationLabel') },
          automationChips.map((c) => React.createElement(Chip, {
            key: c.value, label: c.label, active: automationFilter === c.value, disabled: busy,
            onClick: () => setAutomationFilter(c.value),
          })),
        ),
      );

      const reportEl = report ? React.createElement('div', { className: 'dba-report', role: 'status' },
        React.createElement('div', { className: 'dba-reportMain' },
          React.createElement('div', null,
            report.mode === 'unarchive'
              ? fmt(t, 'reportSuccessUnarchive', report.success)
              : fmt(t, 'reportSuccessArchive', report.success)),
          report.failed.length > 0
            ? React.createElement('div', { className: 'dba-reportFail' },
              fmt(t, 'reportFailed', report.failed.length),
              report.failed.slice(0, 10).map((f) => React.createElement('div', { key: f.id },
                `${(ss.byId[f.id] && ss.byId[f.id].displayTitle) || f.id}: ${f.msg}`)),
              report.failed.length > 10
                ? React.createElement('div', null, fmt(t, 'reportMore', report.failed.length - 10))
                : null)
            : null,
        ),
        React.createElement('button', { type: 'button', className: 'dba-reportDismiss', onClick: () => setReport(null) },
          t('reportDismiss')),
      ) : null;

      let listContent;
      if (loading) {
        listContent = React.createElement('div', { className: 'dba-empty' },
          React.createElement('p', { className: 'dba-emptyTitle' }, t('loading')));
      } else if (loadError) {
        listContent = React.createElement('div', { className: 'dba-empty' },
          React.createElement('p', { className: 'dba-emptyTitle' }, t('loadError')),
          React.createElement('button', { type: 'button', className: 'dba-btn dba-btnOutline', onClick: () => { try { sessions.refresh(); } catch (_e) { /* ignore */ } } }, t('retry')));
      } else if (rows.length === 0) {
        listContent = React.createElement('div', { className: 'dba-empty' },
          React.createElement('p', { className: 'dba-emptyTitle' }, emptyTitle));
      } else {
        listContent = React.createElement('ul', { className: 'dba-list', 'aria-label': t('title') },
          rows.map((row) => {
            const s = row.s;
            const isSelected = selected.has(row.id);
            const title = s.displayTitle || s.title || row.id;
            const meta = [formatTime(s.updatedAt)];
            if (s.cwd) meta.push(s.cwd);
            const tags = [];
            if (row.isArchived) tags.push({ label: t('tagArchived'), cls: 'dba-tag' });
            if (row.isSubagent) tags.push({ label: t('tagSubagent'), cls: 'dba-tag dba-tagAccent' });
            if (row.isScheduled) tags.push({ label: t('tagScheduled'), cls: 'dba-tag dba-tagAccent' });
            if (s.running) tags.push({ label: t('tagRunning'), cls: 'dba-tag dba-tagRunning' });
            return React.createElement('li', { key: row.id },
              React.createElement('label', {
                className: cx('dba-row', isSelected && 'dba-row-selected'),
                title: t('rangeHint'),
                onClick: (event) => {
                  // The checkbox handles its own click; any other point on the
                  // row toggles here so a Shift click can extend the range.
                  if (event.target && event.target.type === 'checkbox') return;
                  event.preventDefault();
                  handleRowClick(row.id, event.shiftKey);
                },
              },
                React.createElement('input', {
                  type: 'checkbox',
                  className: 'dba-checkbox',
                  checked: isSelected,
                  readOnly: true,
                  disabled: busy,
                  onClick: (event) => {
                    event.stopPropagation();
                    handleRowClick(row.id, event.shiftKey);
                  },
                  'aria-label': title,
                }),
                React.createElement('span', { className: 'dba-rowMain' },
                  React.createElement('span', { className: cx('dba-rowTitle', row.isArchived && 'dba-rowTitleDim') }, title),
                  React.createElement('span', { className: 'dba-rowMeta' }, meta.join(' \u00b7 ')),
                ),
                React.createElement('span', { className: 'dba-rowSide' },
                  tags.map((tag) => React.createElement('span', { key: tag.label, className: tag.cls }, tag.label)),
                ),
              ),
            );
          }),
        );
      }

      const actionbar = React.createElement('div', { className: 'dba-actionbar' },
        React.createElement('div', { className: 'dba-actionbarInner' },
          React.createElement('input', {
            type: 'checkbox',
            className: 'dba-checkbox',
            checked: allVisibleSelected,
            ref: (el) => { if (el) el.indeterminate = someVisibleSelected && !allVisibleSelected; },
            onChange: () => (allVisibleSelected ? clearSelection() : selectAllVisible()),
            'aria-label': t('selectAll'),
            disabled: visibleIds.length === 0 || busy,
          }),
          React.createElement('span', { className: 'dba-rowMeta' }, fmt(t, 'selectedCount', selectedCount)),
          !isArchivedView
            ? React.createElement('label', { className: 'dba-stopToggle' },
              React.createElement('input', {
                type: 'checkbox', checked: stopActivity, disabled: busy,
                onChange: (e) => setStopActivity(e.target.checked),
              }),
              t('stopActivity'))
            : null,
          React.createElement('span', { className: 'dba-spacer' }),
          actionIds.length > 0
            ? React.createElement('button', {
              type: 'button',
              className: actionMode === 'archive' ? 'dba-btn dba-btnPrimary' : 'dba-btn dba-btnOutline',
              disabled: busy,
              'aria-busy': busy,
              onClick: runAction,
            }, busy ? t('working') : actionLabel)
            : null,
        ),
      );

      return React.createElement('section', { className: 'dba-page', 'aria-label': t('title'), 'aria-busy': busy },
        React.createElement('style', null, CSS),
        React.createElement('div', { className: 'dba-pageScroll' },
          React.createElement('div', { className: 'dba-pageContent' },
            heading,
            React.createElement('div', { className: 'dba-toolbar' }, workspaceSelect, search, sortSelect),
            filters,
            reportEl,
            listContent,
          ),
        ),
        actionbar,
      );
    }

    return {
      inject: ['slots', 'locale', 'workspaces', 'sessions', 'remote'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'dba: dictionaries');
        const t = ctx.locale.bind(NS);
        let scheduleRemote;
        try { scheduleRemote = ctx.remote ? ctx.remote.schedule : undefined; } catch (_e) { scheduleRemote = undefined; }
        ctx.slots.inject('main', () => ctx.slots.register({
          name: 'main',
          key: 'batch-archive',
          locale: NS,
          inject: () => ({
            workspaces: ctx.workspaces,
            sessions: ctx.sessions,
            scheduleRemote,
            remote: ctx.remote,
          }),
        }, ArchivePage));
        ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
          name: 'sidebar.panellist',
          id: 'batch-archive',
          order: 20,
          locale: NS,
          label: () => t('panel'),
        }, PanelIcon));
      },
    };
  },
});
