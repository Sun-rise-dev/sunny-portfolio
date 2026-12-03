/**
 * MetricBlock — 详情页量化验收指标块；支持等宽数字动画与静态对比字符串
 */
import { Counter } from './ui'
import type { Metric } from '../types'

interface MetricBlockProps {
  metrics: Metric[]
  /** 可选列数：详情侧边预览支持单列，正文默认自适应 2–4 列 */
  columns?: 1 | 4
}

export default function MetricBlock({ metrics, columns = 4 }: MetricBlockProps) {
  const gridClass =
    columns === 1 ? 'grid grid-cols-1 gap-3' : 'grid grid-cols-2 md:grid-cols-4 gap-3.5'

  return (
    <div className={gridClass}>
      {metrics.map((m) => (
        <div key={m.label} className="rounded-2xl border border-hairline bg-paper-card p-4 sm:p-5">
          <div className="stat-num text-2xl sm:text-3xl text-ink">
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
          <div className="text-ink font-medium text-xs mt-2">{m.label}</div>
          {m.note && <div className="text-ink-faint font-mono text-[11px] mt-0.5">{m.note}</div>}
        </div>
      ))}
    </div>
  )
}
