/**
 * WorksSection — 曜石暗面沉浸式滚动叙事剧场（Scrollytelling Stage）
 * 桌面端采用左侧叙事剧本滚动 × 右侧 position: sticky 架构蓝图舞台实时联动；
 * 移动端将蓝图舞台内联嵌入对应叙事章节，零遮挡完整呈现
 */
import { works } from '../../works'
import type { CaseId } from '../../types'
import { useScrollStoryIndex } from '../../hooks'
import CaseBlueprintStage from '../CaseBlueprintStage'

interface WorksSectionProps {
  openCase: (id: CaseId) => void
}

/** 顶部快捷跳转章节短标签 */
const SHORT_TABS = ['医疗旁路', '茶饮库存', '私有 RAG', '预约 Fork', '19+ 门店']

export default function WorksSection({ openCase }: WorksSectionProps) {
  const { activeIndex, setItemRef, scrollToStory } = useScrollStoryIndex(works.length)
  const activeWork = works[activeIndex] ?? works[0]

  return (
    <section
      id="works"
      aria-labelledby="works-heading"
      className="relative bg-obsidian text-bone blueprint-grid border-y border-obsidian-line"
    >
      {/* 顶部过渡细光带，衔接暖石膏封面与曜石剧场 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/45 to-transparent"
      />

      <div className="section-shell">
        {/* 剧场章节头与五章索引条 */}
        <div className="reveal max-w-3xl">
          <div className="chapter-kicker">01 · FIELD SCROLLYTELLING ARCHIVE</div>
          <h2 id="works-heading" className="chapter-title text-bone mt-3">
            五项核心作品
          </h2>
          <p className="text-bone-soft text-sm sm:text-base mt-4 leading-relaxed">
            向下滚动依次展开五个真实交付现场：左侧还原现场冲突、架构取舍与线上验收，右侧固定舞台同步切换系统拓扑、实测数据与脱敏实拍。
          </p>
        </div>

        {/* 五章目录快捷导航条 */}
        <div
          role="tablist"
          aria-label="现场案例章节切换"
          className="mt-8 flex flex-wrap gap-2 pb-6 border-b border-obsidian-line"
        >
          {works.map((w, i) => {
            const isActive = i === activeIndex
            return (
              <button
                key={w.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => scrollToStory(i)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-mono transition-all duration-200 min-h-[38px] ${
                  isActive
                    ? 'bg-vermilion text-white shadow-[0_8px_24px_-8px_rgba(217,78,40,0.75)]'
                    : 'bg-obsidian-elevated text-bone-soft border border-obsidian-line hover:border-vermilion/60 hover:text-bone'
                }`}
              >
                <span className="opacity-80">{String(i + 1).padStart(2, '0')}</span>
                <span>{SHORT_TABS[i] ?? w.kindLabel}</span>
              </button>
            )
          })}
        </div>

        {/* 桌面端双栏滚动叙事：左栏叙事节奏滚动，右栏 BlueprintStage 悬停固定 */}
        <div className="mt-8 lg:grid lg:grid-cols-12 lg:gap-10 xl:gap-12 items-start">
          {/* 左栏：五个滚动叙事节拍 */}
          <div className="lg:col-span-5 divide-y divide-obsidian-line/60 lg:divide-y-0 space-y-6 lg:space-y-8">
            {works.map((work, i) => {
              const isActive = i === activeIndex
              const workCode = `WORK ${String(i + 1).padStart(2, '0')}`
              return (
                <article
                  key={work.id}
                  id={`story-${work.id}`}
                  data-story-index={i}
                  ref={setItemRef(i)}
                  onClick={() => {
                    if (i !== activeIndex) scrollToStory(i)
                  }}
                  className={`relative pt-8 first:pt-2 lg:min-h-[66vh] lg:flex lg:flex-col lg:justify-center transition-opacity duration-500 ${
                    isActive ? 'opacity-100' : 'lg:opacity-45 lg:hover:opacity-85 cursor-pointer lg:cursor-pointer'
                  }`}
                >
                  {/* 左侧叙事竖线脊柱：当前章节亮朱红 */}
                  <div
                    className={`border-l-2 pl-5 sm:pl-6 transition-colors duration-300 ${
                      isActive ? 'border-vermilion' : 'border-obsidian-line'
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <span className="font-mono text-xs font-semibold text-vermilion-glow">
                        {workCode}
                      </span>
                      <span className="chip-dark">{work.kindLabel}</span>
                      <span className="font-mono text-[11px] text-bone-faint">{work.period}</span>
                    </div>

                    <h3 className="font-serif font-bold text-2xl sm:text-[1.65rem] text-bone leading-snug tracking-tight">
                      {work.title}
                    </h3>

                    <p className="font-mono text-[11px] text-bone-faint mt-2">
                      {work.industry} · {work.role}
                    </p>

                    {/* 滚动叙事三拍：现场困境 → 架构取舍 → 线上验收 */}
                    <dl className="mt-5 space-y-3.5 text-sm leading-relaxed">
                      <div className="rounded-xl bg-obsidian-elevated/80 border border-obsidian-line/80 p-3.5">
                        <dt className="font-mono text-[10px] tracking-[0.2em] uppercase text-bone-faint mb-1">
                          01 / 现场困境
                        </dt>
                        <dd className="text-bone-soft">{work.story.conflict}</dd>
                      </div>

                      <div className="rounded-xl bg-obsidian-elevated/80 border border-vermilion/30 p-3.5">
                        <dt className="font-mono text-[10px] tracking-[0.2em] uppercase text-vermilion-glow mb-1">
                          02 / 架构取舍
                        </dt>
                        <dd className="text-bone">{work.story.decision}</dd>
                      </div>

                      <div className="rounded-xl bg-obsidian-elevated/80 border border-sage/45 p-3.5">
                        <dt className="font-mono text-[10px] tracking-[0.2em] uppercase text-sage-bright mb-1">
                          03 / 线上验收
                        </dt>
                        <dd className="text-bone">{work.story.outcome}</dd>
                      </div>
                    </dl>

                    {/* 核心交付物标签 */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {work.deliverables.map((item) => (
                        <span key={item} className="chip-dark">
                          {item}
                        </span>
                      ))}
                    </div>

                    {/* 移动端内联蓝图舞台（桌面端隐藏，由右侧 sticky 舞台统一承接） */}
                    <div className="lg:hidden mt-6">
                      <CaseBlueprintStage
                        work={work}
                        index={i}
                        total={works.length}
                        onOpen={openCase}
                        compact
                      />
                    </div>

                    {/* 完整六段交付档案深链（支持新标签打开与滚动位置保留） */}
                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                      <a
                        href={`#/cases/${work.id}`}
                        onClick={(e) => {
                          e.stopPropagation()
                          if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
                          e.preventDefault()
                          openCase(work.id)
                        }}
                        className="btn-dark-outline text-xs py-2.5 px-4"
                      >
                        <span className="font-mono text-vermilion-glow">{workCode}</span>
                        <span>阅读完整交付档案 →</span>
                      </a>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>

          {/* 右栏：桌面端悬浮固定的实时工程蓝图舞台 */}
          <div className="hidden lg:block lg:col-span-7 lg:sticky lg:top-24 pt-2">
            <CaseBlueprintStage
              work={activeWork}
              index={activeIndex}
              total={works.length}
              onOpen={openCase}
              onStep={scrollToStory}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
