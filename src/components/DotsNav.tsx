/**
 * 右侧章节指示器 — 宽屏桌面端跟随当前章节高亮，点击平滑定位
 */
import { SECTION_IDS, SECTION_LABELS, scrollToSection } from '../hooks'
import type { SectionId } from '../types'

interface DotsNavProps {
  active: SectionId
}

export default function DotsNav({ active }: DotsNavProps) {
  return (
    <nav aria-label="章节导航" className="dots-nav">
      {SECTION_IDS.map((id, idx) => (
        <button
          key={id}
          type="button"
          className="dots-nav-item"
          data-active={active === id}
          aria-current={active === id ? 'true' : undefined}
          aria-label={`跳转到${SECTION_LABELS[id]}章节`}
          onClick={() => scrollToSection(id)}
        >
          <span className="dots-nav-dot" aria-hidden="true" />
          <span className="dots-nav-label" aria-hidden="true">
            0{idx} · {SECTION_LABELS[id]}
          </span>
        </button>
      ))}
    </nav>
  )
}
