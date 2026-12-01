---
name: "Service Host · Liquid Glass Telemetry Deck"
description: "macOS 液态毛玻璃悬浮卡片与暗/浅双套精密科技风服务器宿主设计系统"
colors:
  cyan-pulse: "#0EA5E9"
  cyan-deep: "#0284C7"
  indigo-refract: "#6366F1"
  emerald-running: "#10B981"
  amber-transition: "#F59E0B"
  rose-fault: "#F43F5E"
  obsidian-canvas: "#0B1120"
  obsidian-surface: "#162033"
  obsidian-elevated: "#1E293B"
  glacier-canvas: "#F1F5F9"
  glacier-surface: "#FFFFFF"
  glacier-subtle: "#F8FAFC"
  ink-primary: "#0F172A"
  ink-muted: "#475569"
  frost-text: "#F1F5F9"
  frost-muted: "#94A3B8"
typography:
  display:
    fontFamily: "Inter, 'PingFang SC', 'Microsoft YaHei UI', system-ui, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Inter, 'PingFang SC', 'Microsoft YaHei UI', system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Inter, 'PingFang SC', 'Microsoft YaHei UI', system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Inter, 'PingFang SC', 'Microsoft YaHei UI', system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "0em"
  label:
    fontFamily: "Inter, 'PingFang SC', 'Microsoft YaHei UI', system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.35
    letterSpacing: "0.01em"
  mono:
    fontFamily: "'JetBrains Mono', 'Cascadia Mono', 'SFMono-Regular', Consolas, monospace"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1.45
    letterSpacing: "-0.01em"
rounded:
  xs: "6px"
  sm: "8px"
  card: "12px"
  panel: "14px"
  pill: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  xxl: "32px"
components:
  button-primary:
    backgroundColor: "{colors.cyan-deep}"
    textColor: "{colors.glacier-surface}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: "8px 16px"
  button-primary-hover:
    backgroundColor: "{colors.cyan-pulse}"
  button-ghost:
    backgroundColor: "{colors.glacier-subtle}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.sm}"
    padding: "8px 14px"
  card-floating:
    backgroundColor: "{colors.glacier-surface}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.card}"
    padding: "18px 20px"
---

# Design System: Service Host · Liquid Glass Telemetry Deck

## Overview

**Creative North Star: "The Liquid Glass Telemetry Deck"**

服务宿主的视觉世界融合了 **macOS 液态毛玻璃（Liquid Glass Vibrancy）的空间悬浮感** 与 **精密网络遥测仪表的冷静科技感**。系统专为两类真实物理场景打造双套对等主题：夜间值守排障使用的 **曜石液态暗色主题（Obsidian Liquid Glass · Dark Tech）**，以及日间高频登记与配置核对使用的 **冰川液态浅色主题（Glacier Liquid Glass · Light Tech）**。画布底层铺设极低饱和度的环境折射光晕，上层信息块作为半透明磨砂晶格卡片轻盈悬浮，通过 `1px` 微光折射切边与清透双层弥散柔影建立层次，而非依赖粗黑网格线或廉价赛博霓虹发光。

