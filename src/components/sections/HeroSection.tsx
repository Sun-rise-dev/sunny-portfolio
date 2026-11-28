/**
 * 首屏概览区 — 非对称 FDE 交付控制台：左侧身份与核心主张，右侧真实生产遥测面板，底部 5 项交付索引
 */
import config from '../../config'
import { works } from '../../works'
import { scrollToSection } from '../../hooks'
import type { CaseId } from '../../types'

interface HeroSectionProps {
  openCase: (id: CaseId) => void
}

export default function HeroSection({ openCase }: HeroSectionProps) {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative min-h-[100svh] flex flex-col justify-center overflow-hidden blueprint-grid"
    >
      {/* 顶部微弱信号光晕（克制不花哨，保持工业蓝图深邃感） */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px]"
        style={{
          background:
            'radial-gradient(ellipse 70% 55% at 50% -10%, rgba(34, 211, 238, 0.11), transparent 72%)',
        }}
        aria-hidden="true"
      />

      <div className="relative w-full max-w-6xl mx-auto px-5 sm:px-6 md:px-10 pt-24 pb-12 md:pt-28 md:pb-16">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* 左侧 7 栏：FDE 身份定位与核心主张 */}
          <div className="lg:col-span-7 space-y-6">
            {/* 在岗与地域状态条 */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="badge-ok !py-1 !px-3">
                <span className="live-dot" aria-hidden="true" />
                {config.statusText}
              </span>
              <span className="font-mono text-xs text-ink-muted">
                {config.ageLabel} · {config.experienceYears}
              </span>
            </div>

            {/* 主标题与目标岗位 */}
            <div>
              <p className="font-mono text-xs tracking-[0.24em] text-signal uppercase mb-2.5">
                {config.brandCode}
              </p>
              <h1
                id="hero-title"
                className="font-bold text-4xl sm:text-5xl md:text-6xl leading-[1.08] tracking-tight text-ink"
              >
                {config.realName}
              </h1>
              <p className="mt-3 text-lg sm:text-xl md:text-2xl font-semibold text-ink-soft leading-snug">
                {config.title}
              </p>
            </div>

            {/* 核心 FDE 判断主张 */}
            <div className="border-l-2 border-signal pl-4 py-0.5 space-y-2.5">
              <p className="text-base sm:text-lg font-semibold text-ink">
                {config.headlinePrinciple}
              </p>
              <p className="text-sm sm:text-base text-ink-soft leading-relaxed max-w-2xl">
                {config.tagline}
              </p>
            </div>

            {/* 主次 CTA 操作区 */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#works"
                onClick={(e) => {
                  e.preventDefault()
                  scrollToSection('works')
                }}
                className="btn-primary"
              >
                查看 5 项生产交付
                <span aria-hidden="true">↓</span>
              </a>
              <a href={config.contactEmail} className="btn-ghost">
                邮件联系
                <span aria-hidden="true">↗</span>
              </a>
              <a
                href={config.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
                aria-label="访问 GitHub 主页"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
                GitHub
              </a>
            </div>
          </div>

          {/* 右侧 5 栏：真实生产交付遥测面板 */}
          <div className="lg:col-span-5">
            <div className="bp-card overflow-hidden bg-surface">
              <div className="px-4 py-2.5 bg-surface-elevated border-b border-line flex items-center justify-between">
                <span className="font-mono text-[11px] text-ink-soft tracking-wider">
                  PRODUCTION TELEMETRY
                </span>
                <span className="font-mono text-[11px] text-ok inline-flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-ok" aria-hidden="true" />
                  VERIFIED METRICS
                </span>
              </div>

              <div className="p-4 grid grid-cols-2 gap-3">
                {config.heroStats.map((stat) => {
                  const toneClass =
                    stat.tone === 'emerald'
                      ? 'text-ok'
                      : stat.tone === 'amber'
                        ? 'text-amberx'
                        : 'text-signal'
                  return (
                    <div
                      key={stat.label}
                      className="rounded bg-surface-muted border border-line p-3.5"
                    >
                      <div className="font-mono text-[11px] text-ink-muted">{stat.label}</div>
                      <div className={`metric-num text-xl sm:text-2xl mt-1.5 ${toneClass}`}>
                        {stat.value}
                      </div>
                      <div className="text-[11px] text-ink-soft mt-1.5 leading-snug">
                        {stat.context}
                      </div>
                    </div>
                  )
                })}
              </div>

              <div className="px-4 py-3 border-t border-line bg-surface-muted/70 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-ink-muted">
                <span>交付覆盖：3 客户项目 + 2 内部项目</span>
                <span className="text-signal">Dify · RAGFlow · LiteLLM · vLLM</span>
              </div>
            </div>
          </div>
        </div>

        {/* 底部通栏：5 项交付快速索引（招聘方首屏 5 秒直达档案） */}
        <nav aria-label="五项核心交付索引" className="mt-10 md:mt-14 pt-6 border-t border-line">
          <div className="flex items-center justify-between mb-3">
            <span className="font-mono text-[11px] tracking-[0.2em] text-ink-muted uppercase">
              DELIVERY INDEX // CLICK TO INSPECT BLUEPRINT
            </span>
            <span className="hidden sm:inline font-mono text-[11px] text-ink-muted">
              ALL COMPANY NAMES ANONYMIZED
            </span>
          </div>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
            {works.map((w, i) => (
              <li key={w.id}>
                <a
                  href={`#/cases/${w.id}`}
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
                    e.preventDefault()
                    openCase(w.id)
                  }}
                  className="group bp-card bp-card-hover block h-full p-3.5 bg-surface/90"
                >
                  <div className="flex items-center justify-between gap-1.5">
                    <span className="font-mono text-[10px] text-signal">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span
                      className={`font-mono text-[10px] ${
                        w.category === 'client' ? 'text-signal' : 'text-amberx'
                      }`}
                    >
                      {w.categoryLabel}
                    </span>
                  </div>
                  <span className="block mt-2 text-sm font-semibold text-ink group-hover:text-signal transition-colors leading-snug">
                    {w.shortTitle}
                  </span>
                  <span className="block mt-1.5 text-[11px] text-ink-muted leading-snug">
                    {w.deliverables.slice(0, 2).join(' · ')}
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </section>
  )
}
