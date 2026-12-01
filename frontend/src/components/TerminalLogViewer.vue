<script setup lang="ts">
import { ref } from 'vue'

defineProps<{
  serviceName: string
  pidLabel: string
  lines: Array<{ time: string; level: 'INFO' | 'WARN' | 'ERROR'; text: string }>
}>()

const followTail = ref(true)
</script>

<template>
  <section class="terminal-card" aria-label="实时日志终端">
    <header class="terminal-bar">
      <div class="macos-dots" aria-hidden="true">
        <span class="dot-close" />
        <span class="dot-min" />
        <span class="dot-max" />
      </div>
      <div class="terminal-title mono">
        {{ serviceName }} · stdout/stderr (Ring Buffer · {{ pidLabel }})
      </div>
      <button type="button" class="tail-btn" @click="followTail = !followTail">
        {{ followTail ? '自动追随: 开启' : '自动追随: 暂停' }}
      </button>
    </header>
    <div class="terminal-body mono">
      <div v-for="(line, idx) in lines" :key="idx" class="log-row">
        <span class="log-time">{{ line.time }}</span>
        <span :class="['log-lvl', line.level.toLowerCase()]">{{ line.level }}</span>
        <span class="log-msg">{{ line.text }}</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.terminal-card {
  border-radius: var(--radius-card);
  overflow: hidden;
  background: var(--term-bg);
  border: 1px solid var(--term-border);
  box-shadow: 0 14px 32px -8px rgba(0, 0, 0, 0.36);
}

.terminal-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 14px;
  background: var(--term-bar);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.terminal-title {
  flex: 1;
  font-size: 12px;
  color: var(--term-muted);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.tail-btn {
  padding: 3px 10px;
  border-radius: var(--radius-xs);
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.06);
  color: var(--term-text);
  font-size: 11.5px;
  cursor: pointer;
}

.terminal-body {
  padding: 12px 14px;
  max-height: 240px;
  overflow-y: auto;
  font-size: 12.5px;
  line-height: 1.65;
  color: var(--term-text);
}

.log-row {
  display: flex;
  gap: 10px;
}

.log-time {
  color: #64748b;
  flex-shrink: 0;
}

.log-lvl {
  width: 44px;
  flex-shrink: 0;
  font-weight: 600;
}

.log-lvl.info { color: #38bdf8; }
.log-lvl.warn { color: #fbbf24; }
.log-lvl.error { color: #fb7185; }
</style>
