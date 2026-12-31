window.__ModuleLoader__.load({
  id: '@local/codex-thinking-slider',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const { useState, useEffect, useRef, useMemo, useId, useSyncExternalStore } = React;
    const NS = 'codexThink';

    const zh = {
      'menuAria': '模型与思考程度',
      'effortTitle': '思考程度',
      'reset': '恢复默认思考程度',
      'default': '默认',
      'model': '模型',
      'selectModel': '请选择模型',
      'loadingModel': '正在加载模型…',
      'selectAria': '请选择模型',
      'ariaTrigger': '选择模型，当前 {model}，思考程度 {effort}',
      'ariaTriggerModel': '选择模型，当前 {model}',
      'back': '返回模型设置',
      'searchPlaceholder': '搜索模型…',
      'searchEmpty': '没有匹配的模型。',
      'noModels': '暂无可用模型',
      'loading': '正在刷新模型列表…',
      'noEffort': '当前模型未提供思考程度。',
      'error': '模型操作失败：{message}',
      'retry': '重试',
      'team.title': '智能体团队协作',
      'team.on': '开启',
      'team.off': '关闭',
      'team.enableLabel': '开启智能体团队协作',
      'team.description': '通过共享任务板协调多个智能体的分工与进度，复杂任务表现更佳，token 开销也相应更高。',
      'team.failed': '无法确认智能体团队协作设置已保存，请重试：{message}',
      'team.defaultFailed': '本次会话已切换，无法确认新会话的默认值是否已保存',
      'team.disableTitle': '确认关闭智能体团队协作？',
      'team.disableDescription': '对话过程中关闭智能体团队协作，将停止共享任务工具和团队协调指令。',
      'team.disableWarning': '关闭后可能影响缓存复用、增加后续 token 用量与开销，并影响当前任务的协作效果。',
      'team.cancel': '取消',
      'team.confirmDisable': '确认关闭',
      'team.unavailable': '当前会话不可用智能体团队协作。',
    };
    const en = {
      'menuAria': 'Model and thinking effort',
      'effortTitle': 'Thinking effort',
      'reset': 'Reset thinking effort',
      'default': 'Default',
      'model': 'Model',
      'selectModel': 'Select model',
      'loadingModel': 'Loading models…',
      'selectAria': 'Select model',
      'ariaTrigger': 'Select model, current {model}, thinking effort {effort}',
      'ariaTriggerModel': 'Select model, current {model}',
      'back': 'Back to model settings',
      'searchPlaceholder': 'Search models…',
      'searchEmpty': 'No matching models.',
      'noModels': 'No models available',
      'loading': 'Refreshing models…',
      'noEffort': 'This model provides no thinking effort levels.',
      'error': 'Model action failed: {message}',
      'retry': 'Retry',
      'team.title': 'Agent teamwork',
      'team.on': 'On',
      'team.off': 'Off',
      'team.enableLabel': 'Enable agent teamwork',
      'team.description': 'Coordinate work and progress across agents with a shared task board for better results on complex tasks, with correspondingly higher token costs.',
      'team.failed': 'Could not confirm the agent teamwork setting was saved. Try again: {message}',
      'team.defaultFailed': 'Team mode changed for this session. Could not confirm the default was saved for new sessions.',
      'team.disableTitle': 'Disable agent teamwork?',
      'team.disableDescription': 'Disabling agent teamwork during a conversation stops the use of shared task tools and team coordination instructions.',
      'team.disableWarning': 'Disabling it may affect cache reuse, increase subsequent token usage and costs, and affect collaboration on the current task.',
      'team.cancel': 'Cancel',
      'team.confirmDisable': 'Disable',
      'team.unavailable': 'Agent teamwork is unavailable for this session.',
    };
    const DICTS = { zh, en, ja: en, es: en, fr: en, de: en, ru: en, pt: en };

    const CSS = ".cth-root{position:relative;min-width:0}\n.cth-trigger{anchor-name:var(--cth-anchor);display:flex;align-items:center;gap:4px;min-width:0;max-width:360px;height:28px;padding:0 4px 0 8px;border:none;border-radius:var(--dsw-radius-sm,8px);outline:none;background:transparent;color:var(--dsw-alias-label-secondary);font-size:13px;line-height:20px;font-weight:400;cursor:pointer;font-family:inherit}\n@media (hover:hover){.cth-trigger:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover)}}\n.cth-trigger:focus-visible{box-shadow:0 0 0 2px var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary))}\n.cth-trigger:disabled{color:var(--dsw-alias-label-dimmed);cursor:default}\n.cth-trigger-label,.cth-trigger-caption{display:var(--dsh-composer-model-text-display,block);min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.cth-trigger-caption{flex-shrink:1000;color:var(--dsw-alias-label-caption)}\n.cth-trigger-icon{display:var(--dsh-composer-model-icon-display,none);flex:0 0 auto;line-height:0}\n.cth-team-badge{display:inline-flex;flex:0 0 auto;color:var(--dsw-alias-button-info-fill)}\n.cth-chevron{flex:0 0 auto;display:inline-flex;color:var(--dsw-alias-label-caption);transition:transform 120ms ease}\n.cth-chevron-open{transform:rotate(180deg)}\n.cth-menu{box-sizing:border-box;position:fixed;position-anchor:var(--cth-anchor);position-area:top span-left;margin:max(12px,var(--dsh-frame-overlay-top,12px)) 0 8px 12px;align-self:safe end;justify-self:safe end;position-try-fallbacks:flip-inline,flip-block,flip-block flip-inline,--cth-tall,--cth-viewport;z-index:1100;display:flex;flex-direction:column;width:min(316px,calc(100vw - 24px));height:fit-content;max-height:min(420px,calc(100dvh - 96px));overflow:hidden;padding:4px;border-radius:var(--dsw-radius-lg,14px);background:var(--dsw-menu-surface-fill,var(--dsw-alias-bg-overlay));backdrop-filter:var(--dsw-menu-backdrop-filter,none);box-shadow:var(--dsw-elevation-prominent,0 10px 30px rgba(0,0,0,.2));border:1px solid var(--dsw-alias-border-l1);color:var(--dsw-alias-label-primary);font-family:inherit;--dsh-scrollbar-thumb:var(--dsw-alias-scrollbar-bg-l2);--dsh-scrollbar-thumb-hover:var(--dsw-alias-scrollbar-hover-l2)}\n@position-try --cth-tall{position-area:span-all span-left;margin:max(12px,var(--dsh-frame-overlay-top,12px)) 0 12px 12px;align-self:safe start;max-height:min(420px,calc(100dvh - 12px - max(12px,var(--dsh-frame-overlay-top,12px))))}\n@position-try --cth-viewport{position-area:span-all;margin:max(12px,var(--dsh-frame-overlay-top,12px)) 12px 12px;align-self:safe start;justify-self:safe start;max-height:min(420px,calc(100dvh - 12px - max(12px,var(--dsh-frame-overlay-top,12px))))}\n.cth-root-pane{display:flex;flex-direction:column;min-height:0}\n.cth-effort-card{box-sizing:border-box;background:var(--dsw-alias-bg-module-platform);border:1px solid var(--dsw-alias-border-l1);border-radius:12px;padding:3px 5px 5px;color:var(--dsw-alias-label-primary);font-family:inherit;--cth-from:color-mix(in srgb,var(--dsw-alias-state-business-primary) 58%,var(--dsw-alias-label-on-color));--cth-to:var(--dsw-alias-state-business-primary);--cth-rest:var(--dsw-alias-interactive-bg-active)}\n.cth-effort-head{display:flex;align-items:center;gap:5px;height:20px;line-height:20px}\n.cth-effort-title{font-size:14px;font-weight:500;color:var(--dsw-alias-label-primary);white-space:nowrap;letter-spacing:.01em}\n.cth-reset{display:inline-flex;align-items:center;justify-content:center;width:18px;height:18px;padding:0;margin:0;border:0;border-radius:50%;background:transparent;color:var(--dsw-alias-label-tertiary);cursor:pointer;flex:none}\n.cth-reset:hover:not(:disabled){color:var(--dsw-alias-label-primary)}\n.cth-reset:focus-visible{outline:2px solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:1px}\n.cth-reset:disabled{color:var(--dsw-alias-label-caption);opacity:.45;cursor:default}\n.cth-effort-value{margin-left:auto;font-size:14px;font-weight:600;color:var(--dsw-alias-state-business-primary);white-space:nowrap;line-height:20px}\n.cth-slider{position:relative;height:28px;margin-top:8px}\n.cth-track{position:absolute;left:0;right:0;top:2px;height:24px;border-radius:999px;corner-shape:round;background:var(--cth-rest);overflow:hidden;z-index:1}\n.cth-track-fill{position:absolute;inset:0;background:linear-gradient(90deg,var(--cth-from) 0%,var(--cth-to) 100%);clip-path:inset(0 calc(100% - var(--cth-pct)) 0 0)}\n.cth-range{-webkit-appearance:none;appearance:none;box-sizing:border-box;position:absolute;left:0;top:0;width:100%;height:28px;margin:0;padding:0;border:0;background:transparent;cursor:pointer;z-index:2;outline:none}\n.cth-range:disabled{cursor:default;opacity:.9}\n.cth-range::-webkit-slider-runnable-track{height:24px;border-radius:12px;background:transparent}\n.cth-range::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:24px;height:24px;margin-top:0;border-radius:50%;border:none;background:var(--dsw-alias-label-on-color);box-shadow:0 1px 3px rgba(0,0,0,.25);cursor:grab}\n.cth-range:active::-webkit-slider-thumb{cursor:grabbing}\n.cth-range:focus-visible::-webkit-slider-thumb{box-shadow:0 0 0 3px color-mix(in srgb,var(--dsw-alias-label-on-color) 55%,transparent),0 1px 3px rgba(0,0,0,.25)}\n.cth-ticks{position:absolute;inset:0;z-index:3;pointer-events:none}\n.cth-tick{position:absolute;top:50%;width:4px;height:4px;margin-left:-2px;margin-top:-2px;border-radius:50%;background:var(--dsw-alias-label-tertiary)}\n.cth-tick-on{background:var(--dsw-alias-label-on-color)}\n.cth-model-row{display:flex;align-items:center;gap:6px;width:100%;height:34px;margin-top:4px;padding:0 8px;box-sizing:border-box;border:none;border-radius:var(--dsw-radius-md,8px);background:transparent;color:var(--dsw-alias-label-primary);font:inherit;font-size:13px;line-height:20px;cursor:pointer;text-align:left;outline:none}\n.cth-model-row:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover)}\n.cth-model-row:focus-visible{background:var(--dsw-alias-interactive-bg-hover)}\n.cth-model-row:disabled{color:var(--dsw-alias-label-dimmed);cursor:default}\n.cth-model-row-label{flex:0 0 auto}\n.cth-model-row-value{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:right;color:var(--dsw-alias-label-tertiary)}\n.cth-row-chevron{flex:0 0 auto;display:inline-flex;color:var(--dsw-alias-label-tertiary)}\n.cth-no-effort{padding:8px;color:var(--dsw-alias-label-tertiary);font-size:12px;line-height:18px}\n.cth-model-pane,.cth-team-pane{display:flex;flex-direction:column;min-height:0}\n.cth-pane-head{display:flex;align-items:center;gap:4px;height:34px;padding:0 4px;flex:none}\n.cth-back{display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;padding:0;border:none;border-radius:var(--dsw-radius-sm,8px);background:transparent;color:var(--dsw-alias-label-secondary);cursor:pointer;flex:none}\n.cth-back:hover{background:var(--dsw-alias-interactive-bg-hover)}\n.cth-back:focus-visible{outline:none;box-shadow:0 0 0 2px var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary))}\n.cth-pane-title{font-size:13px;line-height:20px;color:var(--dsw-alias-label-primary);font-weight:500}\n.cth-pane-spinner{margin-left:auto;margin-right:6px}\n.cth-search-wrap{margin:2px 2px 4px;flex:none}\n.cth-search{box-sizing:border-box;width:100%;height:28px;padding:0 8px;border:1px solid var(--dsw-alias-border-l1);border-radius:var(--dsw-radius-md,8px);background:transparent;color:var(--dsw-alias-label-primary);font:inherit;font-size:12px;outline:none}\n.cth-search::placeholder{color:var(--dsw-alias-label-caption)}\n.cth-search:focus{border-color:var(--dsw-alias-brand-primary,var(--dsw-alias-border-l2))}\n.cth-groups{min-height:0;overflow-y:auto;overflow-x:hidden;padding:0 0 2px}\n.cth-group{display:flex;flex-direction:column}\n.cth-group-label{padding:6px 8px 3px;font-size:11px;line-height:16px;color:var(--dsw-alias-label-tertiary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.cth-option{display:flex;align-items:center;gap:6px;width:100%;min-height:34px;padding:5px 8px;box-sizing:border-box;border:none;border-radius:var(--dsw-radius-md,8px);background:transparent;color:var(--dsw-alias-label-primary);font:inherit;font-size:13px;line-height:18px;text-align:left;cursor:pointer;outline:none}\n.cth-option:hover:not(:disabled),.cth-option:focus-visible{background:var(--dsw-alias-interactive-bg-hover)}\n.cth-option:disabled{color:var(--dsw-alias-label-dimmed);cursor:default}\n.cth-option-name{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.cth-option-mark{display:inline-flex;align-items:center;justify-content:center;flex:0 0 14px;color:var(--dsw-alias-label-primary)}\n.cth-team-body{padding:6px 8px 10px;display:flex;flex-direction:column;gap:8px}\n.cth-team-row{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:28px}\n.cth-team-label{font-size:13px;line-height:20px;color:var(--dsw-alias-label-primary)}\n.cth-team-description{margin:0;font-size:12px;line-height:18px;color:var(--dsw-alias-label-tertiary)}\n.cth-switch{box-sizing:border-box;position:relative;flex:0 0 auto;display:inline-flex;align-items:center;width:36px;height:20px;padding:2px;border:0;border-radius:999px;corner-shape:round;background:var(--dsw-alias-border-l3);cursor:pointer;outline:none;transition:background 120ms ease}\n.cth-switch[aria-checked=\"true\"]{background:var(--dsw-alias-brand-primary)}\n.cth-switch:disabled{cursor:default;opacity:.5}\n.cth-switch:focus-visible{outline:2px solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:2px}\n.cth-switch-thumb{display:block;width:16px;height:16px;border-radius:50%;corner-shape:round;background:var(--dsw-alias-label-primary-foreground);transition:transform 120ms ease}\n.cth-switch[aria-checked=\"false\"] .cth-switch-thumb{background:var(--dsw-alias-switch-thumb)}\n.cth-switch[aria-checked=\"true\"] .cth-switch-thumb{transform:translateX(16px)}\n.cth-status{padding:8px;color:var(--dsw-alias-label-tertiary);font-size:12px;line-height:18px}\n.cth-error{display:flex;align-items:flex-start;justify-content:space-between;gap:6px;margin:4px 2px 0;padding:6px 7px;border-radius:var(--dsw-radius-md,8px);background:var(--dsw-alias-interactive-bg-hover-danger,var(--dsw-alias-bg-layer-2));color:var(--dsw-alias-state-error-primary);font-size:11px;line-height:16px}\n.cth-retry{flex:0 0 auto;padding:0;border:none;background:transparent;color:inherit;font:inherit;font-weight:600;cursor:pointer}\n.cth-spinner{display:inline-block;box-sizing:border-box;width:12px;height:12px;border:2px solid currentColor;border-right-color:transparent;border-radius:50%;animation:cth-spin .7s linear infinite;color:var(--dsw-alias-label-caption);flex:none}\n.cth-toast{position:fixed;left:50%;bottom:96px;transform:translateX(-50%);z-index:1250;max-width:min(420px,calc(100vw - 32px));padding:8px 12px;border-radius:var(--dsw-radius-md,8px);background:var(--dsw-alias-toast-bg);color:var(--dsw-alias-toast-label);font-size:12px;line-height:18px;box-shadow:var(--dsw-elevation-prominent,0 8px 24px rgba(0,0,0,.2));font-family:inherit}\n.cth-modal-backdrop{position:fixed;inset:0;z-index:1300;display:flex;align-items:center;justify-content:center;padding:24px;background:var(--dsw-alias-bg-mask-3,rgba(0,0,0,.48));font-family:inherit}\n.cth-modal{box-sizing:border-box;width:min(420px,calc(100vw - 32px));max-height:calc(100dvh - 32px);overflow-y:auto;padding:18px 20px 16px;border-radius:var(--dsw-radius-lg,14px);background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);box-shadow:var(--dsw-elevation-prominent,0 12px 40px rgba(0,0,0,.3));border:1px solid var(--dsw-alias-border-l1)}\n.cth-modal-title{margin:0 0 8px;font-size:15px;line-height:22px;font-weight:600;color:var(--dsw-alias-label-primary)}\n.cth-modal-copy{display:flex;flex-direction:column;gap:6px;margin:0 0 12px;font-size:13px;line-height:20px;color:var(--dsw-alias-label-secondary)}\n.cth-modal-copy p{margin:0}\n.cth-modal-error{margin:0 0 10px;font-size:12px;line-height:18px;color:var(--dsw-alias-state-error-primary)}\n.cth-modal-actions{display:flex;justify-content:flex-end;gap:8px;margin-top:12px}\n.cth-btn{height:30px;padding:0 12px;border-radius:var(--dsw-radius-md,8px);font:inherit;font-size:13px;line-height:20px;cursor:pointer;border:1px solid transparent}\n.cth-btn:focus-visible{outline:none;box-shadow:0 0 0 2px var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary))}\n.cth-btn:disabled{opacity:.5;cursor:default}\n.cth-btn-outline{background:transparent;border-color:var(--dsw-alias-border-l2);color:var(--dsw-alias-label-primary)}\n.cth-btn-outline:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover)}\n.cth-btn-danger{background:var(--dsw-alias-state-error-primary);color:var(--dsw-alias-label-on-color)}\n.cth-btn-danger:hover:not(:disabled){filter:brightness(1.05)}\n@keyframes cth-spin{to{transform:rotate(360deg)}}\n@media (prefers-reduced-motion:reduce){.cth-spinner{animation-duration:2s}.cth-chevron,.cth-switch,.cth-switch-thumb{transition:none}}";

    function ModelIcon() {
      return h('svg', { width: 16, height: 16, viewBox: '0 0 16 16', fill: 'none', 'aria-hidden': 'true' },
        h('rect', { x: 2.5, y: 3, width: 11, height: 10, rx: 2.5, stroke: 'currentColor', strokeWidth: 1.4 }),
        h('path', { d: 'M5.5 6.1h5M5.5 8h5M5.5 9.9h3', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round' }),
      );
    }
    function TeamIcon() {
      return h('svg', { width: 14, height: 14, viewBox: '0 0 16 16', fill: 'none', 'aria-hidden': 'true' },
        h('circle', { cx: 6, cy: 5.5, r: 2.2, stroke: 'currentColor', strokeWidth: 1.3 }),
        h('path', { d: 'M2.2 13c.4-2 1.9-3.1 3.8-3.1s3.4 1.1 3.8 3.1', stroke: 'currentColor', strokeWidth: 1.3, strokeLinecap: 'round' }),
        h('path', { d: 'M10.2 4.2a2 2 0 0 1 0 3.4M11.6 10.2c1.1.4 1.9 1.4 2.2 2.8', stroke: 'currentColor', strokeWidth: 1.3, strokeLinecap: 'round' }),
      );
    }
    function ChevronDown() {
      return h('svg', { width: 14, height: 14, viewBox: '0 0 14 14', fill: 'none', 'aria-hidden': 'true' },
        h('path', { d: 'M3.5 5.25 7 8.75l3.5-3.5', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round', strokeLinejoin: 'round' }),
      );
    }
    function ChevronRight() {
      return h('svg', { width: 12, height: 12, viewBox: '0 0 12 12', fill: 'none', 'aria-hidden': 'true' },
        h('path', { d: 'M4.5 2.5 8 6 4.5 9.5', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round', strokeLinejoin: 'round' }),
      );
    }
    function ChevronLeft() {
      return h('svg', { width: 14, height: 14, viewBox: '0 0 14 14', fill: 'none', 'aria-hidden': 'true' },
        h('path', { d: 'M8.5 3 4.5 7l4 4', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round', strokeLinejoin: 'round' }),
      );
    }
    function ResetIcon() {
      return h('svg', { width: 14, height: 14, viewBox: '0 0 16 16', fill: 'none', 'aria-hidden': 'true' },
        h('path', { d: 'M13 8a5 5 0 1 1-1.6-3.65', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round' }),
        h('path', { d: 'M13.2 2.6v3.2H10', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' }),
      );
    }
    function CheckIcon() {
      return h('svg', { width: 14, height: 14, viewBox: '0 0 14 14', fill: 'none', 'aria-hidden': 'true' },
        h('path', { d: 'M3 7.2 5.8 10 11 4.5', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' }),
      );
    }

    function orderGroups(groups) {
      const rank = id => id === 'deepseek-account' ? 0 : id === 'deepseek-official' ? 1 : 2;
      return groups.slice().sort((a, b) => rank(a.id) - rank(b.id));
    }

    const OFF_HIDDEN_PROVIDERS = new Set(['deepseek-account', 'deepseek-official']);

    function levelsFor(reasoning, providerId, t) {
      if (!reasoning) return [];
      const hidesOff = providerId !== undefined && OFF_HIDDEN_PROVIDERS.has(providerId);
      const offered = hidesOff
        ? reasoning.efforts.filter(effort => effort.id !== 'off' || effort.id === reasoning.defaultEffort)
        : reasoning.efforts;
      const out = [];
      if (reasoning.defaultEffort === undefined) out.push({ key: 'provider-default', effort: undefined, label: t('default') });
      for (const effort of offered) out.push({ key: 'effort:' + effort.id, effort: effort.id, label: effort.name });
      return out;
    }

    function CodexModelSeat(props) {
      const { locked, directory, load, select, available, selectTeamMode, t, useDocumentPortal, useProjection, useSession, useSessions, sessionId } = props;
      const state = useSyncExternalStore(cb => directory.subscribe(cb), () => directory.getSnapshot());
      const [open, setOpen] = useState(false);
      const [view, setView] = useState('root');
      const [query, setQuery] = useState('');
      const [draft, setDraft] = useState(null);
      const [pendingLocal, setPendingLocal] = useState(false);
      const [actionError, setActionError] = useState(null);
      const [notice, setNotice] = useState(null);
      const [teamPending, setTeamPending] = useState(false);
      const [confirmOpen, setConfirmOpen] = useState(false);
      const [confirmSaving, setConfirmSaving] = useState(false);
      const [confirmError, setConfirmError] = useState(null);
      const id = useId();
      const anchor = '--cth-' + id.replace(/[^\w-]/g, '');
      const anchorStyle = { '--cth-anchor': anchor };
      const rootRef = useRef(null);
      const triggerRef = useRef(null);
      const menuRef = useRef(null);
      const modalRef = useRef(null);
      const draftRef = useRef(null);
      const timerRef = useRef(null);
      const noticeTimerRef = useRef(null);
      const submittingRef = useRef(false);
      const Portal = useDocumentPortal();
      const teamMode = useProjection('agentTeam');
      const modelSelection = useProjection('modelSelection');
      const addressedChild = useSession(snapshot => snapshot.subagent !== null);
      const listedChild = useSessions(listState => listState.byId[sessionId] ? listState.byId[sessionId].origin === 'subagent' : false);
      const teamVisible = !addressedChild && !listedChild && teamMode !== undefined;
      const teamEnabled = teamVisible && teamMode.enabled === true;

      const groups = useMemo(() => orderGroups(state.groups), [state.groups]);
      const choices = useMemo(() => groups.flatMap(group => group.models.map(model => ({ group, model }))), [groups]);
      let currentChoice;
      if (state.current !== null) currentChoice = choices.find(c => c.group.id === state.current.provider && c.model.id === state.current.model);
      const reasoning = currentChoice && currentChoice.model.reasoning;
      const effectiveEffort = state.current === null ? undefined : (state.current.reasoningEffort !== undefined ? state.current.reasoningEffort : (reasoning && reasoning.defaultEffort));
      const effortLabel = currentChoice === undefined ? undefined : reasoning === undefined
        ? state.retainedEffort
        : effectiveEffort === undefined ? t('default')
          : ((reasoning.efforts.find(level => level.id === effectiveEffort) || {}).name || effectiveEffort);
      const providerId = currentChoice ? currentChoice.group.id : undefined;
      const levels = useMemo(() => levelsFor(reasoning, providerId, t), [reasoning, providerId, t]);
      let currentIndex = levels.findIndex(level => level.effort === effectiveEffort);
      if (currentIndex < 0) currentIndex = 0;
      const maxIndex = Math.max(0, levels.length - 1);
      const displayIndex = Math.min(Math.max(draft !== null ? draft : currentIndex, 0), maxIndex);
      const valueLabel = levels.length > 0 ? (levels[displayIndex] || levels[0]).label : '';
      const defaultIndex = levels.findIndex(level => level.effort === (reasoning && reasoning.defaultEffort));
      const atDefault = defaultIndex < 0 || displayIndex === defaultIndex;
      const busy = Boolean(locked) || pendingLocal || state.status === 'selecting' || state.pending !== null;
      const waiting = currentChoice === undefined && state.status === 'loading';
      const modelLabel = waiting ? t('loadingModel') : currentChoice ? currentChoice.model.name : t('selectModel');
      const showTeam = teamEnabled && !waiting;
      let triggerAria;
      if (waiting) triggerAria = modelLabel;
      else if (currentChoice === undefined) triggerAria = t('selectAria');
      else if (effortLabel === undefined) triggerAria = t('ariaTriggerModel', { model: modelLabel });
      else triggerAria = t('ariaTrigger', { model: modelLabel, effort: effortLabel });
      const triggerTitle = effortLabel === undefined ? modelLabel : modelLabel + ' · ' + effortLabel;
      const showSearch = choices.length > 4;
      const trimmedQuery = query.trim().toLowerCase();
      const visibleGroups = useMemo(() => {
        if (trimmedQuery === '') return groups;
        return groups.map(group => ({
          ...group,
          models: group.models.filter(model => (model.name + ' ' + model.id + ' ' + (model.description || '')).toLowerCase().includes(trimmedQuery)),
        })).filter(group => group.models.length > 0);
      }, [groups, trimmedQuery]);
      const loadError = state.status === 'error' && state.error ? state.error : null;

      function restoreTriggerFocus() {
        queueMicrotask(() => { if (triggerRef.current) triggerRef.current.focus(); });
      }

      function showNotice(text) {
        if (!text) return;
        if (noticeTimerRef.current) clearTimeout(noticeTimerRef.current);
        setNotice(text);
        noticeTimerRef.current = setTimeout(() => { noticeTimerRef.current = null; setNotice(null); }, 6000);
      }

      function close(restoreFocus) {
        if (timerRef.current) { clearTimeout(timerRef.current); timerRef.current = null; }
        draftRef.current = null;
        setOpen(false);
        setView('root');
        setQuery('');
        setDraft(null);
        setActionError(null);
        if (restoreFocus) restoreTriggerFocus();
      }

      function show() {
        setActionError(null);
        setQuery('');
        setDraft(null);
        draftRef.current = null;
        setView(currentChoice === undefined ? 'models' : 'root');
        setOpen(true);
        load();
      }

      useEffect(() => {
        if (!open) return undefined;
        const closeOutside = event => {
          if (rootRef.current && rootRef.current.contains(event.target)) return;
          if (menuRef.current && menuRef.current.contains(event.target)) return;
          close(false);
        };
        document.addEventListener('pointerdown', closeOutside);
        document.addEventListener('mousedown', closeOutside);
        return () => {
          document.removeEventListener('pointerdown', closeOutside);
          document.removeEventListener('mousedown', closeOutside);
        };
      }, [open]);

      useEffect(() => {
        if (!open) return undefined;
        const focusFirst = () => {
          if (!menuRef.current) return;
          if (menuRef.current.contains(document.activeElement)) return;
          const target = menuRef.current.querySelector('[data-cth-autofocus]');
          if (target && typeof target.focus === 'function' && !target.disabled) {
            try { target.focus({ preventScroll: true }); } catch (_error) { target.focus(); }
          }
        };
        focusFirst();
        const t1 = setTimeout(focusFirst, 60);
        const t2 = setTimeout(focusFirst, 220);
        return () => { clearTimeout(t1); clearTimeout(t2); };
      }, [open, view]);

      useEffect(() => {
        if (!open) return undefined;
        const onDocumentKey = event => {
          if (event.key !== 'Escape') return;
          event.preventDefault();
          event.stopPropagation();
          if (view !== 'root' && currentChoice !== undefined) {
            setQuery('');
            setActionError(null);
            setView('root');
          } else {
            close(true);
          }
        };
        document.addEventListener('keydown', onDocumentKey, true);
        return () => document.removeEventListener('keydown', onDocumentKey, true);
      }, [open, view, currentChoice !== undefined]);

      function cancelDisableConfirm() {
        if (confirmSaving) return;
        setConfirmOpen(false);
        setConfirmError(null);
        restoreTriggerFocus();
      }

      useEffect(() => {
        if (!confirmOpen) return undefined;
        const onKey = event => {
          if (event.key === 'Escape') {
            event.preventDefault();
            event.stopPropagation();
            if (!confirmSaving) cancelDisableConfirm();
            return;
          }
          if (event.key === 'Tab' && modalRef.current) {
            const nodes = Array.from(modalRef.current.querySelectorAll('button:not([disabled])'));
            if (nodes.length === 0) return;
            const first = nodes[0];
            const last = nodes[nodes.length - 1];
            const active = document.activeElement;
            if (event.shiftKey) {
              if (active === first || !modalRef.current.contains(active)) { event.preventDefault(); last.focus(); }
            } else if (active === last || !modalRef.current.contains(active)) {
              event.preventDefault();
              first.focus();
            }
          }
        };
        document.addEventListener('keydown', onKey, true);
        const focusTimer = setTimeout(() => {
          if (!modalRef.current) return;
          if (modalRef.current.contains(document.activeElement)) return;
          const target = modalRef.current.querySelector('[data-cth-modal-autofocus]');
          if (target && !target.disabled) { try { target.focus({ preventScroll: true }); } catch (_error) { target.focus(); } }
        }, 30);
        return () => { clearTimeout(focusTimer); document.removeEventListener('keydown', onKey, true); };
      }, [confirmOpen, confirmSaving]);

      useEffect(() => {
        if (draft === null || draftRef.current === null) return;
        const level = levels[draft];
        if (level && level.effort === effectiveEffort) {
          draftRef.current = null;
          setDraft(null);
        }
      }, [draft, effectiveEffort, levels]);

      useEffect(() => () => {
        if (timerRef.current) clearTimeout(timerRef.current);
        if (noticeTimerRef.current) clearTimeout(noticeTimerRef.current);
      }, []);

      async function commitEffort(index) {
        if (timerRef.current) { clearTimeout(timerRef.current); timerRef.current = null; }
        const level = levels[index];
        if (!level || state.current === null) { draftRef.current = null; setDraft(null); return; }
        if (submittingRef.current) return;
        if (locked) { draftRef.current = null; setDraft(null); return; }
        if (level.effort === effectiveEffort) { draftRef.current = null; setDraft(null); return; }
        submittingRef.current = true;
        setPendingLocal(true);
        setActionError(null);
        const selection = { provider: state.current.provider, model: state.current.model };
        if (level.effort !== undefined) selection.reasoningEffort = level.effort;
        let result;
        try { result = await select(selection); } catch (error) {
          result = { ok: false, error: { code: 'error', message: error && error.message ? error.message : String(error) } };
        }
        submittingRef.current = false;
        setPendingLocal(false);
        if (!result || !result.ok) {
          draftRef.current = null;
          setDraft(null);
          const err = result && result.error;
          setActionError(t('error', { message: err ? err.code + ': ' + err.message : 'unavailable' }));
        }
      }

      function onRangeChange(event) {
        if (busy) return;
        const index = Number(event.target.value);
        draftRef.current = index;
        setDraft(index);
        if (timerRef.current) clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => {
          timerRef.current = null;
          commitEffort(index);
        }, 180);
      }
      function commitDraft() {
        if (draftRef.current === null) return;
        commitEffort(draftRef.current);
      }

      function resetEffort() {
        if (busy || defaultIndex < 0) return;
        const level = levels[defaultIndex];
        if (level.effort === effectiveEffort) return;
        draftRef.current = defaultIndex;
        setDraft(defaultIndex);
        commitEffort(defaultIndex);
      }

      async function chooseModel(group, model) {
        if (submittingRef.current || busy) return;
        if (state.current && state.current.provider === group.id && state.current.model === model.id) { close(true); return; }
        submittingRef.current = true;
        setPendingLocal(true);
        setActionError(null);
        let result;
        try { result = await select({ provider: group.id, model: model.id }); } catch (error) {
          result = { ok: false, error: { code: 'error', message: error && error.message ? error.message : String(error) } };
        }
        submittingRef.current = false;
        setPendingLocal(false);
        if (result && result.ok) { close(true); return; }
        const err = result && result.error;
        setActionError(t('error', { message: err ? err.code + ': ' + err.message : 'unavailable' }));
      }

      function errorMessage(error) {
        if (error && error.message) return error.message;
        if (error && error.code) return error.code + (error.message ? ': ' + error.message : '');
        return String(error);
      }

      async function applyTeamChange(enabled) {
        setTeamPending(true);
        setActionError(null);
        try {
          const warning = await selectTeamMode(enabled);
          if (warning === 'defaultFailed') showNotice(t('team.defaultFailed'));
          else if (warning) showNotice(String(warning));
        } catch (error) {
          setActionError(t('team.failed', { message: errorMessage(error) }));
        } finally {
          setTeamPending(false);
        }
      }

      function changeTeam(enabled) {
        if (busy || teamPending) return;
        if (!enabled && modelSelection !== undefined && modelSelection.lastUsed !== null) {
          close(true);
          setConfirmError(null);
          setConfirmSaving(false);
          setConfirmOpen(true);
          return;
        }
        applyTeamChange(enabled);
      }

      async function confirmDisableTeam() {
        if (confirmSaving) return;
        setConfirmSaving(true);
        setConfirmError(null);
        try {
          const warning = await selectTeamMode(false);
          setConfirmOpen(false);
          setConfirmSaving(false);
          restoreTriggerFocus();
          if (warning === 'defaultFailed') showNotice(t('team.defaultFailed'));
          else if (warning) showNotice(String(warning));
        } catch (error) {
          setConfirmError(t('team.failed', { message: errorMessage(error) }));
          setConfirmSaving(false);
        }
      }

      if (!available) return null;

      const errorStrip = (text, withRetry) => h('div', { className: 'cth-error', role: 'alert' },
        h('span', null, text),
        withRetry ? h('button', { type: 'button', className: 'cth-retry', onClick: () => { setActionError(null); load(); } }, t('retry')) : null,
      );

      const renderEffortCard = () => {
        const ticks = [];
        for (let i = 0; i < levels.length; i++) {
          if (i === displayIndex) continue;
          const tickRatio = levels.length > 1 ? i / (levels.length - 1) : 0;
          const tickClass = i < displayIndex ? 'cth-tick cth-tick-on' : 'cth-tick';
          ticks.push(h('span', { key: levels[i].key, className: tickClass, style: { left: 'calc(12px + (100% - 24px) * ' + tickRatio + ')' } }));
        }
        const fillRatio = levels.length > 1 ? displayIndex / (levels.length - 1) : 0;
        const fillPct = displayIndex <= 0 ? '0px' : 'calc(12px + (100% - 24px) * ' + fillRatio + ')';
        return h('div', { className: 'cth-effort-card', 'data-cth-effort-card': '' },
          h('div', { className: 'cth-effort-head' },
            h('span', { className: 'cth-effort-title' }, t('effortTitle')),
            h('button', { type: 'button', className: 'cth-reset', onClick: resetEffort, disabled: busy || atDefault, 'aria-label': t('reset'), title: t('reset') }, h(ResetIcon)),
            h('span', { className: 'cth-effort-value' }, valueLabel),
          ),
          h('div', { className: 'cth-slider' },
            h('div', { className: 'cth-track' },
              h('div', { className: 'cth-track-fill', style: { '--cth-pct': fillPct } }),
            ),
            h('input', {
              type: 'range',
              className: 'cth-range',
              min: 0,
              max: maxIndex,
              step: 1,
              value: displayIndex,
              'aria-label': t('effortTitle'),
              'aria-valuetext': valueLabel,
              'data-cth-autofocus': '',
              disabled: Boolean(locked) || levels.length < 2,
              onChange: onRangeChange,
              onPointerUp: commitDraft,
              onMouseUp: commitDraft,
              onTouchEnd: commitDraft,
              onKeyUp: commitDraft,
              onBlur: commitDraft,
            }),
            h('div', { className: 'cth-ticks', 'aria-hidden': 'true' }, ticks),
          ),
        );
      };

      const renderRoot = () => h('div', { className: 'cth-root-pane' },
        levels.length > 0 ? renderEffortCard() : h('div', { className: 'cth-no-effort' }, t('noEffort')),
        h('button', {
          type: 'button', className: 'cth-model-row',
          'data-cth-autofocus': levels.length === 0 ? '' : undefined,
          disabled: busy,
          onClick: () => { setActionError(null); setQuery(''); setView('models'); },
        },
          h('span', { className: 'cth-model-row-label' }, t('model')),
          h('span', { className: 'cth-model-row-value' }, modelLabel),
          h('span', { className: 'cth-row-chevron' }, h(ChevronRight)),
        ),
        teamVisible ? h('button', {
          type: 'button', className: 'cth-model-row', disabled: busy,
          onClick: () => { setActionError(null); setView('team'); },
        },
          h('span', { className: 'cth-model-row-label' }, t('team.title')),
          h('span', { className: 'cth-model-row-value' }, t(teamMode.enabled ? 'team.on' : 'team.off')),
          h('span', { className: 'cth-row-chevron' }, h(ChevronRight)),
        ) : null,
        actionError ? errorStrip(actionError, false) : null,
      );

      const renderTeam = () => {
        const enabled = teamMode !== undefined && teamMode.enabled === true;
        const switchDisabled = busy || teamPending || modelSelection === undefined;
        const descriptionId = id + '-team-desc';
        return h('div', { className: 'cth-team-pane' },
          h('div', { className: 'cth-pane-head' },
            h('button', { type: 'button', className: 'cth-back', 'aria-label': t('back'), 'data-cth-autofocus': switchDisabled ? '' : undefined, onClick: () => { setActionError(null); setView('root'); } }, h(ChevronLeft)),
            h('span', { className: 'cth-pane-title' }, t('team.title')),
            teamPending ? h('span', { className: 'cth-spinner cth-pane-spinner', 'aria-hidden': 'true' }) : null,
          ),
          teamVisible ? h('div', { className: 'cth-team-body' },
            h('div', { className: 'cth-team-row' },
              h('span', { className: 'cth-team-label', id: descriptionId }, t('team.enableLabel')),
              h('button', {
                type: 'button', role: 'switch', className: 'cth-switch',
                'aria-checked': enabled ? 'true' : 'false',
                'aria-label': t('team.enableLabel'),
                'aria-describedby': descriptionId,
                'data-cth-autofocus': switchDisabled ? undefined : '',
                disabled: switchDisabled,
                onClick: () => { changeTeam(!enabled); },
              }, h('span', { className: 'cth-switch-thumb' })),
            ),
            h('p', { className: 'cth-team-description', id: descriptionId }, t('team.description')),
          ) : h('div', { className: 'cth-status' }, t('team.unavailable')),
          actionError ? errorStrip(actionError, false) : null,
        );
      };

      const renderModels = () => {
        const canBack = currentChoice !== undefined;
        let autoAssigned = canBack || showSearch;
        const groupNodes = visibleGroups.map(group => h('div', { key: group.id, className: 'cth-group' },
          h('div', { className: 'cth-group-label' }, group.name),
          group.models.map(model => {
            const selected = state.current !== null && state.current.provider === group.id && state.current.model === model.id;
            const pendingThis = state.pending !== null && state.pending.provider === group.id && state.pending.model === model.id;
            const autoAttr = !autoAssigned ? '' : undefined;
            if (!autoAssigned) autoAssigned = true;
            return h('button', {
              key: model.id, type: 'button',
              className: 'cth-option' + (selected ? ' cth-option-selected' : ''),
              title: model.name,
              'aria-pressed': selected ? 'true' : 'false',
              'data-cth-autofocus': autoAttr,
              disabled: busy,
              onClick: () => chooseModel(group, model),
            },
              h('span', { className: 'cth-option-name' }, model.name),
              h('span', { className: 'cth-option-mark', 'aria-hidden': 'true' }, pendingThis ? h('span', { className: 'cth-spinner' }) : selected ? h(CheckIcon) : null),
            );
          }),
        ));
        const empty = state.status !== 'loading' && visibleGroups.length === 0;
        return h('div', { className: 'cth-model-pane' },
          h('div', { className: 'cth-pane-head' },
            canBack ? h('button', { type: 'button', className: 'cth-back', 'aria-label': t('back'), 'data-cth-autofocus': !showSearch ? '' : undefined, onClick: () => { setQuery(''); setActionError(null); setView('root'); } }, h(ChevronLeft)) : null,
            h('span', { className: 'cth-pane-title' }, t('model')),
            busy ? h('span', { className: 'cth-spinner cth-pane-spinner', 'aria-hidden': 'true' }) : null,
          ),
          showSearch ? h('div', { className: 'cth-search-wrap' },
            h('input', {
              type: 'search', className: 'cth-search', placeholder: t('searchPlaceholder'), 'aria-label': t('searchPlaceholder'),
              value: query, onChange: event => setQuery(event.target.value), disabled: busy,
              'data-cth-autofocus': canBack ? undefined : '',
            }),
          ) : null,
          actionError ? errorStrip(actionError, false) : null,
          loadError ? errorStrip(t('error', { message: loadError }), true) : null,
          state.status === 'loading' && groups.length === 0 ? h('div', { className: 'cth-status' }, t('loading')) : null,
          empty ? h('div', { className: 'cth-status' }, t(choices.length === 0 ? 'noModels' : 'searchEmpty')) : null,
          h('div', { className: 'cth-groups' }, groupNodes),
        );
      };

      const menu = open && Portal ? h(Portal, null,
        h('div', {
          ref: menuRef, id: id + '-menu', className: 'cth-menu', style: anchorStyle, role: 'dialog', 'data-cth-menu': '',
          'aria-label': t('menuAria'), 'aria-busy': busy ? 'true' : undefined,
        },
          view === 'root' ? renderRoot() : view === 'team' ? renderTeam() : renderModels(),
        ),
      ) : null;

      const modal = confirmOpen && Portal ? h(Portal, null,
        h('div', {
          className: 'cth-modal-backdrop',
          onMouseDown: event => { if (event.target === event.currentTarget && !confirmSaving) cancelDisableConfirm(); },
        },
          h('div', { ref: modalRef, className: 'cth-modal', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': id + '-modal-title' },
            h('h2', { id: id + '-modal-title', className: 'cth-modal-title' }, t('team.disableTitle')),
            h('div', { className: 'cth-modal-copy' },
              h('p', null, t('team.disableDescription')),
              h('p', null, t('team.disableWarning')),
            ),
            confirmError ? h('p', { className: 'cth-modal-error', role: 'alert' }, confirmError) : null,
            h('div', { className: 'cth-modal-actions' },
              h('button', { type: 'button', className: 'cth-btn cth-btn-outline', 'data-cth-modal-autofocus': '', disabled: confirmSaving, onClick: cancelDisableConfirm }, t('team.cancel')),
              h('button', { type: 'button', className: 'cth-btn cth-btn-danger', disabled: confirmSaving, onClick: confirmDisableTeam }, t('team.confirmDisable')),
            ),
          ),
        ),
      ) : null;

      const toast = notice && Portal ? h(Portal, null, h('div', { className: 'cth-toast', role: 'status' }, notice)) : null;

      return h(React.Fragment, null,
        h('style', null, CSS),
        h('div', {
          ref: rootRef, className: 'cth-root', style: anchorStyle,
          onKeyDown: event => {
            if (event.key === 'Escape' && open) { event.preventDefault(); event.stopPropagation(); close(true); }
          },
        },
          h('button', {
            ref: triggerRef, type: 'button', className: 'cth-trigger', style: anchorStyle,
            'aria-label': triggerAria, 'aria-haspopup': 'dialog', 'aria-expanded': open, 'aria-controls': open ? id + '-menu' : undefined,
            title: triggerTitle, 'aria-busy': busy ? 'true' : undefined, disabled: Boolean(locked),
            onClick: () => { if (open) close(true); else show(); },
          },
            h('span', { className: 'cth-trigger-icon', 'aria-hidden': 'true' }, h(ModelIcon)),
            h('span', { className: 'cth-trigger-label' }, modelLabel),
            showTeam ? h('span', { className: 'cth-team-badge', title: t('team.title'), 'aria-hidden': 'true' }, h(TeamIcon)) : null,
            effortLabel !== undefined ? h('span', { className: 'cth-trigger-caption' }, effortLabel) : null,
            busy ? h('span', { className: 'cth-spinner', 'aria-hidden': 'true' }) : h('span', { className: 'cth-chevron' + (open ? ' cth-chevron-open' : ''), 'aria-hidden': 'true' }, h(ChevronDown)),
          ),
          menu,
          modal,
          toast,
        ),
      );
    }

    return {
      inject: ['slots', 'locale', 'modelDirectories', 'sessions'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, DICTS), 'codex-thinking-slider: dictionaries');
        let teamBridge = null;
        ctx.inject(['remote', 'remote:agentTeams'], scope => {
          const selectTeamMode = async (sessionId, enabled) => {
            const response = await scope.remote.agentTeams.setEnabled(sessionId, enabled);
            if (!response.ok) throw response.error;
            const settings = scope.get('configForms') && scope.get('configForms').get('agent-team');
            let saved;
            if (settings) {
              try { saved = await settings.set('defaultEnabled', enabled); }
              catch (error) { scope.logger.warn(error); saved = false; }
            }
            return saved === false ? 'defaultFailed' : null;
          };
          teamBridge = { selectTeamMode };
          scope.effect(() => () => { teamBridge = null; });
        });
        ctx.slots.inject('conversation.input.model', () => ctx.slots.register({
          name: 'conversation.input.model',
          priority: -10,
          locale: NS,
          inject: (sessionId) => {
            const directory = ctx.modelDirectories.directoryFor(sessionId);
            const address = ctx.sessions.subagentAddress(sessionId);
            const available = address === undefined || address.mode === 'continuable';
            return {
              available,
              directory: directory.store,
              load: () => { if (available) directory.load().catch(() => {}); },
              select: (selection) => available ? directory.select(selection) : Promise.resolve(undefined),
              selectTeamMode: (enabled) => teamBridge
                ? teamBridge.selectTeamMode(sessionId, enabled)
                : Promise.reject(new Error('agent teamwork is unavailable')),
            };
          },
        }, CodexModelSeat));
      },
    };
  },
});
