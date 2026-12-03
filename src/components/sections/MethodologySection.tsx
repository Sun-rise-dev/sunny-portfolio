/**
 * MethodologySection — 浅色暖石膏粘性双栏交付方法论
 * 桌面端左栏固定展示核心交付宣言与 01–06 实时高亮目录，
 * 右栏六张工程原则卡片逐一滚动展开并关联真实线上案例档案
 */
import { methodology } from '../../content'
import { getWork } from '../../works'
import type { CaseId } from '../../types'
import { useScrollStoryIndex } from '../../hooks'

interface MethodologySectionProps {
  openCase: (id: CaseId) => void
}

export default function MethodologySection({ openCase }: MethodologySectionProps) {
  const { activeIndex, setItemRef, scrollToStory } = useScrollStoryIndex(methodology.length)

  return (
    <section
      id="methodology"
      aria-labelledby="methodology-heading"
      className="relative bg-paper paper-grain"
    >
      <div className="section-shell">
        <div className="lg:grid lg:grid-cols-12 lg:gap-12 items-start">
          {/* 左栏：桌面端悬浮固定的核心工程宣言与步骤目录 */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="reveal">
              <div className="chapter-kicker">02 · DELIVERY METHODOLOGY</div>
              <h2 id="methodology-heading" className="chapter-title text-ink mt-3">
                交付方法论
              </h2>
              <p className="mt-4 font-serif font-bold text-lg sm:text-xl text-ink leading-snug">
                区分「服务存活」与「业务链路可用」
              </p>
              <p className="mt-3 text-sm text-ink-soft leading-relaxed">
                在没有自有标准品的甲方现场，把 AI 做出 Demo 很容易，难的是让非技术一线愿意每天用、出了异常能自动报警、换下一个实体还能复用。下面六条纪律全部来自真实踩坑与线上验收。
              </p>
            </div>

            {/* 桌面端 01–06 滚动同步导航标尺 */}
            <ol className="hidden lg:block mt-8 space-y-1.5 border-l border-hairline pl-4">
              {methodology.map((step, i) => {
                const isActive = i === activeIndex
                return (
                  <li key={step.step}>
                    <button
                      type="button"
                      onClick={() => scrollToStory(i)}
                      className={`w-full text-left flex items-center gap-3 py-2 px-3 rounded-xl text-xs transition-all duration-200 ${
                        isActive
                          ? 'bg-obsidian text-bone font-semibold shadow-sm'
                          : 'text-ink-faint hover:text-ink hover:bg-paper-deep/60'
                      }`}
                    >
                      <span
                        className={`font-mono text-[11px] tabular-nums ${
                          isActive ? 'text-vermilion-glow' : 'text-vermilion/80'
                        }`}
                      >
                        0{step.step}
                      </span>
                      <span className="truncate">{step.title}</span>
                    </button>
                  </li>
                )
              })}
            </ol>
          </div>

          {/* 右栏：六张可交互交付原则图板 */}
          <div className="lg:col-span-7 mt-10 lg:mt-0 space-y-5">
            {methodology.map((step, i) => {
              const isActive = i === activeIndex
              const related = step.relatedCase ? getWork(step.relatedCase) : undefined
              return (
                <article
                  key={step.step}
                  data-story-index={i}
                  ref={setItemRef(i)}
                  className={`rounded-2xl bg-paper-card border transition-all duration-300 p-6 sm:p-7 ${
                    isActive
                      ? 'border-vermilion/55 shadow-[0_18px_42px_-24px_rgba(22,20,17,0.22)]'
                      : 'border-hairline hover:border-ink/25'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-vermilion">
                        STEP 0{step.step}
                      </div>
                      <h3 className="font-serif font-bold text-xl sm:text-2xl text-ink mt-1 tracking-tight">
                        {step.title}
                      </h3>
                    </div>
                    <span
                      aria-hidden="true"
                      className={`font-serif font-black text-3xl sm:text-4xl leading-none tabular-nums transition-colors ${
                        isActive ? 'text-vermilion' : 'text-ink/15'
                      }`}
                    >
                      0{step.step}
                    </span>
                  </div>

                  {/* 工程原则高亮条 */}
                  <div className="mt-4 rounded-xl bg-paper-deep/70 border-l-2 border-vermilion px-4 py-2.5 text-xs sm:text-sm font-semibold text-ink">
                    {step.principle}
                  </div>

                  <p className="mt-4 text-sm text-ink-soft leading-relaxed">{step.definition}</p>

                  <ul className="mt-4 space-y-2 text-xs sm:text-sm text-ink-soft">
                    {step.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-vermilion mt-2 shrink-0" aria-hidden="true" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>

                  {/* 直达对应真实线上案例 */}
                  {related && (
                    <div className="mt-5 pt-4 border-t border-hairline flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] text-ink-faint">对应线上验证案例</span>
                      <a
                        href={`#/cases/${related.id}`}
                        onClick={(e) => {
                          if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
                          e.preventDefault()
                          openCase(related.id)
                        }}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-vermilion hover:text-vermilion-deep link-underline"
                      >
                        <span>{related.title}</span>
                        <span aria-hidden="true">→</span>
                      </a>
                    </div>
                  )}
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
