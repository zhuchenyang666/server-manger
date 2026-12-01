<script setup lang="ts">
import { ref } from 'vue'
import TerminalLogViewer from '@/components/TerminalLogViewer.vue'
import { formatByteRate, useHostTelemetry } from '@/composables/useHostTelemetry'
import type { ManagedServiceItem } from '@/types/telemetry'

const {
  theme,
  collector,
  services,
  processRadar,
  runningCount,
  faultCount,
  applyTheme,
  transitionService,
} = useHostTelemetry('dark')

const activeTab = ref<'overview' | 'services' | 'radar'>('overview')
const selectedService = ref<ManagedServiceItem | null>(services.value[2])

const sampleLogs = [
  { time: '23:38:15.102', level: 'INFO' as const, text: 'Listening internal loopback 127.0.0.1:25003 (locked pool)' },
  { time: '23:38:17.840', level: 'WARN' as const, text: 'Batch PDF render memory reached 92% of Job Object limit' },
  { time: '23:38:19.011', level: 'ERROR' as const, text: 'Process exited unexpectedly (code=137); gateway route /svc/report/ switched to HTTP 503' },
]
</script>

<template>
  <div class="liquid-stage console-shell">
    <!-- Floating Liquid Glass Sidebar Dock -->
    <aside class="glass-card sidebar-dock">
      <div class="brand-head">
        <div class="brand-mark" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
            <rect x="3" y="4" width="18" height="6" rx="2" />
            <rect x="3" y="14" width="18" height="6" rx="2" />
            <circle cx="7" cy="7" r="1" fill="currentColor" />
            <circle cx="7" cy="17" r="1" fill="currentColor" />
          </svg>
        </div>
        <div>
          <div class="brand-title">服务宿主</div>
          <div class="brand-sub mono">WIN-SRV-2022 · :80/:443</div>
        </div>
      </div>

      <nav class="nav-list" aria-label="主导航">
        <button :class="['nav-item', { active: activeTab === 'overview' }]" @click="activeTab = 'overview'">
          全局态势总览
        </button>
        <button :class="['nav-item', { active: activeTab === 'services' }]" @click="activeTab = 'services'">
          异构服务编排
          <span class="nav-badge mono">{{ services.length }}</span>
        </button>
        <button :class="['nav-item', { active: activeTab === 'radar' }]" @click="activeTab = 'radar'">
          全机进程带宽雷达
        </button>
      </nav>

      <div class="sidebar-foot">
        <div class="collector-line">
          <span class="status-pill running"><i class="dot" />ETW 采集中</span>
          <span class="mono muted-xs">{{ collector.lastSampleTime }}</span>
        </div>
        <div class="muted-xs">端口池 25000–25999 · 终身锁定</div>
      </div>
    </aside>

    <!-- Main Telemetry Workspace -->
    <main class="workspace-main">
      <header class="glass-card top-bar">
        <div>
          <h1 class="view-headline">
            {{ activeTab === 'overview' ? '全局态势总览' : activeTab === 'services' ? '异构服务编排中心' : '全机进程带宽雷达' }}
          </h1>
          <p class="view-subtitle">控制面与反向代理数据面实时联动 · 网关流量与全机跨网带宽独立计量</p>
        </div>
        <div class="top-actions">
          <div class="theme-switch" role="group" aria-label="主题切换">
            <button :class="['theme-pill', { active: theme === 'dark' }]" @click="applyTheme('dark')">曜石暗色</button>
            <button :class="['theme-pill', { active: theme === 'light' }]" @click="applyTheme('light')">冰川浅色</button>
          </div>
          <button class="primary-btn" type="button">+ 注册新服务</button>
        </div>
      </header>

      <!-- KPI Strip -->
      <section class="kpi-grid">
        <article class="glass-card kpi-card">
          <div class="kpi-label">受管服务运行态</div>
          <div class="kpi-value mono">{{ runningCount }} / {{ services.length }}</div>
          <div class="kpi-foot">故障 {{ faultCount }} 项已自动熔断 HTTP 503</div>
        </article>
        <article class="glass-card kpi-card">
          <div class="kpi-label">全机跨主机实时总带宽</div>
          <div class="kpi-value mono">↓ 64.8 MB/s</div>
          <div class="kpi-foot">↑ 18.4 MB/s · 含绕过代理直连进程</div>
        </article>
        <article class="glass-card kpi-card">
          <div class="kpi-label">网关代理转发吞吐</div>
          <div class="kpi-value mono">↓ 12.2 MB/s</div>
          <div class="kpi-foot">906 req/s · 独立口径不与全机相加</div>
        </article>
        <article class="glass-card kpi-card">
          <div class="kpi-label">固定端口池占用</div>
          <div class="kpi-value mono">3 / 1,000</div>
          <div class="kpi-foot">停止或故障保留绑定，仅卸载释放</div>
        </article>
      </section>

      <!-- Services + Terminal Drawer Preview -->
      <section class="content-split">
        <div class="service-list">
          <article
            v-for="svc in services"
            :key="svc.id"
            :class="['glass-card', 'interactive', 'svc-card', { 'fault-ring': svc.state === 'faulted' }]"
            @click="selectedService = svc"
          >
            <div class="svc-top">
              <div>
                <div class="svc-title">{{ svc.name }}</div>
                <div class="muted-xs">{{ svc.displayName }} · {{ svc.runtimeLabel }}</div>
              </div>
              <span :class="['status-pill', svc.state]">
                <i class="dot" />{{ svc.stateLabel }}
              </span>
            </div>

            <div class="svc-route mono">
              <span>入口 {{ svc.routeEntry }}</span>
              <span>内部端口 :{{ svc.fixedPort }}</span>
              <span>进程树 {{ svc.processTreeCount }} 节点</span>
            </div>

            <p v-if="svc.faultReason" class="fault-msg">{{ svc.faultReason }}</p>

            <div class="svc-bottom">
              <span class="mono muted-xs">
                代理吞吐 ↓ {{ formatByteRate(svc.proxyRxBps) }} · ↑ {{ formatByteRate(svc.proxyTxBps) }}
              </span>
              <div class="btn-group" @click.stop>
                <button
                  v-if="svc.state !== 'running'"
                  class="ghost-btn"
                  @click="transitionService(svc.id, 'running')"
                >
                  启动
                </button>
                <button
                  v-else
                  class="ghost-btn danger"
                  @click="transitionService(svc.id, 'stopped')"
                >
                  优雅停止 (10s)
                </button>
              </div>
            </div>
          </article>
        </div>

        <div class="side-detail">
          <article class="glass-card radar-box">
            <h2 class="section-title">全机进程带宽排行（跨主机实测）</h2>
            <div v-for="proc in processRadar" :key="proc.instanceKey" class="proc-row">
              <div>
                <div class="mono proc-name">{{ proc.processName }} (PID {{ proc.pid }})</div>
                <div class="muted-xs">
                  {{ proc.ownerServiceName ? `归属服务：${proc.ownerServiceName}` : '未纳管外部进程' }} · {{ proc.note }}
                </div>
              </div>
              <div class="mono proc-rates">
                <div>↓ {{ formatByteRate(proc.rxBps) }}</div>
                <div class="muted-xs">↑ {{ formatByteRate(proc.txBps) }}</div>
              </div>
            </div>
          </article>

          <TerminalLogViewer
            v-if="selectedService"
            :service-name="selectedService.name"
            :pid-label="selectedService.pid ? `PID ${selectedService.pid}` : '已退出'"
            :lines="sampleLogs"
          />
        </div>
      </section>
    </main>
  </div>
