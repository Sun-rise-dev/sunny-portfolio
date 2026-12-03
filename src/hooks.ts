/**
 * 自定义 Hooks — Hash 路由（含全部历史旧链接兼容）、滚动进度、顶部悬停态、章节追踪与视口 reveal
 */
import { useState, useEffect, useRef, useCallback, type CSSProperties } from 'react'
import type { PageId, CaseId, SectionId } from './types'
import { WORK_IDS } from './works'
import { getLenis } from './smooth-scroll'

/** .reveal 元素的交错入场延迟（写入 --reveal-delay CSS 变量） */
export const revealDelay = (seconds: number): CSSProperties =>
  ({ '--reveal-delay': `${seconds}s` }) as CSSProperties

/** 主页章节顺序 — 封面 → 滚动叙事案例 → 交付方法 → 实操边界 → 联系 */
export const SECTION_IDS: readonly SectionId[] = [
  'hero',
  'works',
  'methodology',
  'about',
  'contact',
]

/** 章节 ID → 导航展示标签 */
export const SECTION_LABELS: Record<SectionId, string> = {
  hero: '封面',
  works: '现场案例',
  methodology: '交付方法',
  about: '实操边界',
  contact: '联系',
}

/** 顶部悬停导航栏展示的章节锚点（封面由左侧品牌徽标承接） */
export const NAV_SECTIONS: readonly SectionId[] = SECTION_IDS.filter((id) => id !== 'hero')

/** 页面滚动进度 0–100 与顶部悬停收拢状态；通过 rAF 节流避免高频重渲染 */
export function useScrollMetrics(compactThreshold = 48) {
  const [metrics, setMetrics] = useState({ progress: 0, scrolled: false })

  useEffect(() => {
    let rafId: number | null = null
    const compute = () => {
      rafId = null
      const y = window.scrollY
      const max = document.documentElement.scrollHeight - window.innerHeight
      const progress = max > 0 ? Math.min(100, Math.max(0, (y / max) * 100)) : 0
      const scrolled = y >= compactThreshold
      setMetrics((prev) =>
        Math.abs(prev.progress - progress) < 0.2 && prev.scrolled === scrolled
          ? prev
          : { progress, scrolled }
      )
    }
    const onScroll = () => {
      if (rafId != null) return
      rafId = requestAnimationFrame(compute)
    }
    compute()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (rafId != null) cancelAnimationFrame(rafId)
    }
  }, [compactThreshold])

  return metrics
}

/** 兼容旧调用的纯滚动进度 Hook */
export function useScrollProgress() {
  return useScrollMetrics().progress
}

/**
 * 视口进入观察器：为容器下所有 .reveal 节点逐一注入 .is-visible
 * 遵循 prefers-reduced-motion，减少动效时直接立即可见
 */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  useEffect(() => {
    const root = ref.current
    if (!root) return
    const targets = root.querySelectorAll('.reveal')
    if (targets.length === 0) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      targets.forEach((t) => t.classList.add('is-visible'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -28px 0px' }
    )
    targets.forEach((t) => io.observe(t))
    return () => io.disconnect()
  }, [])
  return ref
}

/** 当前激活章节追踪：视口中带内可见的文档最靠上章节视为激活 */
export function useActiveSection(ids: readonly SectionId[]): SectionId {
  const [active, setActive] = useState<SectionId>(ids[0] ?? 'hero')
  useEffect(() => {
    const visible = new Set<string>()
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visible.add(entry.target.id)
          else visible.delete(entry.target.id)
        })
        const next = ids.find((id) => visible.has(id))
        if (next) setActive((prev) => (prev === next ? prev : next))
      },
      { rootMargin: '-36% 0px -54% 0px', threshold: 0 }
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [ids])
  return active
}

/**
 * 滚动叙事章节索引追踪：观察一组带有 data-story-index 的叙事节拍元素
 * 同时结合 IntersectionObserver 与 rAF 滚动位置采样，保证慢滑、快拖与 Lenis 惯性滚动下右侧舞台都能精准同步
 */
