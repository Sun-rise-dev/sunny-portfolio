/**
 * 自定义 Hooks — Hash 路由（含旧链接平滑兼容）、章节追踪、视口显影与平滑滚动
 * 路由合法作品 ID 由 works.ts 自动派生，避免手写白名单遗漏
 */
import { useState, useEffect, useRef, useCallback, type CSSProperties } from 'react'
import type { PageId, CaseId, SectionId } from './types'
import { WORK_IDS } from './works'
import { getLenis } from './smooth-scroll'

/** 计算 .reveal 元素的交错入场延迟（写入 --reveal-delay 变量） */
export const revealDelay = (seconds: number): CSSProperties =>
  ({ '--reveal-delay': `${seconds}s` }) as CSSProperties

/** 主页章节顺序 — FDE 招聘判断路径：控制台 → 交付案例 → 核心能力 → 开源工具 → 履历背景 → 联系 */
export const SECTION_IDS: readonly SectionId[] = [
  'hero',
  'works',
  'capabilities',
  'opensource',
  'experience',
  'contact',
]

/** 章节 ID 对应的中文导航名称 */
export const SECTION_LABELS: Record<SectionId, string> = {
  hero: '概览',
  works: '交付案例',
  capabilities: '核心能力',
  opensource: '开源工具',
  experience: '履历背景',
  contact: '联系',
}

/** TopBar 中部展示的锚点列表（概览由左上角品牌徽标承接） */
export const NAV_SECTIONS: readonly SectionId[] = SECTION_IDS.filter((id) => id !== 'hero')

/** 监听页面纵向滚动百分比（0–100），使用 rAF 节流避免高频重渲染 */
export function useScrollProgress() {
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    let rafId: number | null = null
    const onScroll = () => {
      if (rafId != null) return
      rafId = requestAnimationFrame(() => {
        rafId = null
        const scrolled = window.scrollY
        const max = document.documentElement.scrollHeight - window.innerHeight
        setProgress(max > 0 ? Math.min(100, Math.max(0, (scrolled / max) * 100)) : 0)
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (rafId != null) cancelAnimationFrame(rafId)
    }
  }, [])
  return progress
}

/**
 * 视口显影观察器：为容器内的 .reveal 元素在进入视口后一次性附加 .is-visible
 * 遵循 prefers-reduced-motion，减少动效偏好下直接显示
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
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    )
    targets.forEach((t) => io.observe(t))
    return () => io.disconnect()
  }, [])
  return ref
}

/** 追踪当前处于视口中线带的主页章节，驱动导航高亮 */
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
      { rootMargin: '-38% 0px -54% 0px', threshold: 0 }
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [ids])
  return active
}

/** 平滑滚动到指定章节，避免污染 Hash 路由命名空间 */
export function scrollToSection(id: SectionId) {
  const el = document.getElementById(id)
  if (!el) return
  const instance = getLenis()
  if (instance) {
    instance.scrollTo(el, { offset: -72 })
    return
  }
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
}

/* ─── Hash 路由解析与兼容映射 ─── */

export interface RouteState {
  page: PageId
  caseId: CaseId | null
  /** 旧路径或无效案例 ID 重定向到主页具体章节时携带 */
  section?: SectionId | null
}

/** 合法作品 ID 集合（由 works.ts 派生） */
const VALID_WORK_IDS: ReadonlySet<string> = new Set(WORK_IDS)

/** 旧版作品深链别名 → 新版对应交付档案 ID（确保旧简历/分享链接持续可用） */
const LEGACY_WORK_ALIASES: Record<string, CaseId> = {
  'enterprise-booking': 'wellness-booking',
  'clinic-agent': 'clinic-data-monitor',
  'tcm-clinic': 'clinic-data-monitor',
}

/** 已归档至主页对应板块的旧作品深链 → 平滑落位对应主页章节 */
const LEGACY_WORK_TO_SECTION: Record<string, SectionId> = {
  'dm-agent': 'experience',
  'car-shop': 'experience',
  'job-workbench': 'opensource',
  'jd-matcher': 'opensource',
}

/** 旧版多页路由路径 → 现行主页章节 */
const LEGACY_SECTION_MAP: Record<string, SectionId> = {
  cases: 'works',
  agents: 'works',
  works: 'works',
  methodology: 'capabilities',
  capabilities: 'capabilities',
  tools: 'opensource',
  opensource: 'opensource',
  about: 'experience',
  experience: 'experience',
  contact: 'contact',
}

/**
 * 解析 location.hash 为结构化路由状态
 * 非 `#/` 前缀（如无障碍跳过链接 #main-content）返回 null 避免误拦截
 */
export function parseHash(hash: string): RouteState | null {
  if (hash && !hash.startsWith('#/')) return null
  const clean = hash.replace(/^#\/?/, '')
  if (!clean) return { page: 'home', caseId: null }

  const [seg, param] = clean.split('/')
  if (seg === 'cases' && param) {
    // 优先命中现行 ID 或别名映射
    const resolved = LEGACY_WORK_ALIASES[param] ?? param
    if (VALID_WORK_IDS.has(resolved)) {
      return { page: 'case', caseId: resolved as CaseId }
    }
    // 命中归档旧项目时落位对应主页板块
    if (Object.hasOwn(LEGACY_WORK_TO_SECTION, param)) {
      return { page: 'home', caseId: null, section: LEGACY_WORK_TO_SECTION[param] }
    }
    // 非法案例 ID 回退至交付案例区
    return { page: 'home', caseId: null, section: 'works' }
  }

  if (seg && Object.hasOwn(LEGACY_SECTION_MAP, seg)) {
    return { page: 'home', caseId: null, section: LEGACY_SECTION_MAP[seg] }
  }

  return { page: 'home', caseId: null }
}

/** 将路由状态编码为标准 Hash URL */
export function toHash(page: PageId, caseId: CaseId | null = null): string {
  if (page === 'case' && caseId) return `#/cases/${caseId}`
  return '#/'
}

/** Hash 路由状态 Hook：支持浏览器前进/后退、刷新保持与深链直达 */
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
