/**
 * ContactSection — 曜石封底与直接联络面板
 * 提供一键复制邮箱、直接唤起邮件客户端与 GitHub 主页入口，并附极简版权页脚与回顶按钮
 */
import { useState, useCallback, useEffect, useRef } from 'react'
import config from '../../config'
import { scrollToSection } from '../../hooks'

export default function ContactSection() {
  const [copied, setCopied] = useState(false)
  const timerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (timerRef.current != null) window.clearTimeout(timerRef.current)
    }
  }, [])

  const handleCopyEmail = useCallback(async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(config.emailAddress)
      }
      setCopied(true)
      if (timerRef.current != null) window.clearTimeout(timerRef.current)
      timerRef.current = window.setTimeout(() => setCopied(false), 2400)
    } catch {
      window.location.href = config.contactEmail
    }
  }, [])

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative bg-obsidian text-bone blueprint-grid"
    >
      <div className="section-shell py-24 md:py-32">
        <div className="reveal max-w-3xl">
          <div className="chapter-kicker">04 · DIRECT CONTACT</div>
          <h2 id="contact-heading" className="chapter-title text-bone mt-3">
            联系
          </h2>
          <p className="mt-5 font-serif text-xl sm:text-2xl lg:text-[1.75rem] text-bone leading-relaxed">
            如果你正在寻找一位能直接进甲方现场、扛住真实环境复杂度、把 AI 方案做成客户长期在用系统的 FDE / AI 应用实施工程师，欢迎直接沟通。
          </p>
          <p className="mt-4 text-sm text-bone-soft leading-relaxed">
            {config.city} · {config.availability} · 面试可演示本地工程工作流并详细复盘各项目架构与验收细节。
          </p>
        </div>

        {/* 联系方式行动栏 */}
        <div className="reveal mt-10 flex flex-wrap items-center gap-3.5">
          <button
            type="button"
            onClick={handleCopyEmail}
            className={`inline-flex items-center gap-3 px-5 py-3 rounded-full text-sm font-mono transition-all duration-200 cursor-pointer ${
              copied
                ? 'bg-sage text-white'
                : 'bg-obsidian-elevated border border-obsidian-line text-bone hover:border-vermilion'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-vermilion-glow" aria-hidden="true" />
            <span>{copied ? '已复制 sunfree2001@outlook.com ✓' : config.emailAddress}</span>
            {!copied && <span className="text-[11px] text-bone-faint font-sans">点击复制</span>}
          </button>

          <a href={config.contactEmail} className="btn-accent">
            <span>{config.ctaText}</span>
          </a>

          <a
            href={config.socialLinks[0].url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-dark-outline"
          >
            <span>GitHub 主页 ↗</span>
          </a>
        </div>

        {/* 极简建筑画册封底页脚 */}
        <footer className="mt-20 pt-8 border-t border-obsidian-line flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-bone-faint">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>© 2026 {config.realName} · {config.brandName}</span>
            <span className="hidden sm:inline" aria-hidden="true">/</span>
            <span>客户信息严格脱敏 · 成果数据源自真实线上验收</span>
          </div>

          <button
            type="button"
            onClick={() => scrollToSection('hero')}
            className="inline-flex items-center gap-1.5 text-bone-soft hover:text-vermilion-glow transition-colors"
          >
            <span>回到封面顶部</span>
            <span aria-hidden="true">↑</span>
          </button>
        </footer>
      </div>
    </section>
  )
}
