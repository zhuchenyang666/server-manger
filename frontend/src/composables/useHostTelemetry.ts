import { computed, ref } from 'vue'
import type {
  CollectorStatus,
  ManagedServiceItem,
  ProcessBandwidthEntry,
  ServiceLifecycleState,
  ThemeMode,
} from '@/types/telemetry'

/**
 * @brief 函数名称：formatByteRate；函数功能：将字节每秒速率格式化为固定精度可读带宽字符串。
 * @param[in] bytesPerSec 采样窗口内计算出的字节速率，单位为 B/s，非负浮点数（>= 0）。
 * @return 格式化后的速率文本（如 "49.2 MB/s"、"820 KB/s"、"0 B/s"），供等宽仪表组件直接渲染。
 * @date 修改日期：2026-12-01
 * @author 修改人：pigzhu
 */
export function formatByteRate(bytesPerSec: number): string {
  if (!Number.isFinite(bytesPerSec) || bytesPerSec <= 0) {
    return '0.0 KB/s'
  }
  const kb = 1024
  const mb = kb * 1024
  if (bytesPerSec >= mb) {
    return `${(bytesPerSec / mb).toFixed(1)} MB/s`
  }
  if (bytesPerSec >= kb) {
    return `${(bytesPerSec / kb).toFixed(1)} KB/s`
  }
  return `${Math.round(bytesPerSec)} B/s`
}

/**
 * @brief 函数名称：useHostTelemetry；函数功能：管理控制台深浅双主题切换、受管服务状态流转与双维流量遥测快照。
 * @param[in] initialTheme 初始主题模式，取值为 'dark'（曜石暗色）或 'light'（冰川浅色）。
 * @return 包含当前主题、受管服务列表、全机进程带宽列表、采集器健康态及生命周期操作方法的响应式组合式对象。
 * @date 修改日期：2026-12-01
 * @author 修改人：pigzhu
 * @note 网关代理流量与全机进程带宽严格分通道维护，禁止在前端汇总展示时将两者相加。
 */
export function useHostTelemetry(initialTheme: ThemeMode = 'dark') {
  const theme = ref<ThemeMode>(initialTheme)
  const collector = ref<CollectorStatus>({
    healthy: true,
    lastSampleTime: '23:42:18',
  })

  const services = ref<ManagedServiceItem[]>([
    {
      id: 'svc-order',
      name: 'order-core-api',
      displayName: '订单交易核心服务',
      runtime: 'java-jar',
      runtimeLabel: 'Spring Boot JAR',
      state: 'running',
      stateLabel: '运行中',
      fixedPort: 25001,
      routeEntry: '/svc/order/',
      stripPrefix: true,
      pid: 14820,
      processTreeCount: 2,
      command: 'java -Xms512m -Xmx1024m -jar order-core-2.4.0.jar --server.port=${PORT}',
      workdir: './apps/order-core',
      proxyRxBps: 2.1 * 1024 * 1024,
      proxyTxBps: 8.4 * 1024 * 1024,
      rps: 842,
      latencyMs: 14,
      lastTransitionAt: '今日 09:15:02',
    },
    {
      id: 'svc-etl',
      name: 'python-etl-sync',
      displayName: '异构数据归集引擎',
      runtime: 'python-exe',
      runtimeLabel: 'Python EXE',
      state: 'running',
      stateLabel: '运行中',
      fixedPort: 25002,
      routeEntry: '/svc/etl/',
      stripPrefix: true,
      pid: 19360,
      processTreeCount: 4,
      command: 'etl_worker_host.exe --listen 127.0.0.1:${PORT} --workers 3',
      workdir: './apps/python-etl',
      proxyRxBps: 320 * 1024,
      proxyTxBps: 640 * 1024,
      rps: 64,
      latencyMs: 28,
      lastTransitionAt: '今日 11:30:44',
    },
    {
      id: 'svc-report',
      name: 'report-exporter',
      displayName: '财务报表签章服务',
      runtime: 'go-bin',
      runtimeLabel: 'Go Native EXE',
      state: 'faulted',
      stateLabel: '故障',
      fixedPort: 25003,
      routeEntry: '/svc/report/',
      stripPrefix: false,
      pid: null,
      processTreeCount: 0,
      command: 'report_exporter.exe -addr 127.0.0.1:${PORT}',
      workdir: './apps/report-exporter',
      proxyRxBps: 0,
      proxyTxBps: 0,
      rps: 0,
      latencyMs: 0,
      lastTransitionAt: '23:38:19',
      faultReason: '进程异常退出 (ExitCode 137)：内存峰值超限，网关已熔断返回 HTTP 503，端口 :25003 保留锁定',
    },
  ])

  const processRadar = ref<ProcessBandwidthEntry[]>([
    {
      instanceKey: '19408-20261201',
      pid: 19408,
      processName: 'data-sync-worker.exe',
      ownerServiceId: 'svc-etl',
      ownerServiceName: 'python-etl-sync',
      attribution: 'managed',
      isLoopback: false,
      rxBps: 49.2 * 1024 * 1024,
      txBps: 1.4 * 1024 * 1024,
      sessionTotalBytes: 14.8 * 1024 * 1024 * 1024,
      note: '子进程绕过代理直连远端对象存储拉取分片',
    },
    {
      instanceKey: '8812-20261201',
      pid: 8812,
      processName: 'backup_uploader.exe',
      ownerServiceId: null,
      ownerServiceName: null,
      attribution: 'unmanaged',
      isLoopback: false,
      rxBps: 120 * 1024,
      txBps: 11.6 * 1024 * 1024,
      sessionTotalBytes: 3.2 * 1024 * 1024 * 1024,
      note: '未纳管外部程序持续向外网发送数据',
    },
  ])

  const applyTheme = (nextTheme: ThemeMode) => {
    theme.value = nextTheme
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-theme', nextTheme)
    }
  }

  const transitionService = (serviceId: string, target: ServiceLifecycleState) => {
    const item = services.value.find((s) => s.id === serviceId)
    if (!item) return
    item.state = target
    const labels: Record<ServiceLifecycleState, string> = {
      running: '运行中',
      starting: '启动中',
      stopping: '停止中',
      stopped: '已停止',
      faulted: '故障',
      unverified: '待核实',
    }
    item.stateLabel = labels[target]
  }

  const runningCount = computed(() => services.value.filter((s) => s.state === 'running').length)
  const faultCount = computed(() => services.value.filter((s) => s.state === 'faulted').length)

  return {
    theme,
    collector,
    services,
    processRadar,
    runningCount,
    faultCount,
    applyTheme,
    transitionService,
  }
}
