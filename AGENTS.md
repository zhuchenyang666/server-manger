# Server Manager (服务宿主) · 跨主机 Antigravity 协同开发规范

本文件为 `server-manger` 仓库级常驻规则（Workspace `AGENTS.md`），随代码库在 `pigzhu` 的多台开发主机之间同步生效。任何主机上的 Antigravity 会话进入本仓库工作时，必须严格遵守本文件与全局 `my-style`、`agy-fast` 规范。

---

## 1. 跨主机无缝接力协议（Multi-Host Sync Protocol）

### 1.1 权威真相源（Single Source of Truth）

切换主机或开启新会话时，禁止凭猜测假设业务规则或界面色值，按需读取以下权威文档：

1. **产品边界与刚性红线**：`PRODUCT.md`（六态状态机、端口终身制、双维流量独立口径、安全卸载边界）
2. **全景需求与开源复用清单**：`服务监听需求分析.md`（功能需求、UI 视图需求、前后端开源参考项目）
3. **后端细化规则与验收用例**：`README.md`（8 项 Windows 核心验收场景）
4. **双主题液态毛玻璃设计系统**：`DESIGN.md` 与 `.impeccable/design.json`（所有颜色、圆角、阴影、毛玻璃与组件 Token）

### 1.2 严禁本机环境耦合（Zero Host-Path Coupling）

- **路径中立**：源码、测试、配置文件与脚本中**严禁硬编码任何主机绝对路径或用户名**（如 `D:\Develop\...`、`C:\Users\pigzhu\...`）。一律使用基于项目根目录的相对路径、`pathlib.Path` 或环境变量（通过 `.env` 注入，仓库仅提交 `.env.example`）。
- **行尾与编码**：所有源码、Markdown、JSON、YAML 统一使用 **UTF-8（无 BOM）** 编码。
- **运行态文件隔离**：SQLite 数据库文件、受管服务运行日志、PID 快照统一存放在仓库根目录的 `data/` 与 `logs/` 下（已在 `.gitignore` 忽略），禁止将临时运行库提交至版本控制导致多机二进制冲突。
- **收工交接纪律**：在任一主机阶段性收工前，确保代码处于可解析状态；若架构决策、目录结构或待确认项已拍板变更，必须同步更新 `PRODUCT.md` 或 `DESIGN.md`，保证另一台主机打开即得最新上下文。

### 1.3 各主机环境搭建（新主机首次打开仓库必做）

```powershell
uv venv .venv --python 3.12          # 后端：创建虚拟环境
uv run python backend/main.py        # 验证：应输出 Venv OK  : True
cd frontend; npm.cmd install         # 前端：安装依赖（PowerShell 用 npm.cmd 绕开执行策略）
npm.cmd run dev                      # 启动 Vite，访问 http://localhost:5173
```

- 远程仓库：`origin = https://github.com/zhuchenyang666/server-manger.git`，主分支 `main`。
- 开工先 `git pull --rebase origin main`，收工前提交并推送，避免两台主机历史分叉。
- **仓库哈希算法为 SHA-256**（建远程仓库时选定）：需 Git >= 2.42。其他主机请用 `git clone` 获取，**不要手动 `git init`**；如确需 `git init`，必须加 `--object-format=sha256`，否则推送会报 `does not support this repository's hash algorithm`。
- 前端图标统一用 `@lucide/vue`；`echarts` 为 6.x；`npm audit` 应保持 0 漏洞。

---

## 2. 标准目录结构契约

多机迭代过程中严格沿用以下目录划分，禁止在根目录随意散落业务源码：

```text
server-manger/
├── AGENTS.md                 # 跨主机 Antigravity 协同开发与编码宪章（本文件）
├── PRODUCT.md                # 产品定位、业务红线与开放决策真相源
├── DESIGN.md                 # 暗色/浅色双主题 macOS 液态毛玻璃设计系统规范
├── README.md                 # 后端业务需求讨论稿与 Windows 验收场景
├── 服务监听需求分析.md         # 全景业务需求与前后端开源项目参考矩阵
├── docs/
│   └── design/               # 初版及各阶段 UI 设计图稿（Light / Dark 渲染图与概念图）
├── frontend/                 # 前端工程（Vite + Vue 3 + TypeScript）
│   ├── preview.html          # 零构建双主题可交互设计初稿预览页
│   └── src/                  # 模块化 Vue 3 组件、类型契约与双主题样式 Token
├── pyproject.toml            # uv 项目配置（Python >= 3.12，依赖随后端开发逐步加入）
├── .venv/                    # [Git 忽略] uv 虚拟环境（各主机各自创建，不同步）
├── backend/                  # Python + FastAPI 控制面、反代数据面与带宽采集器（当前仅 main.py 环境验证脚本）
├── data/                     # [Git 忽略] 运行时 SQLite 数据库与持久化状态
└── logs/                     # [Git 忽略] 宿主自身与受管服务标准输出/错误滚动日志
```

