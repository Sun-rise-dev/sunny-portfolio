/**
 * HeroSection — 暖石膏画册封面（Editorial Monograph Cover）
 * 非对称双栏构图：左侧高对比宋体名录与定位宣言，右侧曜石实测数据账本，
 * 底部嵌入五项核心作品直达索引与滚动叙事引导
 */
import { useState, useCallback, useEffect, useRef } from 'react'
import config from '../../config'
import { works } from '../../works'
import type { CaseId } from '../../types'
import { scrollToSection } from '../../hooks'
import { Counter } from '../ui'

interface HeroSectionProps {
  openCase: (id: CaseId) => void
}

export default function HeroSection({ openCase }: HeroSectionProps) {
  const [copied, setCopied] = useState(false)
  const timerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (timerRef.current != null) window.clearTimeout(timerRef.current)
    }
  }, [])

  /** 一键复制邮箱地址，方便 HR / 业务负责人直接发信 */
  const handleCopyEmail = useCallback(async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(config.emailAddress)
      }
      setCopied(true)
      if (timerRef.current != null) window.clearTimeout(timerRef.current)
      timerRef.current = window.setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = config.contactEmail
    }
  }, [])

  return (
    <section
      id="hero"
      aria-label="封面与核心交付概览"
      className="relative bg-paper paper-grain min-h-[92vh] flex flex-col justify-between pt-28 sm:pt-32 pb-10 border-b border-hairline"
    >
      {/* 极克制的建筑网格辅助参考线（避免科技霓虹光晕） */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mx-auto max-w-6xl border-x border-ink/[0.04]"
      />

      <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-10 flex-1 flex flex-col justify-between">
        {/* 顶部刊头状态条 */}
        <div
          className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-hairline"
          style={{ animation: 'fadeIn 0.55s ease-out both' }}
        >
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-paper-card border border-hairline text-xs text-ink-soft">
            <span className="w-2 h-2 rounded-full bg-sage animate-signal-pulse" aria-hidden="true" />
            <span className="font-semibold text-ink">{config.statusText}</span>
            <span className="text-hairline" aria-hidden="true">|</span>
            <span>{config.city}</span>
            <span className="text-hairline hidden sm:inline" aria-hidden="true">|</span>
            <span className="hidden sm:inline font-mono text-[11px] text-vermilion">{config.availability}</span>
          </div>

          <div className="font-mono text-[11px] tracking-[0.24em] uppercase text-ink-faint">
            {config.serialLabel}
          </div>
        </div>

        {/* 主体非对称编辑部跨页构图 */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center py-10 lg:py-14">
          {/* 左 7 列：巨型宋体主标题、岗位宣言与主操作区 */}
          <div className="lg:col-span-7" style={{ animation: 'slideUp 0.7s cubic-bezier(0.22,1,0.36,1) both' }}>
            <div className="chapter-kicker">{config.title}</div>

            <div className="mt-4 flex flex-wrap items-baseline gap-x-5 gap-y-2">
              <h1 className="font-serif font-black text-6xl sm:text-7xl lg:text-[5.25rem] leading-[1.02] tracking-[-0.04em] text-ink">
                {config.realName}
              </h1>
              <span className="font-mono text-xs sm:text-sm tracking-[0.2em] uppercase text-ink-faint border border-hairline bg-paper-card px-3 py-1 rounded-full">
                {config.name} · {config.level}
              </span>
            </div>

            <p className="mt-6 text-base sm:text-lg text-ink-soft leading-[1.78] max-w-2xl">
              {config.tagline}
            </p>

            {/* 主行动按钮组 */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => scrollToSection('works')}
                className="btn-accent"
              >
                <span>进入现场叙事</span>
                <span aria-hidden="true">↓</span>
              </button>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="btn-outline"
              >
                <span>{copied ? '邮箱已复制 ✓' : config.emailAddress}</span>
              </button>

              <a
                href={config.socialLinks[0].url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-3 text-sm font-medium text-ink-soft hover:text-vermilion transition-colors"
              >
                <span>GitHub</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>

            {/* 核心工程关键词索引 */}
            <div className="mt-8 flex flex-wrap gap-1.5" aria-label="核心技术与交付关键词">
              {config.tags.slice(0, 7).map((tag) => (
                <span key={tag} className="chip-paper text-[11px]">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* 右 5 列：曜石现场验收数据档案板（提前呼应下方暗面滚动叙事剧场） */}
          <div
            className="lg:col-span-5"
            style={{ animation: 'slideUp 0.8s cubic-bezier(0.22,1,0.36,1) 0.12s both' }}
          >
            <div className="rounded-2xl bg-obsidian text-bone border border-obsidian-line p-5 sm:p-6 shadow-[0_28px_64px_-24px_rgba(22,20,17,0.38)]">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-obsidian-line">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-vermilion" aria-hidden="true" />
                  <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-bone-soft">
                    FIELD VERIFIED LEDGER
                  </span>
                </div>
                <span className="font-mono text-[10px] text-sage-bright">ONLINE</span>
              </div>

              <div className="grid grid-cols-2 gap-3 mt-4">
                {config.heroMetrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl bg-obsidian-elevated border border-obsidian-line/90 p-4 flex flex-col justify-between"
                  >
                    <div className="stat-num text-2xl sm:text-3xl text-bone">
                      <Counter target={metric.value} suffix={metric.suffix} />
                    </div>
                    <div className="mt-2.5">
                      <div className="text-xs font-medium text-bone leading-snug">{metric.label}</div>
                      <div className="text-[10px] font-mono text-bone-faint mt-1">{metric.note}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-3.5 border-t border-obsidian-line flex items-center justify-between gap-2 text-[11px] font-mono text-bone-faint">
                <span>全部脱敏 · 100% 真实线上验收</span>
                <button
                  type="button"
                  onClick={() => scrollToSection('works')}
                  className="text-vermilion-glow hover:text-white transition-colors shrink-0"
                >
                  看 5 个现场 →
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 底部五项核心作品速览索引条 + 向下滚动叙事提示 */}
        <div className="pt-6 border-t border-hairline">
          <div className="flex items-center justify-between gap-3 mb-3">
            <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-ink-faint">
              INDEX · 五项交付现场直达
            </span>
            <button
              type="button"
              onClick={() => scrollToSection('works')}
              className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[11px] text-ink-soft hover:text-vermilion transition-colors"
            >
              <span>向下滚动进入剧场</span>
              <span style={{ animation: 'scrollCue 2s ease-in-out infinite' }} aria-hidden="true">
                ↓
              </span>
            </button>
          </div>

          <nav aria-label="五项核心作品索引" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
            {works.map((w, i) => (
              <a
                key={w.id}
                href={`#/cases/${w.id}`}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
                  e.preventDefault()
                  openCase(w.id)
                }}
                className="group rounded-xl bg-paper-card/85 hover:bg-obsidian border border-hairline hover:border-obsidian px-3.5 py-3 transition-all duration-250 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
                  <span className="text-vermilion group-hover:text-vermilion-glow font-semibold">
                    0{i + 1}
                  </span>
                  <span className="text-ink-faint group-hover:text-bone-faint truncate">
                    {w.kindLabel}
                  </span>
                </div>
                <div className="mt-2 font-serif font-bold text-xs text-ink group-hover:text-bone leading-snug line-clamp-2 transition-colors">
                  {w.title}
                </div>
              </a>
            ))}
          </nav>
        </div>
      </div>
    </section>
  )
}
