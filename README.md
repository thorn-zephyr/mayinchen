j# 思考程度滑块（Thinking effort slider）

把输入区模型菜单里的推理等级列表替换为带刻度的滑块：轨道使用 DSH 主题的强调色渐变，卡片、文字、边框和圆点全部跟随浅色/深色主题；档位规则与原模型菜单完全一致（例如 DeepSeek 不显示 `Off`，除非它是模型默认值）。模型菜单里的“智能体团队协作”（Agent teamwork）开关入口与设置面板也保留在自定义菜单中。

## 使用

1. 点击输入区右下角的模型按钮（例如 `DeepSeek-V4.1-Flash Max`）。
2. 在弹出的模型菜单顶部拖动滑块，或点击轨道、按方向键切换思考程度；点击标题旁的圆形箭头恢复默认。
3. 点击下方的“模型”行进入模型列表，可搜索并切换模型。
4. 点击“智能体团队协作”行进入设置面板，可打开或关闭团队协作；会话已有模型请求时关闭会先弹出确认对话框。

## 实现说明

- 插件以 `priority: -10` 注册 `conversation.input.model` 座位，因此在启用期间接管输入区的模型按钮与菜单；停用或卸载插件后自动恢复内置界面。
- 模型目录与选择复用内置的 `modelDirectories` 服务和同一个每会话目录存储，和 `/model` 弹窗保持同步；`/model` 命令仍然打开内置模型选择弹窗。
- 滑块档位来自所选模型公布的 `reasoning.efforts`，并沿用内置菜单的过滤规则（DeepSeek 账号/官方提供方默认隐藏 `off`，仅当它是该模型默认档位时显示）；不额外添加模型不支持的档位。轨道只填充到当前档位：已选部分使用主题强调色的浅→深渐变（档位越高，到达的颜色越深），未达部分为中性底色，已达刻度的圆点为反白、未达刻度为中性灰。
- 配色只使用宿主主题 token：滑块强调色为 `--dsw-alias-state-business-primary`，卡片表面为 `--dsw-alias-bg-module-platform`，文字、边框、轨道、开关与圆点使用对应的 `--dsw-alias-*` token，因此会随主题切换自动适配。
- 由于本插件接管了 `conversation.input.model` 座位，原插件追加到 `conversation.input.model.options` 的选项不会自动出现；本插件在菜单中重新提供了内置的“智能体团队协作”入口，使用与内置插件相同的 `agentTeams.setEnabled` 远程调用、`agent-team` 设置默认值和 `agentTeam`/`modelSelection` 投影。若内置智能体团队插件被停用，该行会自动隐藏。其他第三方通过 `conversation.input.model.options` 注册的选项暂不会显示。

## English

This bundle replaces the composer's model selector (`conversation.input.model`) with a custom menu featuring a theme-aware thinking-effort slider. The track uses the theme's accent gradient, and every surface, label, border, switch, and tick uses host theme tokens, so it adapts to light and dark themes. Levels follow the stock menu's rules, including hiding `off` for DeepSeek providers unless it is the model default. It reuses the built-in per-session `modelDirectories` service, so selections stay in sync with `/model`. The custom menu also restores the built-in Agent teamwork entry and settings pane (using the same `agentTeams.setEnabled` RPC, `agent-team` default setting, and projections), including the confirmation dialog when disabling after a model request. Other third-party `conversation.input.model.options` contributions are not rendered while this plugin is enabled; disable the plugin to restore the stock menu.