---

## 3. 核心业务架构守则（开发严禁违背）

1. **控制面 / 数据面 / 观测面三权分立**：
   - **控制面**：负责描述符校验、固定端口池（`25000–25999`）分配持久化、服务六态流转（`Stopped` / `Starting` / `Running` / `Stopping` / `Faulted` / `Unverified`）及管理鉴权。
   - **数据面**：异步流式 HTTP 反向代理，严格执行 `404`（未知路由）、`503`（已登记但非 `Running` 状态）、上游业务状态码原样透传三态分离；路径前缀匹配必须按**完整路径段**比对。
   - **观测面**：Windows 平台采用 `Job Object` 绑定整棵受管进程树（先发温和退出信号等待 `10s` 宽限期，超时强杀整树）；全机进程带宽与网关代理流量**分表分通道统计，严禁混加**，本机回环流量单独标记，采集中断或权限不足必须显式上报“样本缺失”状态而非返回 `0`。
2. **端口防劫持与数据安全**：
   - 内部端口注册后终身固定，仅卸载后释放；每次启动前必须校验端口可用性，发现外部进程抢占立即报错阻断，绝不将请求转发给非受管程序。
   - 卸载服务仅清理宿主数据库记录、路由和端口占用，**严禁删除管理员磁盘上的业务程序与数据目录**。

---

## 4. 编码与 Doxygen 接口注释规范（强制执行）

无论在 Python 后端、TypeScript 前端核心模块还是未来可能的 C/C++ 原生扩展中，**新增或修改对外暴露的函数接口、FastAPI 路由入口、核心业务类公开方法、跨模块桥接接口及回调函数**时，必须统一采用 **Doxygen 格式注释**：

1. **`@brief`**：格式为 `函数名称：<函数名>；函数功能：<简明准确的功能描述>`。
2. **`@param[in]` / `@param[out]` / `@param[in,out]`**：逐一标明方向，写清**单位与边界契约**（如字节数 `bytes`、速率单位 `B/s`、端口号有效区间 `25000–25999`、超时毫秒/秒数、字符串编码格式、回调函数签名有效性要求、保留参数说明）。
3. **`@return`**：写明成功返回值、异常/错误码枚举及其具体触发业务场景。
4. **`@date`**：填写真实修改日期，格式固定为 `修改日期：YYYY-MM-DD`。
5. **`@author`**：固定填写 `修改人：pigzhu`。
6. **`@note`**：涉及跨平台差异（Windows Job Object vs Linux 进程组）、线程/协程并发互斥或资源释放责任时补充警示。

---

## 5. 前端开发与双主题 UI 审美铁律

1. **先读规范再动样式**：修改任何页面或组件样式前，必须先查阅仓库根目录 `DESIGN.md` 以及全局 `ui-taste` 技能，严禁凭感觉硬编码孤立的十六进制颜色。
2. **双套科技风主题同步交付**：
   - 任何新增组件或图表必须同时适配 **浅色科技风（`:root` / `[data-theme="light"]` · Glacier Liquid Glass）** 与 **深色科技风（`[data-theme="dark"]` · Obsidian Liquid Glass）**，切换主题不得出现白底白字、黑底黑边或脏黑阴影。
3. **macOS 液态毛玻璃悬浮卡片四要素**：
   - **圆角同心**：外层悬浮卡片统一 `12px`（`--radius-card`），内层控件/胶囊 `6px–8px`（`--radius-control`）。
   - **极细切边**：使用 `1px solid` 低不透明度半透明描边（浅色 `6%–10%` 深色阶，深色 `8%–14%` 亮白微光切边 + 顶部 `1px` 内高光折射边），严禁粗重实线框。
   - **清透双层柔影**：浅色采用混入冷灰蓝色相的极低透明度弥散阴影（`4%–8%`），深色采用 `28%–45%` 纵深柔影拉开层次。
   - **克制装饰**：macOS 三色窗口控制圆点（`#ff5f56` / `#ffbd2e` / `#27c93f`）**仅用于实时终端日志面板与描述符代码预览器**，普通业务指标卡与表格禁止滥用。
4. **拥抱成熟开源组件，拒绝重复造轮子**：
   - 抽屉、弹窗、选项卡、开关、下拉菜单优先复用 `shadcn-vue` (`Reka UI`) 原语；毛玻璃容器参考 `Inspira UI`；图标统一使用 `@lucide/vue`（`lucide-vue-next` 已弃用，禁止使用）；时序曲线使用 `Apache ECharts`；所有端口、PID、速率、延迟强制启用等宽字体与 `font-variant-numeric: tabular-nums`。
