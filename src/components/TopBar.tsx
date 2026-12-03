/**
 * 顶部悬停胶囊导航栏（Floating Hover TopBar）
 * 未滚动时舒展融入浅色首屏，向下滚动超过阈值后收拢悬浮为曜石烟熏玻璃胶囊，
 * 内置实时阅读进度条、当前章节高亮、百分比遥测与一键复制邮箱功能
 */
import { useState, useCallback, useEffect, useRef } from 'react'
import config from '../config'
import type { PageId, SectionId } from '../types'
import { NAV_SECTIONS, SECTION_LABELS, useScrollMetrics } from '../hooks'

interface TopBarProps {
  /** 主页 / 详情页模式切换导航结构 */
  mode: PageId
  activeSection: SectionId
  onNavSection: (id: SectionId) => void
}

export default function TopBar({ mode, activeSection, onNavSection }: TopBarProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const copyTimerRef = useRef<number | null>(null)
  const { progress, scrolled } = useScrollMetrics(48)

  // 详情页固定使用紧凑悬浮态，强化阅读沉浸感
  const isFloating = scrolled || mode === 'case'

  useEffect(() => {
    return () => {
      if (copyTimerRef.current != null) window.clearTimeout(copyTimerRef.current)
    }
  }, [])

  // Esc 键关闭移动端菜单，保证键盘无障碍体验
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const jump = useCallback(
    (id: SectionId) => {
      onNavSection(id)
      setMenuOpen(false)
    },
    [onNavSection]
  )

  /** 一键复制联系邮箱（含降级方案，兼容非安全上下文） */
  const handleCopyEmail = useCallback(async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(config.emailAddress)
      } else {
        const input = document.createElement('textarea')
        input.value = config.emailAddress
        input.setAttribute('readonly', '')
        input.style.position = 'fixed'
        input.style.opacity = '0'
        document.body.appendChild(input)
        input.select()
        document.execCommand('copy')
        document.body.removeChild(input)
      }
      setCopied(true)
      if (copyTimerRef.current != null) window.clearTimeout(copyTimerRef.current)
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 2200)
    } catch {
      // 剪贴板权限被拒时回退到 mailto 跳转
      window.location.href = config.contactEmail
    }
  }, [])

  const pct = Math.round(progress)

  return (
    <header className="fixed top-0 inset-x-0 z-nav pointer-events-none px-3 sm:px-6 pt-3 sm:pt-4">
      <div
        data-floating={isFloating ? 'true' : 'false'}
        className={`pointer-events-auto relative mx-auto overflow-hidden floating-dock ${
          isFloating
            ? 'max-w-3xl rounded-full floating-dock-scrolled px-3 sm:px-5 py-2'
            : 'max-w-6xl rounded-2xl floating-dock-top px-4 sm:px-6 py-2.5'
        }`}
      >
        <div className="flex items-center justify-between gap-3">
          {/* 左侧品牌印章：点击回到封面顶部 */}
          <button
            type="button"
            onClick={() => jump('hero')}
            aria-label="回到封面顶部"
            className="group flex items-center gap-2.5 min-h-[40px] pr-1 text-left focus-visible:outline-vermilion"
          >
            <span
              className={`inline-flex items-center justify-center w-8 h-8 rounded-full font-serif font-black text-sm transition-transform duration-300 group-hover:scale-105 ${
                isFloating
                  ? 'bg-vermilion text-white shadow-[0_0_16px_rgba(217,78,40,0.45)]'
                  : 'bg-ink text-paper'
              }`}
              aria-hidden="true"
            >
              {config.initials}
            </span>
            <span className="flex flex-col leading-none">
              <span
                className={`font-serif font-bold text-sm tracking-tight transition-colors ${
                  isFloating ? 'text-bone' : 'text-ink'
                }`}
              >
                {config.realName}
              </span>
              {!isFloating && (
                <span className="hidden sm:inline font-mono text-[10px] tracking-[0.18em] uppercase text-ink-faint mt-1">
                  {config.brandSub}
                </span>
              )}
            </span>
          </button>

          {/* 中央桌面导航区：主页展示四章节切换胶囊，详情页展示返回锚点 */}
          <nav aria-label="主导航" className="hidden md:flex items-center gap-1">
            {mode === 'case' ? (
              <button
                type="button"
                onClick={() => jump('works')}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium text-bone hover:text-white bg-white/5 hover:bg-vermilion transition-colors min-h-[36px]"
              >
                <span aria-hidden="true">←</span>
                <span>返回现场案例</span>
              </button>
            ) : (
              NAV_SECTIONS.map((id) => {
                const isActive = activeSection === id
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => jump(id)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 min-h-[36px] ${
                      isActive
                        ? 'bg-vermilion text-white shadow-sm'
                        : isFloating
                          ? 'text-bone-soft hover:text-bone hover:bg-white/10'
                          : 'text-ink-soft hover:text-ink hover:bg-ink/5'
                    }`}
                  >
                    {SECTION_LABELS[id]}
                  </button>
                )
              })
            )}
          </nav>

          {/* 右侧遥测进度 + 一键复制邮箱 + 移动菜单开关 */}
          <div className="flex items-center gap-2">
            {/* 滚动后在桌面端展示当前阅读进度百分比 */}
            {isFloating && (
              <span
                aria-hidden="true"
                className="hidden lg:inline-flex items-center gap-1.5 font-mono text-[11px] tabular-nums text-bone-faint px-2"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-vermilion" />
                {String(pct).padStart(2, '0')}%
              </span>
            )}

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label={copied ? '邮箱已复制到剪贴板' : '一键复制联系邮箱'}
              className={`hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 min-h-[36px] ${
                copied
                  ? 'bg-sage text-white'
                  : isFloating
                    ? 'bg-bone text-obsidian hover:bg-vermilion hover:text-white'
                    : 'bg-ink text-paper hover:bg-vermilion'
              }`}
            >
              <span>{copied ? '邮箱已复制 ✓' : '复制邮箱'}</span>
            </button>

            {/* 移动端 44x44 触控热区菜单按钮 */}
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-floating-menu"
              aria-label={menuOpen ? '关闭导航菜单' : '打开导航菜单'}
              className={`md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full transition-colors ${
                isFloating
                  ? 'text-bone hover:bg-white/10'
                  : 'text-ink hover:bg-ink/5'
              }`}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                {menuOpen ? (
                  <path
                    d="M5 5L15 15M15 5L5 15"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                  />
                ) : (
                  <path
                    d="M3.5 6H16.5M3.5 10H16.5M3.5 14H12.5"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* 嵌入悬浮胶囊底缘的极细朱红阅读进度丝带 */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 inset-x-0 h-[2px] bg-transparent pointer-events-none"
        >
          <div
            className="h-full bg-gradient-to-r from-vermilion via-vermilion-glow to-sage-bright origin-left transition-transform duration-150 ease-out"
            style={{ transform: `scaleX(${Math.max(0, Math.min(1, progress / 100))})` }}
          />
        </div>
      </div>

      {/* 移动端展开悬浮菜单面板 */}
      {menuOpen && (
        <nav
          id="mobile-floating-menu"
          aria-label="移动端导航"
          className="pointer-events-auto md:hidden mt-2.5 mx-auto max-w-md rounded-2xl bg-obsidian/95 text-bone border border-obsidian-line shadow-2xl p-3 backdrop-blur-xl"
          style={{ animation: 'slideDown 0.22s ease-out both' }}
        >
          <div className="flex flex-col gap-1">
            {mode === 'case' ? (
              <button
                type="button"
                onClick={() => jump('works')}
                className="w-full text-left px-4 py-3 rounded-xl text-sm font-medium text-bone hover:bg-white/10 transition-colors min-h-[44px]"
              >
                ← 返回现场案例
              </button>
            ) : (
              NAV_SECTIONS.map((id) => {
                const isActive = activeSection === id
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => jump(id)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-colors min-h-[44px] ${
                      isActive
                        ? 'bg-vermilion text-white'
                        : 'text-bone-soft hover:bg-white/10 hover:text-bone'
                    }`}
                  >
                    <span>{SECTION_LABELS[id]}</span>
                    <span className="font-mono text-[10px] uppercase opacity-70">{id}</span>
                  </button>
                )
              })
            )}
          </div>

          <div className="mt-2 pt-2 border-t border-obsidian-line flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="flex-1 py-2.5 px-4 rounded-xl text-xs font-semibold bg-bone text-obsidian hover:bg-vermilion hover:text-white transition-colors min-h-[44px]"
            >
              {copied ? '邮箱已复制 ✓' : `复制 ${config.emailAddress}`}
            </button>
            <a
              href={config.contactEmail}
              className="py-2.5 px-4 rounded-xl text-xs font-semibold border border-obsidian-line text-bone hover:border-vermilion transition-colors min-h-[44px] inline-flex items-center"
            >
              发邮件 ↗
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
