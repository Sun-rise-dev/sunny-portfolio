/**
 * 交付档案详情页 — 量化看板 · 定制 SVG 架构蓝图 · 边界切分 · 核心动作 · 风控评测 · 物证 · 复盘与上下篇切换
 */
import { useEffect, useRef } from 'react'
import type { CaseId, PortfolioItem } from '../types'
import { getAdjacentWorks } from '../works'
import { PageTransition, Tag } from './ui'
import SystemBlueprint from './SystemBlueprint'
import ArchitectureFlow from './ArchitectureFlow'
import EvidenceGallery from './EvidenceGallery'
import MetricBlock from './MetricBlock'

interface CaseDetailPageProps {
  data: PortfolioItem
  onBack: () => void
  onSelectCase: (id: CaseId) => void
}

const BOUNDARY_BADGE: Record<PortfolioItem['boundarySplit'][number]['layer'], string> = {
  原系统: 'chip-tech',
  本地隐私层: 'badge-amber',
  'AI 能力层': 'badge-cyan',
  确定性规则: 'badge-ok',
  人工与风控: 'badge-amber',
}

export default function CaseDetailPage({ data, onBack, onSelectCase }: CaseDetailPageProps) {
  const headingRef = useRef<HTMLHeadingElement>(null)
  const { prev, next } = getAdjacentWorks(data.id)
  const isRunning = data.status === '生产持续运行'

  // 路由进入或切换详情后将焦点移到主标题，保障键盘与读屏无障碍体验
  useEffect(() => {
    headingRef.current?.focus()
  }, [data.id])

  return (
    <PageTransition>
      <article className="relative min-h-screen pt-24 pb-20 px-5 sm:px-6 md:px-10">
        <div className="max-w-5xl mx-auto space-y-12">
          {/* 顶部面包屑与标题区 */}
          <header className="space-y-4">
            <a
              href="#works"
              onClick={(e) => {
                e.preventDefault()
                onBack()
              }}
              className="inline-flex items-center gap-1.5 text-signal text-sm font-mono hover:text-ink transition-colors min-h-[44px]"
            >
              ← 返回交付案例列表
            </a>

            <div className="flex flex-wrap items-center gap-2">
              <Tag tone={data.category === 'client' ? 'cyan' : 'amber'}>{data.categoryLabel}</Tag>
              <Tag tone={isRunning ? 'ok' : 'neutral'}>
                {isRunning && <span className="live-dot !w-1.5 !h-1.5" aria-hidden="true" />}
                {data.status}
              </Tag>
              <Tag>{data.industry}</Tag>
            </div>

            <h1
              ref={headingRef}
              tabIndex={-1}
              className="font-bold text-2xl sm:text-4xl md:text-5xl text-ink tracking-tight leading-tight outline-none"
            >
              {data.title}
            </h1>

            <p className="font-mono text-xs sm:text-sm text-ink-muted">
              {data.period} · {data.role}
            </p>

            <p className="text-ink-soft text-sm sm:text-base leading-relaxed max-w-4xl">
              {data.summary}
            </p>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {data.stack.map((tech) => (
                <span key={tech} className="chip-tech">
                  {tech}
                </span>
              ))}
            </div>
          </header>

          {/* 1. 量化验收结果前置展示 */}
          <section aria-labelledby="metrics-title">
            <h2 id="metrics-title" className="section-block-title">
              真实交付指标与验收结果
            </h2>
            <MetricBlock metrics={data.metrics} />
          </section>

          {/* 2. 原创定制 SVG 系统架构蓝图 + 分层节点说明 */}
          <section aria-labelledby="arch-title" className="space-y-5">
            <h2 id="arch-title" className="section-block-title">
              系统架构蓝图与数据流向
            </h2>
            <SystemBlueprint workId={data.id} />
            <ArchitectureFlow nodes={data.architecture} />
          </section>

          {/* 3. 业务判断、原系统约束与核心痛点 */}
          <section aria-labelledby="bg-title" className="space-y-4">
            <h2 id="bg-title" className="section-block-title">
              业务判断与现场约束
            </h2>
            <div className="rounded-md border-l-2 border-signal bg-surface p-5">
              <div className="font-mono text-[11px] text-signal mb-1.5">FDE JUDGMENT // 核心判断</div>
              <p className="text-sm sm:text-base text-ink leading-relaxed">
                {data.background.judgment}
              </p>
            </div>
            <div className="grid md:grid-cols-12 gap-4">
              <div className="md:col-span-4 bp-card p-5 space-y-3 text-sm">
                <div>
                  <div className="font-mono text-[11px] text-ink-muted">业务场景</div>
                  <div className="text-ink mt-1">{data.background.industry}</div>
                </div>
                <div className="pt-3 border-t border-line">
                  <div className="font-mono text-[11px] text-ink-muted">运行规模</div>
                  <div className="text-ink mt-1">{data.background.scale}</div>
                </div>
                <div className="pt-3 border-t border-line">
                  <div className="font-mono text-[11px] text-ink-muted mb-2">我的职责范围</div>
                  <div className="flex flex-wrap gap-1.5">
                    {data.responsibilities.map((r) => (
                      <span key={r} className="chip-tech !text-[11px]">
                        {r}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="md:col-span-8 bp-card p-5">
                <div className="font-mono text-[11px] text-ink-muted mb-3">FIELD PAIN POINTS // 现场痛点</div>
                <ul className="space-y-2.5 text-sm text-ink-soft leading-relaxed">
                  {data.background.painPoints.map((p) => (
                    <li key={p} className="flex items-start gap-2.5">
                      <span className="text-amberx font-mono mt-0.5" aria-hidden="true">!</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* 4. 系统边界切分表（AI / 规则 / 原系统 / 本地隐私 / 人工） */}
          <section aria-labelledby="boundary-title">
            <h2 id="boundary-title" className="section-block-title">
              系统边界切分（AI vs 规则 vs 原系统 vs 人工）
            </h2>
            <div className="bp-card divide-y divide-line overflow-hidden">
              {data.boundarySplit.map((row) => (
                <div
                  key={row.layer}
                  className="p-4 sm:px-5 flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-5"
                >
                  <div className="sm:w-32 shrink-0">
                    <span className={BOUNDARY_BADGE[row.layer]}>{row.layer}</span>
                  </div>
                  <p className="text-sm text-ink-soft leading-relaxed">{row.responsibility}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 5. 核心工程动作 */}
          <section aria-labelledby="actions-title">
            <h2 id="actions-title" className="section-block-title">
              端到端实施动作
            </h2>
            <div className="space-y-3">
              {data.actions.map((action) => (
                <div key={action.step} className="bp-card p-5 flex flex-col sm:flex-row gap-4">
                  <div className="shrink-0 w-9 h-9 rounded flex items-center justify-center font-mono font-bold text-canvas bg-signal">
                    0{action.step}
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <h3 className="text-ink font-semibold text-base">{action.title}</h3>
                      <div className="flex flex-wrap gap-1.5">
                        {action.tools.map((t) => (
                          <Tag key={t}>{t}</Tag>
                        ))}
                      </div>
                    </div>
                    <p className="text-ink-soft text-sm leading-relaxed">{action.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 6. 风控、隐私安全与上线评测 */}
          <section aria-labelledby="safeguards-title">
            <h2 id="safeguards-title" className="section-block-title">
              数据安全、风控与验收门禁
            </h2>
            <div className="rounded-md border border-amberx/35 bg-amberx/5 p-5 space-y-2.5">
              {data.safeguards.map((item) => (
                <div key={item} className="flex items-start gap-2.5 text-sm text-ink leading-relaxed">
                  <span className="font-mono text-amberx shrink-0 mt-0.5" aria-hidden="true">[✓]</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </section>

          {/* 7. 脱敏物证或保密可验证说明 */}
          <EvidenceGallery images={data.images} proofHint={data.proofHint} />

          {/* 8. 复盘、可复用资产与扩展路径 */}
          <section aria-labelledby="review-title" className="space-y-5">
            <h2 id="review-title" className="section-block-title">
              交付复盘与可复用资产
            </h2>
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div className="bp-card p-5">
                <h3 className="font-mono text-xs text-signal uppercase tracking-wider mb-3">
                  LESSONS // 工程沉淀
                </h3>
                <ul className="space-y-2 text-ink-soft leading-relaxed">
                  {data.review.lessons.map((l) => (
                    <li key={l} className="flex items-start gap-2">
                      <span className="text-signal mt-0.5" aria-hidden="true">›</span>
                      <span>{l}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bp-card p-5">
                <h3 className="font-mono text-xs text-ok uppercase tracking-wider mb-3">
                  REUSABLE ASSETS // 可复用交付件
                </h3>
                <div className="flex flex-wrap gap-2">
                  {data.review.reusable.map((r) => (
                    <span key={r} className="chip-tech">
                      {r}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="bp-card p-5 bg-surface-elevated/45">
              <h3 className="font-semibold text-ink mb-1">{data.review.scaleOutTitle}</h3>
              {data.review.scaleOutHint && (
                <p className="text-ink-muted text-xs mb-3">{data.review.scaleOutHint}</p>
              )}
              <ul className="space-y-1.5 text-ink-soft text-sm">
                {data.review.scaleOut.map((s) => (
                  <li key={s} className="flex items-start gap-2">
                    <span className="text-ok mt-0.5" aria-hidden="true">•</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* 底部上下篇快速切换 */}
          <nav
            aria-label="切换其他交付案例"
            className="pt-8 border-t border-line grid sm:grid-cols-2 gap-3"
          >
            {prev ? (
              <a
                href={`#/cases/${prev.id}`}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
                  e.preventDefault()
                  onSelectCase(prev.id)
                }}
                className="bp-card bp-card-hover p-4 block"
              >
                <div className="font-mono text-[11px] text-ink-muted">← 上一个交付案例</div>
                <div className="text-sm font-semibold text-ink mt-1">{prev.title}</div>
              </a>
            ) : (
              <div />
            )}

            {next && (
              <a
                href={`#/cases/${next.id}`}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
                  e.preventDefault()
                  onSelectCase(next.id)
                }}
                className="bp-card bp-card-hover p-4 block sm:text-right"
              >
                <div className="font-mono text-[11px] text-ink-muted">下一个交付案例 →</div>
                <div className="text-sm font-semibold text-ink mt-1">{next.title}</div>
              </a>
            )}
          </nav>
        </div>
      </article>
    </PageTransition>
  )
}
