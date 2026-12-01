# 服务宿主 (Service Host) · 初版 UI 设计图稿集

本目录存放双主题科技风（macOS 液态毛玻璃 + 悬浮卡片）初版视觉设计图稿，配套设计规范见仓库根目录 [DESIGN.md](../../DESIGN.md)，可交互前端初稿见 [frontend/preview.html](../../frontend/preview.html)。

## 图稿清单

### A. 真实前端渲染像素级 UI 初稿（中文字段精准对齐）

1. **[01-dark-overview.png](./01-dark-overview.png)** — **曜石暗色主题 · 全局态势与双维流量总览**
   展示悬浮毛玻璃导航坞、故障服务自动熔断提示（`HTTP 503` 拦截但保留 `:25003`）、双维实时流量对照曲线（直观捕获绕过代理直连差额 `+52.6 MB/s`）、全机进程带宽 Top 4 与核心异构服务卡片。
2. **[02-light-overview.png](./02-light-overview.png)** — **冰川浅色主题 · 全局态势与双维流量总览**
   展示冷调雾白画布上的高透亮白磨砂悬浮卡片、`1px` 极细深灰蓝描边与清透弥散柔影，适配日间高频配置场景。
3. **[03-dark-services-terminal.png](./03-dark-services-terminal.png)** — **曜石暗色主题 · 异构服务编排与 macOS 终端实时日志抽屉**
   展示异构服务列表（Spring Boot JAR / Go EXE / Python EXE / Node SSR）与右侧滑出式详情抽屉，内含 `Windows Job Object` 进程树核验与 `Ray.so` 风格三色圆点环形缓冲日志终端。
4. **[04-light-bandwidth-radar.png](./04-light-bandwidth-radar.png)** — **冰川浅色主题 · 全机进程带宽雷达与缺样诚实告警**
   展示跨主机外网与本机回环隔离切换、受管子进程与未纳管外部进程归属标签，以及 ETW 采集中断时的琥珀色“样本缺失提示（不伪造 0 B/s）”横幅。

### B. 视觉概念氛围探索图（AI Concept Comps）

5. **[05-concept-dark-liquid-glass.jpg](./05-concept-dark-liquid-glass.jpg)** — **暗色科技风 · macOS 液态毛玻璃空间悬浮概念效果图**
6. **[06-concept-light-liquid-glass.jpg](./06-concept-light-liquid-glass.jpg)** — **浅色科技风 · macOS 冰川毛玻璃空间悬浮概念效果图**