export function useScrollStoryIndex(count: number) {
  const [activeIndex, setActiveIndex] = useState(0)
  const itemRefs = useRef<Array<HTMLElement | null>>([])

  const setItemRef = useCallback(
    (index: number) => (el: HTMLElement | null) => {
      itemRefs.current[index] = el
    },
    []
  )

  useEffect(() => {
    const elements = itemRefs.current.slice(0, count).filter((el): el is HTMLElement => el !== null)
    if (elements.length === 0) return

    // 基于元素中点与视口黄金阅读线（42% 高度）距离计算当前激活章节
    const syncByViewport = () => {
      const anchorY = window.innerHeight * 0.42
      let bestIdx = -1
      let bestDist = Number.POSITIVE_INFINITY
      let hasRealLayout = false

      elements.forEach((el) => {
        const rect = el.getBoundingClientRect()
        if (rect.height <= 0) return
        hasRealLayout = true
        // 仅在元素与视口存在交集时参与竞争
        if (rect.bottom < 0 || rect.top > window.innerHeight) return
        const centerY = rect.top + rect.height * 0.38
        const dist = Math.abs(centerY - anchorY)
        if (dist < bestDist) {
          bestDist = dist
          const idx = Number(el.dataset.storyIndex)
          if (!Number.isNaN(idx)) bestIdx = idx
        }
      })

      if (hasRealLayout && bestIdx >= 0) {
        setActiveIndex((prev) => (prev === bestIdx ? prev : bestIdx))
      }
    }

    const visibleSet = new Set<number>()
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const idx = Number((entry.target as HTMLElement).dataset.storyIndex)
          if (Number.isNaN(idx)) return
          if (entry.isIntersecting) visibleSet.add(idx)
          else visibleSet.delete(idx)
        })
        if (visibleSet.size === 0) return
        // 有真实布局时以精确距离为准；无布局环境（如 jsdom）取最靠前的可见项
        const hasLayout = elements.some((el) => el.getBoundingClientRect().height > 0)
        if (hasLayout) {
          syncByViewport()
          return
        }
        const first = Array.from(visibleSet).sort((a, b) => a - b)[0]
        if (first !== undefined) setActiveIndex((prev) => (prev === first ? prev : first))
      },
      { rootMargin: '-22% 0px -36% 0px', threshold: 0 }
    )

    elements.forEach((el) => io.observe(el))

    let rafId: number | null = null
    const onScroll = () => {
      if (rafId != null) return
      rafId = requestAnimationFrame(() => {
        rafId = null
        syncByViewport()
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      io.disconnect()
      window.removeEventListener('scroll', onScroll)
      if (rafId != null) cancelAnimationFrame(rafId)
    }
  }, [count])

  /** 点击目录快捷跳转到指定叙事章节 */
  const scrollToStory = useCallback((index: number) => {
    setActiveIndex(index)
    const target = itemRefs.current[index]
    if (!target) return
    const instance = getLenis()
    if (instance) {
      instance.scrollTo(target, { offset: -112 })
      return
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' })
  }, [])

  return { activeIndex, setActiveIndex, setItemRef, scrollToStory }
}

/** 页内锚点平滑滚动（不篡改 location.hash，避免与路由冲突） */
export function scrollToSection(id: SectionId) {
  const el = document.getElementById(id)
  if (!el) return
  const instance = getLenis()
  if (instance) {
    instance.scrollTo(el, { offset: -88 })
    return
  }
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
}

/* ─── Hash 路由（保留所有历史旧作品链接向下兼容） ────────── */

export interface RouteState {
  page: PageId
  caseId: CaseId | null
  /** 旧链接重定向至主页对应章节时携带 */
  section?: SectionId | null
}

/** 合法作品 ID 白名单，由 works.ts 派生 */
const VALID_WORK_IDS: ReadonlySet<string> = new Set(WORK_IDS)

/** 全部历史作品 ID 别名 → 现行 5 项作品 ID（确保已发出简历与聊天里的旧深链永不 404） */
const LEGACY_WORK_ALIASES: Record<string, CaseId> = {
  'enterprise-booking': 'booking-fork',
  'wellness-booking': 'booking-fork',
  'clinic-agent': 'clinic-data-layer',
  'clinic-data-monitor': 'clinic-data-layer',
  'tcm-clinic': 'clinic-data-layer',
  'clinic-private-rag': 'private-rag-kb',
  'comfyui-video-workflow': 'multi-store-workflow',
  'dm-agent': 'multi-store-workflow',
  'car-shop': 'multi-store-workflow',
  'job-workbench': 'multi-store-workflow',
  'jd-matcher': 'multi-store-workflow',
}

/** 旧多页路径 → 现行章节锚点 */
const LEGACY_SECTION_MAP: Record<string, SectionId> = {
  cases: 'works',
  agents: 'works',
  tools: 'works',
  works: 'works',
  methodology: 'methodology',
  capabilities: 'methodology',
  opensource: 'works',
  about: 'about',
  experience: 'about',
  contact: 'contact',
}

/** 解析 location.hash → 路由状态 */
export function parseHash(hash: string): RouteState | null {
  if (hash && !hash.startsWith('#/')) return null
  const clean = hash.replace(/^#\/?/, '')
  if (!clean) return { page: 'home', caseId: null }
  const [seg, param] = clean.split('/')
  if (seg === 'cases' && param) {
    const resolved = LEGACY_WORK_ALIASES[param] ?? param
    if (VALID_WORK_IDS.has(resolved)) {
      return { page: 'case', caseId: resolved as CaseId }
    }
  }
  if (seg && Object.hasOwn(LEGACY_SECTION_MAP, seg)) {
    return { page: 'home', caseId: null, section: LEGACY_SECTION_MAP[seg] }
  }
  return { page: 'home', caseId: null }
}

/** 路由状态 → hash（详情页保持 #/cases/:id） */
export function toHash(page: PageId, caseId: CaseId | null = null): string {
  if (page === 'case' && caseId) return `#/cases/${caseId}`
  return '#/'
}

/** Hash 路由状态钩子 */
export function useHashRoute(): [RouteState, (page: PageId, caseId?: CaseId | null) => void] {
  const [route, setRoute] = useState<RouteState>(
    () => parseHash(window.location.hash) ?? { page: 'home', caseId: null }
  )

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHash(window.location.hash)
      if (!next) return
      setRoute(next)
      if (!next.section) window.scrollTo({ top: 0, behavior: 'instant' })
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const navigate = useCallback((page: PageId, caseId: CaseId | null = null) => {
    const next = toHash(page, caseId)
    if (window.location.hash === next) {
      const parsed = parseHash(next)
      if (parsed) setRoute(parsed)
      window.scrollTo({ top: 0, behavior: 'instant' })
      return
    }
    window.location.hash = next
  }, [])

  return [route, navigate]
}
