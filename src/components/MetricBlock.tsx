/**
 * MetricBlock — 工程量化指标栅格，按语义色（验收绿/信号青/风控琥珀）突出真实生产结果
 */
import { Counter } from './ui'
import type { Metric } from '../types'

export default function MetricBlock({ metrics }: { metrics: Metric[] }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {metrics.map((m) => {
        const valueColor =
          m.tone === 'emerald'
            ? 'text-ok'
            : m.tone === 'amber'
              ? 'text-amberx'
              : 'text-signal'

        return (
          <div key={m.label} className="bp-card p-4 bg-surface-elevated/60">
            <div className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
              {m.label}
            </div>
            <div className={`metric-num text-xl sm:text-2xl mt-2 ${valueColor}`}>
              {typeof m.value === 'number' ? (
                <Counter target={m.value} prefix={m.prefix} suffix={m.suffix} />
              ) : (
                <span>
                  {m.prefix}
                  {m.value}
                  {m.suffix}
                </span>
              )}
            </div>
            {m.note && (
              <div className="text-ink-soft text-xs mt-1.5 leading-snug">{m.note}</div>
            )}
          </div>
        )
      })}
    </div>
  )
}
