# @local/dsh-powertools-glow

为 **DeepSeek Harness (DSH)** 复刻 Antigravity Powertools 同款流光动效与 3D 状态粒子球的零构建本地插件。

> 视觉效果与交互设计灵感及部分核心着色器/粒子形态参考移植自 [WhiteBr1ck/agy-powertools](https://github.com/WhiteBr1ck/agy-powertools)（MIT License）。

## 核心功能

1. **输入框 & 覆盖卡片环绕流光（WebGL SDF + SVG 降级）**
   - 当会话处于运行中或等待交互时，在 DSH 输入框（`[data-composer-card]`）以及待审批/待提问覆盖弹窗（`[data-approval-key]` / `[data-question-key]`）外圈渲染平滑的圆角矩形 SDF 环绕光束与 48 采样高斯光晕，并与 `@michengai/dsh-codex-ui` 毛玻璃样式兼容。
   - 内置 **Gemini 幻彩**（默认）、**极光绿蓝**、**霓虹光谱**、**赛博电音**、**跟随主题色** 5 套配色；当存在待确认审批或提问交互时自动切换暖琥珀提示流光。
   - 支持 `0.25x – 2.0x` 速度与粗细调节；采用零布局回流的 rAF 循环，支持窗口失焦自动降至 20fps、切后台或移出视口自动暂停渲染，并遵循 `prefers-reduced-motion`。
2. **侧边栏运行会话流光（1px 极细光边 + 晕影）**
   - 实时订阅 `uiSession.sessionStatus` 与 `sessions.list`，为侧边栏中正在运行或等待确认的会话行（`[data-row-key^="session:"]`）叠加流光效果。
   - 支持 **内发光脉冲 (`pulse-inner`)**（默认）、**外光晕脉冲 (`pulse-outside`)**、**底部扫光 (`sweep`)** 3 种样式，配色可独立选择或跟随输入框（待确认自动切换暖琥珀）。
3. **3D 状态粒子球（128 粒子形态渐变 + 900ms 防闪烁驻留）**
   - 直接订阅 `sessions.binding(id)` 的 `eventSource` 实时事件流，按当前阶段自动切换粒子形态：

     | 状态模式 | DSH 事件来源与触发条件 | 粒子形态 |
     | :--- | :--- | :--- |
     | `solving`（思考推演） | `reasoning-delta` 思考输出流 | 经纬旋转点阵球 |
     | `searching`（检索查阅） | `read` / `grep` / `glob` / `search` / `web` / `fetch` 等检索工具 | 斐波那契雷达扫光球 |
     | `working`（工具执行） | `edit` / `write` / `bash` 等修改与命令工具 | 高能粒子旋涡球 |
     | `composing`（生成回复） | `text-delta` 正文流式回复 | 丝绸谐波球 |
     | `connecting`（协作连接 / 等待模型） | `mcp__*` 外部 MCP 调用、`subagent`、网络重试（`llm/retry`）、或新轮次/工具结果后等待模型首 token（TTFT） | 26 节点星座连线球 |
     | `breathing`（等待确认） | `pendingInteraction` 工具审批 / 提问弹窗 | 暖琥珀双环呼吸 |
     | `complete` / `error`（已完成 / 出错） | `turn/end` 或未读完成 / 错误态 | 静止圆点外环 + 对勾（`✓`）/ 感叹号（收敛后零渲染开销） |

   - 支持 **4 种显示位置**：
     - **输入框居中背景**（默认，不遮挡文字与按钮；出现待确认覆盖弹窗或处于 `breathing` 时仅保留琥珀色流光，自动隐藏弹窗内粒子球）
     - **输入框左侧背景**
     - **会话标题栏**（标题栏最左侧 34px 无边框纯粒子球，悬停提示状态名称）
     - **状态行（替换鲸鱼尾）**（嵌入 `[data-chat-running]` 状态行首部）
   - 支持调节背景透明度（`10%–100%`）与粒子球尺寸（`48px–110px`）。
4. **DSH 原生设置面板**
   - 在 DSH **设置 → 流光动效** 中提供内置实时预览窗（支持交互切换 5 种运行态与已完成态）、总开关、空闲时常驻预览开关及全部外观参数滑块。配置原子化持久化保存于宿主 `plugin-data/dsh-powertools-glow/settings.json`。

## 离线预览

克隆仓库后直接在浏览器打开 [preview.html](./preview.html)（无需构建或联网），即可交互测试 5 种运行态 + 待确认弹窗 + 已完成 + 空闲、4 种粒子球显示位置、深浅色主题切换及全部参数调节。

## 安装方式

> **注意**：修改 `~/.dsh/profiles/desktop` 前请先完全退出 `DeepSeek Harness.exe`，避免进程占用或配置被覆盖。

1. 克隆仓库到本地目录，例如 `/path/to/dsh-powertools-glow`：
   ```bash
   git clone https://github.com/CR4Player/dsh-powertools-glow.git /path/to/dsh-powertools-glow
   ```
2. 编辑 DSH Desktop 的 profile 配置 `~/.dsh/profiles/desktop/package.json`：
   - 在 `dependencies` 中添加本地链接（也可直接指向 GitHub 仓库）：
     ```json
     "@local/dsh-powertools-glow": "link:/path/to/dsh-powertools-glow"
     ```
   - 在 `dsh.profile.bundles` 数组中加入：
     ```json
     "@local/dsh-powertools-glow"
     ```
3. 使用 DSH 内置的 `pnpm` 在 `~/.dsh/profiles/desktop` 目录执行 `pnpm install --prefer-offline` 完成依赖链接，之后重新启动 DSH（本地开发修改 `client.js` 后在 DSH 内按 `Ctrl+R` 刷新即可生效）。

## 本地测试

```bash
node --check index.js
node --check client.js
node --test test/plugin.test.js
```

## 致谢与开源协议

- 本项目的视觉效果与动效设计灵感来源于并参考移植了 **[WhiteBr1ck/agy-powertools](https://github.com/WhiteBr1ck/agy-powertools)**（MIT License，`Copyright (c) 2026 WhiteBr1ck and contributors`），包括 WebGL SDF 环绕流光着色器思路、侧边栏 1px 三光斑光边样式以及 128 粒子 3D 状态球形态设计；本项目针对 DeepSeek Harness (DSH) 插件架构、原生 DOM 与会话事件流进行了重写和适配。
- 本项目基于 [MIT License](./LICENSE) 开源。
