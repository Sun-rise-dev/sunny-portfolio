/**
 * 01 交付案例区 — 展示新简历 5 项生产交付，支持全部 / 客户项目 / 内部项目实时筛选
 */
import { useState } from 'react'
import { works } from '../../works'
import type { CaseId, WorkCategory } from '../../types'
import WorkCard from '../WorkCard'

interface WorksSectionProps {
  openCase: (id: CaseId) => void
}

type FilterMode = 'all' | WorkCategory

export default function WorksSection({ openCase }: WorksSectionProps) {
  const [filter, setFilter] = useState<FilterMode>('all')

  const clientCount = works.filter((w) => w.category === 'client').length
  const internalCount = works.filter((w) => w.category === 'internal').length

  // 按当前筛选条件过滤项目列表，保留原始索引号用于卡片标识
  const filtered = works
    .map((work, index) => ({ work, index }))
    .filter(({ work }) => filter === 'all' || work.category === filter)

  const filterButtons: { key: FilterMode; label: string; count: number }[] = [
    { key: 'all', label: '全部交付', count: works.length },
    { key: 'client', label: '客户项目', count: clientCount },
    { key: 'internal', label: '内部项目', count: internalCount },
  ]

  return (
    <section id="works" aria-labelledby="works-title" className="bp-divider bg-surface-muted/45">
      <div className="section-shell">
        <header className="section-head flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <div className="section-index">01 // PRODUCTION DELIVERIES</div>
            <h2 id="works-title" className="section-title">五项生产交付案例</h2>
            <p className="section-sub">
              3 项外部大客户实体定制交付 + 2 项公司内部自营私有化项目。所有数据严格对齐简历真实生产指标，点开查看系统架构蓝图、边界切分与风控细节。
            </p>
          </div>

          {/* 类别筛选切换组 */}
          <div
            role="group"
            aria-label="按项目类型筛选"
            className="inline-flex flex-wrap gap-1.5 p-1 rounded-md bg-surface border border-line self-start md:self-auto"
          >
            {filterButtons.map((btn) => {
              const active = filter === btn.key
              return (
                <button
                  key={btn.key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(btn.key)}
                  className={`px-3.5 py-2 min-h-[40px] rounded text-xs font-mono transition-colors ${
                    active
                      ? 'bg-signal text-canvas font-semibold'
                      : 'text-ink-soft hover:text-ink hover:bg-surface-elevated'
                  }`}
                >
                  {btn.label} ({btn.count})
                </button>
              )
            })}
          </div>
        </header>

        <div className="grid lg:grid-cols-2 gap-4">
          {filtered.map(({ work, index }) => (
            <WorkCard key={work.id} data={work} index={index} onOpen={openCase} />
          ))}
        </div>
      </div>
    </section>
  )
}
