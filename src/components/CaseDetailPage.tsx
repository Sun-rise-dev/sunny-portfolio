/**
 * 作品详情页 — 曜石顶部档案刊头 + 暖石膏六段式完整交付卷宗（背景 · 职责 · 架构 · 动作 · 物证 · 复盘）
 */
import { useEffect, useRef } from 'react'
import type { CaseId, PortfolioItem } from '../types'
import { works } from '../works'
import { PageTransition, Tag } from './ui'
import CaseBlueprintStage from './CaseBlueprintStage'
import ArchitectureFlow from './ArchitectureFlow'
import EvidenceGallery from './EvidenceGallery'
import MetricBlock from './MetricBlock'

interface CaseDetailPageProps {
  data: PortfolioItem
  onBack: () => void
  onSelectCase?: (id: CaseId) => void
}

export default function CaseDetailPage({ data, onBack, onSelectCase }: CaseDetailPageProps) {
  const headingRef = useRef<HTMLHeadingElement>(null)
  const currentIdx = works.findIndex((w) => w.id === data.id)
  const prevWork = currentIdx > 0 ? works[currentIdx - 1] : null
  const nextWork = currentIdx >= 0 && currentIdx < works.length - 1 ? works[currentIdx + 1] : null

  // 路由进入详情后将焦点移至主标题，方便键盘与读屏继续浏览
  useEffect(() => {
    headingRef.current?.focus()
  }, [data.id])

  return (
    <PageTransition>
      <article className="min-h-screen bg-paper paper-grain">
        {/* 顶部曜石工程卷宗刊头 */}
        <header className="bg-obsidian text-bone blueprint-grid border-b border-obsidian-line pt-28 pb-14 px-5 sm:px-8">
          <div className="max-w-5xl mx-auto">
            <a
              href="#works"
              onClick={(e) => {
                e.preventDefault()
                onBack()
              }}
              className="inline-flex items-center gap-1.5 text-vermilion-glow hover:text-white text-sm font-medium min-h-[44px] transition-colors"
            >
              <span aria-hidden="true">←</span>
              <span>返回作品列表</span>
            </a>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs text-vermilion-glow font-semibold">
                {data.story.chapterLabel}
              </span>
              <span className="chip-dark">{data.kindLabel}</span>
              <span className="chip-dark">{data.industry}</span>
            </div>

            <h1
              ref={headingRef}
              tabIndex={-1}
              className="mt-4 font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-black text-bone tracking-tight leading-[1.2] text-balance outline-none"
            >
              {data.title}
            </h1>

            <p className="text-bone-faint text-xs sm:text-sm font-mono mt-3">
              {data.period} · {data.role}
            </p>

            <p className="text-bone-soft text-sm sm:text-base mt-5 leading-relaxed max-w-3xl">
              {data.summary}
            </p>

            {/* 开源定制项目显式署名上游来源，透明区分个人定制与原作能力 */}
            {data.attribution && (
              <aside className="mt-6 rounded-xl bg-obsidian-elevated border border-obsidian-line border-l-2 border-l-vermilion px-4 py-3.5 text-sm text-bone-soft max-w-3xl">
                <p>{data.attribution.note}</p>
                <a
                  href={data.attribution.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex mt-2 min-h-[40px] items-center text-vermilion-glow hover:text-white font-medium link-underline"
                >
                  上游开源项目：{data.attribution.name} ↗
                </a>
              </aside>
            )}

            {/* 顶部内嵌交互式架构蓝图与核心指标舞台 */}
            <div className="mt-8">
              <CaseBlueprintStage
                work={data}
                index={Math.max(0, currentIdx)}
                total={works.length}
                onOpen={(id) => onSelectCase?.(id)}
                compact
                hideDetailLink
              />
            </div>
          </div>
        </header>

        {/* 正文暖石膏六段式交付卷宗 */}
        <div className="max-w-4xl mx-auto px-5 sm:px-8 py-14 sm:py-18 space-y-14">
          <section aria-labelledby="bg-title">
            <h2 id="bg-title" className="section-block-title">
              项目背景
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="md:col-span-2 rounded-2xl bg-paper-card border border-hairline p-6 space-y-3 text-ink-soft text-sm leading-relaxed">
                <p>
                  <span className="text-vermilion font-semibold">行业：</span>
                  {data.background.industry}
                </p>
                <p>
                  <span className="text-vermilion font-semibold">规模：</span>
                  {data.background.scale}
                </p>
                <ul className="space-y-2 pt-2 border-t border-hairline/80">
                  {data.background.painPoints.map((p) => (
                    <li key={p} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-vermilion mt-2 shrink-0" aria-hidden="true" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-hairline bg-paper-deep/60 p-5 flex flex-col justify-between">
                <div className="text-ink-faint text-[11px] uppercase tracking-[0.2em] mb-3 font-mono">
                  KEY METRICS · 指标预览
                </div>
                <MetricBlock metrics={data.metrics.slice(0, 2)} columns={1} />
              </div>
            </div>
          </section>

          <section aria-labelledby="role-title">
            <h2 id="role-title" className="section-block-title">
              我的职责
            </h2>
            <div className="flex flex-wrap gap-2">
              {data.responsibilities.map((r) => (
                <span key={r} className="chip-paper">
                  {r}
                </span>
              ))}
            </div>
          </section>

          <section aria-labelledby="arch-title">
            <h2 id="arch-title" className="section-block-title">
              解决方案架构
            </h2>
            <ArchitectureFlow nodes={data.architecture} />
          </section>

          <section aria-labelledby="actions-title">
            <h2 id="actions-title" className="section-block-title">
              核心动作
            </h2>
            <div className="space-y-3.5">
              {data.actions.map((action) => (
                <div
                  key={action.step}
                  className="rounded-2xl border border-hairline bg-paper-card p-5 sm:p-6 flex gap-4 sm:gap-5"
                >
                  <div className="shrink-0 w-10 h-10 rounded-xl flex items-center justify-center font-mono font-bold text-sm text-white bg-obsidian">
                    0{action.step}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-ink font-serif font-bold text-base sm:text-lg mb-2">
                      {action.title}
                    </h3>
                    <div className="flex flex-wrap gap-1.5 mb-2.5">
                      {action.tools.map((t) => (
                        <Tag key={t}>{t}</Tag>
                      ))}
                    </div>
                    <p className="text-ink-soft text-sm leading-relaxed">{action.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {data.deliveryFlow && (
            <section aria-labelledby="flow-title">
              <h2 id="flow-title" className="section-block-title">
                交付流程
              </h2>
              <figure className="rounded-2xl border border-hairline bg-paper-card p-4 overflow-hidden">
                <img
                  src={data.deliveryFlow.src}
                  alt={data.deliveryFlow.caption}
                  width={data.deliveryFlow.width ?? 1200}
                  height={data.deliveryFlow.height ?? 400}
                  className="w-full h-auto rounded-lg"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption className="px-1 pt-3 text-ink-faint text-xs font-mono">
                  {data.deliveryFlow.caption}
                </figcaption>
              </figure>
            </section>
          )}

          <EvidenceGallery images={data.images} proofHint={data.proofHint} />

          <section aria-labelledby="metrics-title">
            <h2 id="metrics-title" className="section-block-title">
              量化结果
            </h2>
            <MetricBlock metrics={data.metrics} />
          </section>

          <section aria-labelledby="review-title">
            <h2 id="review-title" className="section-block-title">
              复盘与边界
            </h2>
            <div className="grid md:grid-cols-2 gap-5 text-sm">
              <div className="rounded-2xl bg-paper-card border border-hairline p-6">
                <h3 className="font-mono text-[11px] text-vermilion uppercase tracking-[0.2em] mb-3">
                  LESSONS · 现场收获
                </h3>
                <ul className="space-y-2 text-ink-soft leading-relaxed">
                  {data.review.lessons.map((l) => (
                    <li key={l} className="flex items-start gap-2">
                      <span className="text-vermilion mt-0.5" aria-hidden="true">▸</span>
                      <span>{l}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-paper-card border border-hairline p-6">
                <h3 className="font-mono text-[11px] text-sage uppercase tracking-[0.2em] mb-3">
                  REUSABLE · 沉淀资产
                </h3>
                <ul className="space-y-2 text-ink-soft leading-relaxed">
                  {data.review.reusable.map((r) => (
                    <li key={r} className="flex items-start gap-2">
                      <span className="text-sage mt-0.5" aria-hidden="true">▸</span>
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-5 rounded-2xl border border-hairline bg-paper-deep/55 p-6">
              <h3 className="font-serif font-bold text-ink text-lg mb-1">
                {data.review.scaleOutTitle ?? '扩展说明'}
              </h3>
              {data.review.scaleOutHint && (
                <p className="text-ink-faint text-xs mb-3">{data.review.scaleOutHint}</p>
              )}
              <ul className="space-y-2 text-ink-soft text-sm leading-relaxed">
                {data.review.scaleOut.map((s) => (
                  <li key={s} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-vermilion mt-2 shrink-0" aria-hidden="true" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* 底部上下案例翻页栏 */}
          <nav
            aria-label="切换其他案例档案"
            className="pt-8 border-t border-hairline grid sm:grid-cols-2 gap-4"
          >
            {prevWork ? (
              <a
                href={`#/cases/${prevWork.id}`}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
                  e.preventDefault()
                  onSelectCase?.(prevWork.id)
                }}
                className="group rounded-2xl border border-hairline bg-paper-card hover:border-vermilion p-5 transition-colors"
              >
                <div className="font-mono text-[11px] text-ink-faint">← 上一项案例</div>
                <div className="mt-1 font-serif font-bold text-sm text-ink group-hover:text-vermilion transition-colors">
                  {prevWork.title}
                </div>
              </a>
            ) : (
              <div />
            )}

            {nextWork && (
              <a
                href={`#/cases/${nextWork.id}`}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
                  e.preventDefault()
                  onSelectCase?.(nextWork.id)
                }}
                className="group rounded-2xl border border-hairline bg-paper-card hover:border-vermilion p-5 text-right transition-colors"
              >
                <div className="font-mono text-[11px] text-ink-faint">下一项案例 →</div>
                <div className="mt-1 font-serif font-bold text-sm text-ink group-hover:text-vermilion transition-colors">
                  {nextWork.title}
                </div>
              </a>
            )}
          </nav>
        </div>
      </article>
    </PageTransition>
  )
}