</template>

<style scoped>
.console-shell {
  display: grid;
  grid-template-columns: 236px minmax(0, 1fr);
  gap: 16px;
  padding: 14px;
}

.sidebar-dock {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 18px 14px;
  background: var(--sidebar-bg);
  height: calc(100vh - 28px);
  position: sticky;
  top: 14px;
}

.brand-head {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 4px 6px 16px;
  border-bottom: 1px solid var(--divider-hairline);
}

.brand-mark {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  display: grid;
  place-items: center;
  background: var(--accent-primary-soft);
  color: var(--accent-primary);
}

.brand-title { font-weight: 600; font-size: 15px; }
.brand-sub { font-size: 11.5px; color: var(--text-muted); }

.nav-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: 14px;
  flex: 1;
}

.nav-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 9px 12px;
  border-radius: var(--radius-control);
  border: 1px solid transparent;
  background: transparent;
  color: var(--text-secondary);
  font-size: 13.5px;
  font-weight: 500;
  cursor: pointer;
  text-align: left;
}

.nav-item:hover { background: var(--surface-subtle); }
.nav-item.active {
  background: var(--accent-primary-soft);
  color: var(--accent-primary);
  border-color: var(--card-border-hover);
}

.nav-badge {
  font-size: 11.5px;
  padding: 1px 7px;
  border-radius: 999px;
  background: var(--surface-subtle);
}

