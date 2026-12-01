/**
 * Service Host · 前端核心状态、服务描述符与双维遥测类型契约
 * 严格对齐 PRODUCT.md 与 README.md 六态状态机及独立带宽口径
 */

export type ServiceLifecycleState =
  | 'running'
  | 'starting'
  | 'stopping'
  | 'stopped'
  | 'faulted'
  | 'unverified'

export type RuntimeKind = 'java-jar' | 'python-exe' | 'go-bin' | 'node-ssr' | 'script'

export type ThemeMode = 'dark' | 'light'

export interface ManagedServiceItem {
  id: string
  name: string
  displayName: string
  runtime: RuntimeKind
  runtimeLabel: string
  state: ServiceLifecycleState
  stateLabel: string
  /** 注册即终身锁定的内部池化端口（25000–25999） */
  fixedPort: number
  /** 对外统一路由入口（子域名或完整路径段前缀） */
  routeEntry: string
  stripPrefix: boolean
  pid: number | null
  processTreeCount: number
  command: string
  workdir: string
  /** 网关代理层统计的实时下行/上行字节速率（单位：B/s） */
  proxyRxBps: number
  proxyTxBps: number
  rps: number
  latencyMs: number
  lastTransitionAt: string
  faultReason?: string
}

export interface ProcessBandwidthEntry {
  instanceKey: string
  pid: number
  processName: string
  /** 所属受管服务 ID；未登记野进程为 null */
  ownerServiceId: string | null
  ownerServiceName: string | null
  attribution: 'managed' | 'host-proxy' | 'unmanaged'
  isLoopback: boolean
  /** 跨主机接收速率（单位：B/s） */
  rxBps: number
  /** 跨主机发送速率（单位：B/s） */
  txBps: number
  sessionTotalBytes: number
  note?: string
}

export interface CollectorStatus {
  healthy: boolean
  lastSampleTime: string
  degradedReason?: string
}
