/**
 * 主页 — 明暗双幕交替滚动叙事路径：暖石膏封面 → 曜石案例剧场 → 暖石膏方法论 → 能力边界 → 曜石联系封底
 */
import { useEffect, useRef, type RefObject } from 'react'
import type { CaseId, SectionId } from './types'
import { useReveal, useActiveSection, scrollToSection, SECTION_IDS } from './hooks'
import DotsNav from './components/DotsNav'
import HeroSection from './components/sections/HeroSection'
import WorksSection from './components/sections/WorksSection'
import MethodologySection from './components/sections/MethodologySection'
import AboutSection from './components/sections/AboutSection'
import ContactSection from './components/sections/ContactSection'

interface HomePageProps {
  /** 打开详情前由 App 记录滚动位置 */
  openCase: (id: CaseId) => void
  initialSection: SectionId | null
  consumeInitialSection: () => void
  restoreScrollRef: RefObject<number>
  onActiveSectionChange: (id: SectionId) => void
}

export default function HomePage({
  openCase,
  initialSection,
  consumeInitialSection,
  restoreScrollRef,
  onActiveSectionChange,
}: HomePageProps) {
  const rootRef = useReveal<HTMLDivElement>()
  const active = useActiveSection(SECTION_IDS)

  useEffect(() => {
    onActiveSectionChange(active)
  }, [active, onActiveSectionChange])

  const mountedRef = useRef(false)
  useEffect(() => {
    if (mountedRef.current) return
    mountedRef.current = true
    if (initialSection) {
      scrollToSection(initialSection)
      consumeInitialSection()
    } else if (restoreScrollRef.current > 0) {
      window.scrollTo({ top: restoreScrollRef.current, behavior: 'instant' })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- 仅首次挂载恢复锚点或滚动位置
  }, [])

  return (
    <div ref={rootRef}>
      <DotsNav active={active} />
      <HeroSection openCase={openCase} />
      <WorksSection openCase={openCase} />
      <MethodologySection openCase={openCase} />
      <AboutSection />
      <ContactSection />
    </div>
  )
}
