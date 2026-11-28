/**
 * 03 开源与工程工具区 — 展示公开仓库 skill-guard 与 Career-Ops 中文定制工作台
 */
import { openSourceProjects } from '../../content'

export default function OpenSourceSection() {
  return (
    <section id="opensource" aria-labelledby="opensource-title" className="bp-divider bg-surface-muted/45">
      <div className="section-shell">
        <header className="section-head">
          <div className="section-index">03 // OPEN SOURCE & ENGINEERING TOOLS</div>
          <h2 id="opensource-title" className="section-title">开源与工程工具</h2>
          <p className="section-sub">
            除企业私有化交付外，在公开 GitHub 维护的 AI 安全审计与个人工作流工程工具——源码公开可查，二次定制项目均严格标注上游署名。
          </p>
        </header>

        <div className="grid lg:grid-cols-2 gap-5">
          {openSourceProjects.map((item) => (
            <article key={item.id} className="bp-card p-6 flex flex-col justify-between gap-5">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="badge-cyan">{item.badge}</span>
                  <a
                    href={item.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-mono text-signal link-underline"
                  >
                    GitHub 仓库 ↗
                  </a>
                </div>

                <h3 className="font-bold text-xl text-ink font-mono">{item.name}</h3>
                <p className="text-sm font-medium text-ink-soft mt-1.5">{item.tagline}</p>
                <p className="text-xs sm:text-sm text-ink-muted leading-relaxed mt-3">
                  {item.description}
                </p>

                {/* 终端快速体验命令（如有） */}
                {item.cliSnippet && (
                  <div className="mt-4 rounded bg-canvas border border-line px-3.5 py-2.5 font-mono text-xs text-ok overflow-x-auto">
                    <span className="text-ink-muted select-none">$ </span>
                    <code>{item.cliSnippet}</code>
                  </div>
                )}

                {/* 核心特性要点 */}
                <ul className="mt-4 space-y-1.5 text-xs text-ink-soft">
                  {item.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <span className="text-signal mt-0.5" aria-hidden="true">›</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                {/* Fork 项目的上游开源署名声明 */}
                {item.attribution && (
                  <aside className="mt-4 rounded border-l-2 border-amberx bg-amberx/5 px-3.5 py-2.5 text-xs text-ink-soft">
                    <p className="leading-relaxed">{item.attribution.note}</p>
                    <a
                      href={item.attribution.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 mt-1.5 font-mono text-amberx link-underline"
                    >
                      上游开源项目：{item.attribution.name} ↗
                    </a>
                  </aside>
                )}
              </div>

              <div className="pt-4 border-t border-line flex flex-wrap gap-1.5">
                {item.tech.map((t) => (
                  <span key={t} className="chip-tech !text-[11px] !py-0.5">
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
