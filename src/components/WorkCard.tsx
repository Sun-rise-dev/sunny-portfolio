/**
 * WorkCard — 交付案例卡片（支持旗舰双栏卡与标准工程卡两态）
 * 保留真实 href="#/cases/:id" 以支持复制深链与新标签打开，同页点击走 onOpen 保留滚动位置
 */
import type { CaseId, PortfolioItem } from '../types'
import { Tag } from './ui'

interface WorkCardProps {
  data: PortfolioItem
  index: number
  onOpen: (id: CaseId) => void
}

export default function WorkCard({ data, index, onOpen }: WorkCardProps) {
  const isFeatured = Boolean(data.featured)
  const isRunning = data.status === '生产持续运行'

  return (
    <a
      href={`#/cases/${data.id}`}
      onClick={(e) => {
        // 修饰键或中键点击交给浏览器默认新标签打开
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
        e.preventDefault()
        onOpen(data.id)
      }}
      className={`group bp-card bp-card-hover block overflow-hidden ${
        isFeatured ? 'lg:col-span-2' : ''
      }`}
    >
      <div className="p-5 sm:p-6 md:p-7 h-full flex flex-col justify-between gap-5">
        <div>
          {/* 顶栏元信息：编号 + 客户/内部徽标 + 运行态 + 周期 */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs text-signal">
                CASE {String(index + 1).padStart(2, '0')}
              </span>
              <Tag tone={data.category === 'client' ? 'cyan' : 'amber'}>
                {data.categoryLabel}
              </Tag>
              <Tag tone={isRunning ? 'ok' : 'neutral'}>
                {isRunning && <span className="live-dot !w-1.5 !h-1.5" aria-hidden="true" />}
                {data.status}
              </Tag>
            </div>
            <span className="font-mono text-xs text-ink-muted">{data.period}</span>
          </div>

          {/* 标题与角色 */}
          <h3 className="font-bold text-lg sm:text-xl md:text-2xl text-ink group-hover:text-signal transition-colors leading-snug">
            {data.title}
          </h3>
          <p className="font-mono text-xs text-ink-muted mt-1">
            {data.industry} · {data.role}
          </p>

          {/* 摘要 */}
          <p className="text-ink-soft text-sm leading-relaxed mt-3.5">{data.summary}</p>

          {/* 关键量化结果条（旗舰卡展示 4 项，标准卡展示前 3 项） */}
          <div
            className={`mt-5 grid gap-2.5 ${
              isFeatured ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-2 sm:grid-cols-3'
            }`}
          >
            {data.metrics.slice(0, isFeatured ? 4 : 3).map((m) => {
              const colorClass =
                m.tone === 'emerald'
                  ? 'text-ok'
                  : m.tone === 'amber'
                    ? 'text-amberx'
                    : 'text-signal'
              return (
                <div
                  key={m.label}
                  className="rounded bg-surface-muted border border-line px-3 py-2.5"
                >
                  <div className={`metric-num text-base sm:text-lg ${colorClass}`}>
                    {m.prefix ?? ''}
                    {m.value}
                    {m.suffix ?? ''}
                  </div>
                  <div className="text-[11px] text-ink-muted mt-0.5 truncate">{m.label}</div>
                </div>
              )
            })}
          </div>
        </div>

        {/* 底部技术栈标签 + 阅读详情引导 */}
        <div className="pt-4 border-t border-line flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {data.stack.slice(0, isFeatured ? 6 : 4).map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 rounded bg-surface-elevated border border-line text-[11px] font-mono text-ink-soft"
              >
                {tech}
              </span>
            ))}
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-mono text-signal group-hover:translate-x-0.5 transition-transform">
            查看架构与交付档案 →
          </span>
        </div>
      </div>
    </a>
  )
}