组件工程坚持“站在成熟开源原语肩膀上定制质感”：交互骨架基于 [`unovue/shadcn-vue`](https://github.com/unovue/shadcn-vue)（底层 `Reka UI`）的无障碍抽屉、对话框与选项卡；液态毛玻璃折射边缘参考 [`unovue/inspira-ui`](https://github.com/unovue/inspira-ui)；实时日志终端致敬 [`raycast/ray-so`](https://github.com/raycast/ray-so) 的 macOS 悬浮窗口美学；时序带宽曲线采用 [`apache/echarts`](https://github.com/apache/echarts) 双主题自适应渲染。

**Key Characteristics:**
- **双套一等公民科技主题**：`Obsidian Dark`（深邃蓝曜石底 + 微光白切边）与 `Glacier Light`（冰川雾白底 + 纯净亮白磨砂层）共享同一套语义化 CSS 变量，一键零闪烁切换。
- **macOS 液态毛玻璃材质**：`backdrop-filter: blur(24px) saturate(180%)` 配合顶部 `1px` 内侧高光折射边（Specular Rim），赋予悬浮卡片清透温润的光学厚度。
- **仪表级数字稳定性**：全部端口号、PID、实时速率（`MB/s`）、状态码与耗时严格使用等宽数字（`tabular-nums`），每秒高频刷新不抖动。
- **克制的窗口符号**：macOS 三色控制圆点仅出现在“实时控制台日志”与“服务描述符预览器”上，普通指标卡保持纯粹几何切面。

## Colors

调色盘围绕“冷调深海/冰川中性基底 + 单一电光青科技主色 + 高辨识度四态运行语义色”构建，拒绝高饱和紫粉霓虹污染运维视线。

### Primary
- **Cyan Pulse** (`#0EA5E9`) / **Cyan Deep** (`#0284C7`)：系统唯一科技主色。暗色模式下使用明快的 Cyan Pulse 点亮主操作、当前选中导航与网关流量主曲线；浅色模式下自动收敛为对比度更高的 Cyan Deep，确保白底毛玻璃上文字与图标清晰锐利。

### Secondary
- **Indigo Refract** (`#6366F1`)：辅助对照色，专用于“双维流量脉冲图”中的第二条核心基线（全机跨主机网卡总带宽曲线），与 Cyan Pulse（网关转发流量）形成一眼可辨的冷色系双轨对照，绝不混用为普通按钮装饰色。

### Tertiary
- **Emerald Running** (`#10B981`)：仅代表受管服务处于 `运行中 (Running)` 且内部端口健康可转发，或全机带宽采集器处于正常采样态。
- **Amber Transition** (`#F59E0B`)：代表过渡态（`启动中` / `停止中`）、宿主重启后的 `待核实 (Unverified)` 保护态，或带宽采集中断/样本缺失预警。
- **Rose Fault** (`#F43F5E`)：代表服务异常崩溃进入 `故障 (Faulted)` 态、端口被外部进程抢占冲突，或网关 `5xx` 错误激增。

### Neutral
- **Obsidian Canvas** (`#0B1120`) & **Obsidian Surface** (`#162033`)：暗色模式画布底色与悬浮卡片基底色（明度抬升约 `6%`，实际渲染叠加 `68%–76%` 不透明度毛玻璃），拒绝死黑 `#000000`。
- **Obsidian Elevated** (`#1E293B`)：暗色模式下侧滑抽屉、悬浮下拉菜单与表格悬停高亮层。
- **Glacier Canvas** (`#F1F5F9`) & **Glacier Surface** (`#FFFFFF`)：浅色模式冷雾灰蓝画布与高透亮白磨砂卡片（`78%–86%` 不透明度），利用自然明度差托起卡片，无需深灰重阴影。
- **Glacier Subtle** (`#F8FAFC`)：浅色模式内嵌代码块底色、次级胶囊背景与表头底衬。
- **Ink Primary** (`#0F172A`) / **Ink Muted** (`#475569`)：浅色模式主文本与次级说明文本，冷蓝灰倾向与画布同色相协调。
- **Frost Text** (`#F1F5F9`) / **Frost Muted** (`#94A3B8`)：暗色模式主文本与辅助标签，柔和不刺眼。

### Named Rules
**The Semantic Exclusivity Rule.** 翠绿、琥珀、玫红三色被严格锁定在进程状态、健康心跳与异常告警上，严禁用于常规分类标签（如区分 Java / Python 运行时请使用低饱和中性胶囊配品牌小图标）。

**The Dual-Theme Parity Rule.** 任何界面元素严禁硬编码单一十六进制颜色，必须绑定 `--bg-canvas`、`--card-bg`、`--card-border`、`--text-primary` 等双主题语义变量。

## Typography

**Display & Body Font:** `Inter`, `'PingFang SC'`, `'Microsoft YaHei UI'`, `system-ui`, `sans-serif`
**Label / Telemetry Mono Font:** `'JetBrains Mono'`, `'Cascadia Mono'`, `'SFMono-Regular'`, `Consolas`, `monospace`

**Character:** 中文采用苹方/微软雅黑 UI 的现代无衬线骨架，英文与界面标题采用紧凑理性的 Inter，而一切代表机器真相的标识符（端口 `:25001`、进程 `PID 14820`、路由 `/svc/order/`、吞吐速率 `42.8 MB/s`）统一交由 JetBrains Mono 呈现精密仪表质感。

### Hierarchy
- **Display** (`600`, `28px / 1.75rem`, line-height `1.25`, tracking `-0.025em`)：首屏核心态势总带宽或大号关键计数指标。
- **Headline** (`600`, `20px / 1.25rem`, line-height `1.35`, tracking `-0.02em`)：页面主视图标题（如“全局态势总览”、“全机进程带宽雷达”）。
- **Title** (`600`, `15px / 0.9375rem`, line-height `1.4`, tracking `-0.01em`)：悬浮卡片标题、服务登记名称与侧滑抽屉分节标题。
- **Body** (`400`, `14px / 0.875rem`, line-height `1.55`)：常规说明、配置表单项、表格正文与异常原因描述（单行阅读宽度控制在 `65–75ch` 内）。
- **Label** (`500`, `12px / 0.75rem`, line-height `1.35`, tracking `0.01em`)：状态胶囊、表头字段名、图表坐标轴刻度与辅助元数据。
- **Mono** (`500`, `13px / 0.8125rem`, line-height `1.45`)：端口号、PID、命令行启动参数、实时上下行速率与终端日志流。

### Named Rules
**The Tabular Telemetry Rule.** 所有展示实时速率、字节累计、端口号、PID、请求延迟与倒计时的节点必须声明 `font-variant-numeric: tabular-nums`，彻底消除秒级 WebSocket 刷新时的数字横向跳动。

## Layout

控制台采用经典的 **macOS 悬浮侧边坞（Floating Translucent Sidebar，`232px` 宽）+ 顶栏全局状态条 + 主工作区响应式网格** 的应用布局（Operate Surface）：

- **外框呼吸留白**：侧边导航栏与主内容区并非死板贴边分割，侧边栏自身即为一张距视口左/上/下各 `12px` 的液态毛玻璃圆角悬浮坞（在 `<1024px` 窄屏下自动折叠为抽屉式唤出）。
- **全局态势首屏节奏**：
  1. 顶栏展示宿主在线状态、网关监听入口、带宽采集器健康度、快速检索框与 **Light / Dark 主题切换胶囊**；
  2. 第一行采用 4 列等高态势摘要卡（受管运行态、整机跨网实时吞吐、网关 RPS 与 `503/404` 拦截、端口池占用水位）；
  3. 第二行采用 `7 : 5` 非对称黄金网格——左侧承载“双维流量秒级对比曲线”，右侧承载“全机进程带宽 Top 排行速览”（让绕过代理的直连流量在首屏即无所遁形）；
  4. 第三行承载“异构受管服务悬浮矩阵”与异常告警横幅。
- **非打断式上下文抽屉**：点击任一服务的“日志”或“详情”，从右侧滑出 `560px` 宽的液态毛玻璃抽屉（基于 `shadcn-vue Sheet`），主列表保持可见，避免频繁整页跳转丢失排障视线。

## Elevation & Depth

深度体系采用 **“环境微光折射底布 + 半透明液态磨砂层 + `1px` 高光切边 + 双层低浓度弥散柔影”** 的复合光学模型，严格遵循 `pigzhu` 的 `ui-taste` 悬浮卡片规范：

### Shadow & Glass Vocabulary
- **Light Mode Floating Card** (`background: rgba(255, 255, 255, 0.78)`, `backdrop-filter: blur(24px) saturate(180%)`, `border: 1px solid rgba(15, 23, 42, 0.08)`, `box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.85), 0 12px 28px -6px rgba(15, 23, 42, 0.07), 0 3px 8px -2px rgba(15, 23, 42, 0.04)`)：混入深灰蓝色相的清透柔影配合顶部亮白内高光边，呈现干净的冰川玻璃悬浮感。
- **Dark Mode Floating Card** (`background: rgba(22, 32, 51, 0.68)`, `backdrop-filter: blur(24px) saturate(180%)`, `border: 1px solid rgba(255, 255, 255, 0.10)`, `box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.12), 0 14px 34px -6px rgba(0, 0, 0, 0.45), 0 4px 12px -2px rgba(0, 0, 0, 0.28)`)：暗色吸光环境下提高柔影纵深，并依靠 `10%` 白度外切边与 `12%` 顶部液态高光边将卡片从深海画布中利落剥离。
- **Interactive Hover Lift** (`transform: translateY(-2px)`, transition `200ms cubic-bezier(0.22, 1, 0.36, 1)`)：仅对可点击进入详情的服务卡片启用克制的 `2px` 微抬升与描边微亮反馈，静态图表容器禁止乱飘。

### Named Rules
**The Clean Diffuse Shadow Rule.** 浅色模式下严禁使用不透明度高于 `12%` 的纯黑阴影（会导致边缘像脏灰印）；深色模式下严禁省略 `1px` 半透明亮色描边（否则暗卡与暗底会糊成一片）。

## Shapes

遵循内外同心圆角几何法则（`R_outer = R_inner + padding_compact`）：

- **主悬浮卡片、侧边导航坞、终端窗口**：统一采用温润利落的 `12px` 圆角（`{rounded.card}`），侧滑大抽屉与模态面板采用 `14px`（`{rounded.panel}`）。
- **按钮、输入框、分段切换器、代码块内衬**：统一采用 `8px` 圆角（`{rounded.sm}`）；紧凑型运行时标签采用 `6px`（`{rounded.xs}`）；运行状态指示灯胶囊采用全圆角（`{rounded.pill}`）。
- **无单侧粗色条**：禁止在圆角卡片左侧画一道 `4px` 粗色边来表示故障或运行态（破坏毛玻璃完整性）；统一采用状态呼吸圆点胶囊 + 故障态整圈 `1px` 低饱和玫红微光描边表达。

## Components

所有基础交互组件优先基于 `shadcn-vue` (`Reka UI`) + `Lucide` 构建，通过主题 Token 赋予液态毛玻璃皮肤：

### Buttons
- **Shape:** 温润矩形圆角 (`8px`)，高度固定为紧凑级 `32px` 或标准级 `36px`。
- **Primary:** 填充科技主色（浅色 `#0284C7` / 暗色 `#0EA5E9`），纯白文字配顶部微弱内高光，用于“+ 注册新服务”、“确认启动”。
- **Secondary / Liquid Glass Action:** 半透明磨砂底配 `1px` 细描边，用于卡片内的“日志”、“重启”、“复制入口”。
- **Danger Ghost:** 默认克制中性或淡玫红文字，Hover 时浮现淡玫红半透明底衬（`rgba(244, 63, 94, 0.12)`），用于“停止”与“卸载”。

### Status Chips (六态生命周期胶囊)
- **Style:** 全圆角胶囊 (`9999px`)，内含一颗 `6px` 状态圆点 + 精确中文状态词（`运行中`、`启动中`、`已停止`、`停止中`、`故障`、`待核实`）。
- **State:** `运行中` 圆点带柔和慢速呼吸光晕；`故障` 态配醒目玫红底衬并在卡片底部附带一行可排查的具体退出原因。

### Liquid Glass Service Card (异构服务悬浮卡 · 核心业务组件)
- **Corner & Material:** `12px` 圆角液态毛玻璃卡片，无嵌套子卡片（内部信息通过极细 `1px` 半透明分割线与留白组织）。
- **Anatomy:** 顶部为运行时图标徽章（Spring Boot / Python EXE / Go / Node）+ 服务名 + 六态胶囊；中部为等宽字体的“统一访问入口胶囊（含复制按钮）”与“锁定内部端口 `:2500x` + 进程树节点数”；底部为实时上下行速率与状态联动的快捷操作栏。

### macOS Terminal Log Viewer (悬浮终端日志窗 · 标志性组件)
- **Reference:** 视觉参考 `Ray.so` 与原生 macOS Terminal，底层可挂载虚拟列表或 `xterm.js`。
- **Header:** 顶栏左侧点缀经典三颗 `10px` 窗口圆点（`#ff5f56`、`#ffbd2e`、`#27c93f`，间距 `8px`），中部显示 `stdout / stderr · ring-buffer` 与进程 PID，右侧提供“自动追随（Tail Follow）开关”、“关键词过滤”与“导出”。
- **Body:** 即使在浅色主题下，终端内容区也提供高对比度深色砚台或清透冷灰代码底衬可选，支持 `INFO` / `WARN` / `ERROR` 级别语法高亮。

### Dual-Plane Bandwidth Chart & Process Radar Table (流量脉冲与进程带宽雷达)
- **Chart (`Apache ECharts`):** 双平滑面积折线，主线（Cyan）描绘网关业务转发速率，辅线（Indigo 虚实结合）描绘整机跨主机网卡总吞吐；当整机吞吐显著高于网关流量时，直观暴露“存在绕过代理的直连传输”。
- **Process Radar Table (`shadcn-vue Table`):** 内嵌双向水平速率热度条（下行青蓝、上行靛紫），支持展开受管服务的 `Job Object` 子进程树，并对未登记进程醒目标注 `未纳管进程` 标签。

## Do's and Don'ts

### Do:
- **Do** 在每一处端口号、PID、实时速率和延迟上应用等宽字体与 `tabular-nums`，确保秒级刷新稳如磐石。
- **Do** 让浅色模式与深色模式各自拥有专门调校过的毛玻璃不透明度、描边透明度与阴影浓度（浅色重清透提亮，深色重微光切边）。
- **Do** 在网关代理流量与全机进程带宽并列展示时保留清晰的口径标签（如“网关转发吞吐” vs “全机跨网带宽 · 含直连”），并在样本缺失时渲染琥珀色“采集中断”横幅而非 `0.0 B/s`。
- **Do** 仅在终端日志窗口与描述符代码卡片上使用 macOS 红黄绿三色圆点。

### Don't:
- **Don't** 在卡片内部再套一层带阴影和边框的子卡片（Nested Cards）；卡片内部请使用留白、微底色色块或 `1px` 极淡分割线。
- **Don't** 使用渐变色文字（Gradient Text）、高饱和赛博朋克霓虹发光边框或单侧粗色条（Left-border Accent Bar）。
- **Don't** 在标题上方堆砌无意义的英文装饰小眉标（Eyebrow/Kicker，如 `OVERVIEW / 01`），让中文主标题直接清晰发声。
- **Don't** 用 Emoji 充当正式界面图标；统一使用 `1.75px` 线宽的 `Lucide` 矢量图标与标准运行时 SVG 标志。
