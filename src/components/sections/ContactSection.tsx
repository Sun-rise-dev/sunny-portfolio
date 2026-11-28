/**
 * 05 联系与页脚区 — 邮件直达 + 一键复制邮箱 + GitHub（严格不公开手机号）
 */
import config from '../../config'
import { CopyEmailButton } from '../ui'

export default function ContactSection() {
  return (
    <>
      <section id="contact" aria-labelledby="contact-title" className="bp-divider bg-surface-muted/45">
        <div className="section-shell">
          <div className="bp-card p-6 sm:p-8 md:p-10 bg-surface blueprint-grid">
            <div className="section-index">05 // CONTACT</div>
            <h2 id="contact-title" className="section-title !mt-2.5">
              把下一个 AI 定制方案，做成生产可用的业务链路。
            </h2>
            <p className="text-ink-soft text-sm md:text-base mt-3 max-w-2xl leading-relaxed">
              {config.locationScope} · {config.availability}。欢迎联系交流 AI 解决方案、企业私有化应用实施与 FDE 项目交付机会，邮件看到即回。
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a href={config.contactEmail} className="btn-primary">
                发送邮件 ↗
              </a>
              <CopyEmailButton email={config.emailAddress} />
              <a
                href={config.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                GitHub · Sun-rise-dev ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="bp-divider bg-canvas">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 md:px-10 py-7 flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-ink-muted">
          <span>
            © 2026 {config.realName} · {config.title}
          </span>
          <span>React · Vite · Obsidian Blueprint · GitHub Pages</span>
        </div>
      </footer>
    </>
  )
}
