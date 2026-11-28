/**
 * 主页装配 — FDE 招聘判断路径：控制台 → 交付案例 → 核心能力 → 开源工具 → 履历背景 → 联系
 */
import { useEffect, useRef, type RefObject } from 'react'
import type { CaseId, SectionId } from './types'
import { useReveal, useActiveSection, scrollToSection, SECTION_IDS } from './hooks'
import DotsNav from './components/DotsNav'
import HeroSection from './components/sections/HeroSection'
import WorksSection from './components/sections/WorksSection'
import CapabilitiesSection from './components/sections/CapabilitiesSection'
import OpenSourceSection from './components/sections/OpenSourceSection'
import ExperienceSection from './components/sections/ExperienceSection'
import ContactSection from './components/sections/ContactSection'

interface HomePageProps {
  /** 打开详情前由 App 记录当前滚动位置 */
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

  // 首次挂载时优先滚动到目标章节（如从旧链接/详情返回），否则恢复离开主页前的滚动位置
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
    // eslint-disable-next-line react-hooks/exhaustive-deps -- 仅首次挂载执行定位恢复
  }, [])

  return (
    <div ref={rootRef}>
      <DotsNav active={active} />
      <HeroSection openCase={openCase} />
      <WorksSection openCase={openCase} />
      <CapabilitiesSection openCase={openCase} />
      <OpenSourceSection />
      <ExperienceSection />
      <ContactSection />
    </div>
  )
}
