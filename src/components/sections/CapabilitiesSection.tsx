/**
 * 02 核心能力与方法区 — FDE 四层边界决策模型 + 五大核心能力矩阵 + 技术栈分层图谱
 */
import { capabilityPillars, decisionMatrix, techStackLayers } from '../../content'
import { getWork } from '../../works'
import type { CaseId } from '../../types'

interface CapabilitiesSectionProps {
  openCase: (id: CaseId) => void
}

export default function CapabilitiesSection({ openCase }: CapabilitiesSectionProps) {
  return (
    <section id="capabilities" aria-labelledby="capabilities-title" className="bp-divider">
      <div className="section-shell space-y-14">
        <header className="section-head !mb-0">
          <div className="section-index">02 // FDE CAPABILITIES & ARCHITECTURE</div>
          <h2 id="capabilities-title" className="section-title">核心能力与边界决策模型</h2>
          <p className="section-sub">
            面向无自有产品的定制交付，核心竞争力不在堆模型参数，而在把每个环节精准放到最稳的层——明确什么交给 AI、什么交给确定性规则、什么留给原系统与人工。
          </p>
        </header>

        {/* 子区 A：四层边界决策模型 */}
        <div>
          <div className="font-mono text-xs text-ink-muted uppercase tracking-[0.2em] mb-4">
            DECISION MATRIX // AI × 确定性规则 × 原系统 × 人工风控
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {decisionMatrix.map((item) => {
              const accentClass =
                item.tone === 'cyan'
                  ? 'border-signal/40 text-signal'
                  : item.tone === 'emerald'
                    ? 'border-ok/40 text-ok'
                    : item.tone === 'amber'
                      ? 'border-amberx/40 text-amberx'
                      : 'border-line-strong text-ink-soft'

              return (
                <div
                  key={item.code}
                  className={`rounded-md bg-surface border p-5 flex flex-col justify-between ${accentClass.split(' ')[0]}`}
                >
                  <div>
                    <div className={`font-mono text-[11px] ${accentClass.split(' ')[1]}`}>
                      {item.code}
                    </div>
                    <h3 className="text-ink font-bold text-base mt-1.5">{item.layer}</h3>
                    <p className="text-ink-soft text-xs mt-1.5 leading-relaxed">{item.principle}</p>
                  </div>
                  <ul className="mt-4 pt-3 border-t border-line space-y-1.5 text-xs text-ink-muted">
                    {item.examples.map((ex) => (
                      <li key={ex} className="flex items-start gap-2">
                        <span className="text-signal mt-0.5" aria-hidden="true">›</span>
                        <span>{ex}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>

        {/* 子区 B：五大核心能力卡片 */}
        <div>
          <div className="font-mono text-xs text-ink-muted uppercase tracking-[0.2em] mb-4">
            FIVE CORE PILLARS // 核心能力矩阵
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {capabilityPillars.map((pillar) => {
              const related = getWork(pillar.relatedWork)
              return (
                <div key={pillar.index} className="bp-card p-5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="font-mono text-xs text-signal">{pillar.index}</span>
                      <span className="font-mono text-[10px] text-ink-muted">{pillar.enTitle}</span>
                    </div>
                    <h3 className="text-ink font-bold text-lg">{pillar.title}</h3>
                    <p className="text-ink-soft text-sm leading-relaxed mt-2">{pillar.summary}</p>
                    <ul className="mt-3.5 space-y-1.5 text-xs text-ink-muted leading-relaxed">
                      {pillar.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2">
                          <span className="text-ok mt-0.5" aria-hidden="true">•</span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {related && (
                    <div className="mt-4 pt-3 border-t border-line">
                      <a
                        href={`#/cases/${related.id}`}
                        onClick={(e) => {
                          if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
                          e.preventDefault()
                          openCase(related.id)
                        }}
                        className="inline-flex items-center gap-1 text-xs font-mono text-signal link-underline"
                      >
                        代表案例：{related.shortTitle} →
                      </a>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* 子区 C：技术栈分层图谱 */}
        <div className="bp-card p-5 sm:p-6 bg-surface-muted/70">
          <div className="font-mono text-xs text-ink-muted uppercase tracking-[0.2em] mb-5">
            TECHNICAL STACK TOPOLOGY // 技术集成栈分层
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {techStackLayers.map((layer) => (
              <div key={layer.category} className="space-y-3">
                <div>
                  <div className="font-mono text-[10px] text-signal">{layer.enLabel}</div>
                  <h3 className="text-sm font-semibold text-ink mt-0.5">{layer.category}</h3>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {layer.items.map((item) => (
                    <span key={item} className="chip-tech">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
