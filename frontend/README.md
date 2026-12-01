# 服务宿主 (Service Host) · 前端工程初稿

本目录包含服务宿主控制面的前端工程代码骨架与零构建双主题交互原型，严格遵循仓库根目录 [DESIGN.md](../DESIGN.md) 与 [PRODUCT.md](../PRODUCT.md) 规范。

## 1. 快速预览方式

1. **零安装直接打开（推荐快速体验初稿）**：
   直接用现代浏览器（Edge / Chrome）打开 [preview.html](./preview.html)，即可交互体验：
   - **曜石暗色（Dark Tech）** 与 **冰川浅色（Light Tech）** 两套 macOS 液态毛玻璃主题切换；
   - **全局态势总览**：双维流量脉冲对照图（网关转发 vs 全机跨网总带宽）+ 故障熔断提示；
   - **异构服务编排中心**：悬浮服务卡片 + 右侧滑出式 `Job Object` 进程树与 `Ray.so` 风格 macOS 实时日志终端；
   - **全机进程带宽雷达**：绕过代理直连子进程与未纳管外部进程定位 + 样本缺失诚实告警预览。
2. **Vite + Vue 3 工程化开发启动**：
   ```bash
   cd frontend
   npm.cmd install   # Windows PowerShell；cmd/bash 可用 npm install
   npm.cmd run dev
   ```

## 2. 复用的热门开源组件与设计参考

| 模块 | 开源项目参考 | 用途说明 |
| :--- | :--- | :--- |
| 无头交互原语 | [`unovue/shadcn-vue`](https://github.com/unovue/shadcn-vue) (`reka-ui`) | 侧滑详情抽屉 (`Sheet`)、分段切换 (`Tabs`)、卸载确认 (`Dialog`)、状态胶囊 (`Badge`) |
| 液态毛玻璃容器 | [`unovue/inspira-ui`](https://github.com/unovue/inspira-ui) | 毛玻璃卡片光学折射边缘与克制的微抬升交互 |
| 悬浮终端窗口 | [`raycast/ray-so`](https://github.com/raycast/ray-so) · [`xtermjs/xterm.js`](https://github.com/xtermjs/xterm.js) | macOS 三色窗口圆点顶栏与环形缓冲控制台日志着色 |
| 实时双维图表 | [`apache/echarts`](https://github.com/apache/echarts) | 网关吞吐与全机跨网带宽秒级平滑面积折线图 |
| 图标体系 | [`lucide-icons/lucide`](https://github.com/lucide-icons/lucide) (`@lucide/vue`) | 统一 `1.75px` 线性科技感图标 |