.sidebar-foot {
  padding-top: 12px;
  border-top: 1px solid var(--divider-hairline);
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.collector-line {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.workspace-main {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.top-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 20px;
  background: var(--topbar-bg);
}

.view-headline { margin: 0; font-size: 19px; font-weight: 600; letter-spacing: -0.02em; }
.view-subtitle { margin: 3px 0 0; font-size: 12.5px; color: var(--text-muted); }

.top-actions { display: flex; align-items: center; gap: 10px; }

.theme-switch {
  display: inline-flex;
  padding: 3px;
  border-radius: var(--radius-control);
  background: var(--surface-subtle);
  border: 1px solid var(--card-border);
}

.theme-pill {
  border: none;
  background: transparent;
  color: var(--text-muted);
  padding: 5px 11px;
  border-radius: var(--radius-xs);
  font-size: 12.5px;
  font-weight: 500;
  cursor: pointer;
}

.theme-pill.active {
  background: var(--card-bg);
  color: var(--text-primary);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.12);
}

.primary-btn {
  padding: 8px 15px;
  border-radius: var(--radius-control);
  border: 1px solid rgba(255, 255, 255, 0.22);
  background: linear-gradient(180deg, #0ea5e9 0%, #0284c7 100%);
  color: #ffffff;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
}

.kpi-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
}

.kpi-card { padding: 16px 18px; }
.kpi-label { font-size: 12.5px; color: var(--text-muted); font-weight: 500; }
.kpi-value { font-size: 24px; font-weight: 600; margin: 6px 0 4px; letter-spacing: -0.02em; }
.kpi-foot { font-size: 12px; color: var(--text-faint); }

.content-split {
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 14px;
}

.service-list,
.side-detail {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.svc-card { padding: 16px 18px; }
.svc-top { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; }
.svc-title { font-weight: 600; font-size: 15px; }
.svc-route {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin: 12px 0;
  padding: 8px 11px;
  border-radius: var(--radius-control);
  background: var(--surface-subtle);
  font-size: 12.5px;
  color: var(--text-secondary);
}

.fault-msg {
  margin: 0 0 10px;
  padding: 8px 10px;
  border-radius: var(--radius-xs);
  background: var(--state-fault-bg);
  color: var(--state-fault-fg);
  font-size: 12px;
}

.svc-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 10px;
  border-top: 1px solid var(--divider-hairline);
}

.ghost-btn {
  padding: 5px 12px;
  border-radius: var(--radius-xs);
  border: 1px solid var(--card-border);
  background: var(--surface-subtle);
  color: var(--text-primary);
  font-size: 12.5px;
  cursor: pointer;
}

.ghost-btn.danger { color: var(--state-fault-fg); }

.radar-box { padding: 16px 18px; }
.section-title { margin: 0 0 12px; font-size: 14.5px; font-weight: 600; }
.proc-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 10px 0;
  border-top: 1px solid var(--divider-hairline);
}
.proc-name { font-size: 13px; font-weight: 500; }
.proc-rates { text-align: right; font-size: 12.5px; }
.muted-xs { font-size: 12px; color: var(--text-muted); }
</style>
