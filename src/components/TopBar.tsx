/**
 * 顶部导航栏 — 暗色工程顶栏 + 2px 信号青阅读进度条 + 移动端无障碍折叠菜单
 */
import { useState, useEffect, useRef } from 'react'
import config from '../config'
import { useScrollProgress, NAV_SECTIONS, SECTION_LABELS } from '../hooks'
import type { PageId, SectionId } from '../types'

interface TopBarProps {
  mode: PageId
  activeSection: SectionId
  onNavSection: (id: SectionId) => void
}

export default function TopBar({ mode, activeSection, onNavSection }: TopBarProps) {
  const progress = useScrollProgress()
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  // 点击导航后收起移动菜单并触发章节定位
  const handleNav = (id: SectionId) => {
    onNavSection(id)
    setMenuOpen(false)
  }

  // 菜单展开时支持 Escape 与点击外部关闭，并将焦点引导至首项
  useEffect(() => {
    if (!menuOpen) return
    menuRef.current?.querySelector<HTMLButtonElement>('button')?.focus()

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node
      if (
        menuRef.current &&
        !menuRef.current.contains(target) &&
        !menuButtonRef.current?.contains(target)
      ) {
        setMenuOpen(false)
      }
    }
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [menuOpen])

  return (
    <>
      {/* 顶部细阅读进度条 */}
      <div
        className="fixed top-0 left-0 h-[2px] z-50 bg-signal"
        style={{ width: `${progress}%`, transition: 'width 0.12s ease-out' }}
        aria-hidden="true"
      />
      <header className="fixed top-0 left-0 right-0 z-40">
        <nav
          aria-label="主导航"
          className="px-4 sm:px-6 md:px-10 h-16 flex items-center justify-between bg-canvas/85 border-b border-line"
          style={{ backdropFilter: 'blur(12px)' }}
        >
          {/* 左侧工程标识 */}
          <button
            type="button"
            onClick={() => handleNav('hero')}
            className="group flex items-center gap-3 shrink-0 min-h-[44px]"
            aria-label={`${config.realName} — 返回顶部概览`}
          >
            <div className="w-8 h-8 rounded flex items-center justify-center font-mono font-bold text-canvas text-sm bg-signal">
              {config.initials}
            </div>
            <div className="text-left">
              <div className="text-ink font-semibold text-sm leading-tight flex items-center gap-2">
                <span>{config.realName}</span>
                <span className="hidden sm:inline font-mono text-[10px] px-1.5 py-0.5 rounded bg-surface-elevated border border-line text-signal">
                  FDE
                </span>
              </div>
              <div className="hidden sm:block text-ink-muted text-[11px] font-mono leading-tight mt-0.5">
                {config.shortRole}
              </div>
            </div>
          </button>

          {/* 中部桌面端锚点 */}
          <div className="hidden lg:flex items-center gap-1">
            {mode === 'case' && (
              <button
                type="button"
                onClick={() => handleNav('works')}
                className="mr-3 px-3 py-2 text-sm text-signal font-mono hover:text-ink transition-colors min-h-[44px]"
              >
                ← 返回案例列表
              </button>
            )}
            {NAV_SECTIONS.map((id) => {
              const active = mode === 'home' && activeSection === id
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleNav(id)}
                  aria-current={active ? 'true' : undefined}
                  className={`relative px-3.5 py-2 text-sm transition-colors min-h-[44px] ${
                    active ? 'text-ink font-semibold' : 'text-ink-soft hover:text-ink'
                  }`}
                >
                  {SECTION_LABELS[id]}
                  {active && (
                    <span className="absolute bottom-0 left-3.5 right-3.5 h-[2px] bg-signal rounded-full" />
                  )}
                </button>
              )
            })}
          </div>

          {/* 右侧常驻联系与移动菜单开关 */}
          <div className="flex items-center gap-2">
            <a
              href={config.contactEmail}
              className="btn-primary !px-3.5 !py-1.5 !min-h-[38px] !text-xs sm:!text-sm"
            >
              邮件联系
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              className="lg:hidden w-11 h-11 rounded flex items-center justify-center text-ink border border-line bg-surface hover:border-signal/60 transition-colors"
              aria-label={menuOpen ? '关闭导航菜单' : '打开导航菜单'}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-menu"
              onClick={() => setMenuOpen((o) => !o)}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                {menuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </nav>

        {/* 移动端展开导航面板 */}
        {menuOpen && (
          <div
            ref={menuRef}
            id="mobile-nav-menu"
            className="lg:hidden px-4 py-3 flex flex-col gap-1 bg-surface border-b border-line-strong shadow-2xl"
            style={{ animation: 'slideDown 0.2s ease-out both' }}
          >
            {mode === 'case' && (
              <button
                type="button"
                onClick={() => handleNav('works')}
                className="text-left px-4 py-3 text-sm font-mono text-signal min-h-[44px]"
              >
                ← 返回交付案例列表
              </button>
            )}
            {NAV_SECTIONS.map((id) => {
              const active = mode === 'home' && activeSection === id
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleNav(id)}
                  aria-current={active ? 'true' : undefined}
                  className={`text-left px-4 py-3 rounded text-sm font-medium min-h-[44px] transition-colors ${
                    active ? 'text-signal bg-signal/10' : 'text-ink-soft hover:text-ink hover:bg-surface-elevated'
                  }`}
                >
                  {SECTION_LABELS[id]}
                </button>
              )
            })}
          </div>
        )}
      </header>
    </>
  )
}
