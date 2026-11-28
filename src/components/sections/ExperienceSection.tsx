/**
 * 04 履历与背景区 — 脱敏工作履历时间线 + 教育背景（新闻学 GPA 3.82 前 3%）+ 个人形象卡
 */
import config from '../../config'
import { education, experiences } from '../../content'

export default function ExperienceSection() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="bp-divider">
      <div className="section-shell">
        <header className="section-head">
          <div className="section-index">04 // EXPERIENCE & BACKGROUND</div>
          <h2 id="experience-title" className="section-title">工作履历与教育背景</h2>
          <p className="section-sub">
            公开站点遵循脱敏口径（隐藏真实雇主与客户简称）；完整公司与项目明细见简历 PDF，面试可深入复盘每个交付现场。
          </p>
        </header>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* 左侧 8 栏：工作履历时间线 + 教育背景 */}
          <div className="lg:col-span-8 space-y-6">
            <div className="space-y-4">
              {experiences.map((exp, idx) => (
                <article key={exp.period} className="bp-card p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs text-signal">
                        EXP 0{idx + 1}
                      </span>
                      <span className="badge-cyan">{exp.companyType}</span>
                    </div>
                    <span className="font-mono text-xs text-ink-muted">{exp.period}</span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-ink">
                    {exp.companyLabel}
                    <span className="text-ink-soft font-normal text-sm sm:text-base ml-2.5">
                      {exp.role}
                    </span>
                  </h3>
                  <p className="text-sm text-ink-soft leading-relaxed mt-2.5">{exp.scope}</p>

                  <ul className="mt-3.5 space-y-1.5 text-xs sm:text-sm text-ink-muted leading-relaxed">
                    {exp.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <span className="text-ok mt-0.5" aria-hidden="true">•</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 pt-3.5 border-t border-line flex flex-wrap gap-2">
                    {exp.metrics.map((m) => (
                      <span key={m} className="badge-ok">
                        {m}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>

            {/* 教育背景卡 */}
            <article className="bp-card p-5 sm:p-6 bg-surface-elevated/50">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="font-mono text-xs text-amberx">EDUCATION // 本科背景</span>
                <span className="font-mono text-xs text-ink-muted">{education.period}</span>
              </div>
              <h3 className="text-lg font-bold text-ink">
                {education.school} · {education.major}（{education.degree}）
              </h3>
              <div className="mt-2.5 flex flex-wrap gap-2">
                <span className="badge-cyan">{education.gpa}</span>
                {education.honors.map((honor) => (
                  <span key={honor} className="badge-amber">
                    {honor}
                  </span>
                ))}
              </div>
              <p className="mt-3.5 text-sm text-ink-soft leading-relaxed border-l-2 border-amberx/60 pl-3.5">
                {education.fdenote}
              </p>
            </article>
          </div>

          {/* 右侧 4 栏：个人工程档案卡 */}
          <aside className="lg:col-span-4">
            <figure className="bp-card overflow-hidden bg-surface">
              <div className="px-4 py-2.5 bg-surface-elevated border-b border-line flex items-center justify-between font-mono text-[11px] text-ink-muted">
                <span>PROFILE // FIG.01</span>
                <span className="text-ok">READY</span>
              </div>
              <div className="p-3 bg-surface-muted">
                <img
                  src={config.profileImage}
                  alt="孙炜烁个人证件照"
                  width={640}
                  height={800}
                  className="w-full h-auto object-cover rounded border border-line"
                  style={{ objectPosition: config.profileImagePosition, aspectRatio: '4 / 5' }}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <figcaption className="p-4 space-y-2.5 border-t border-line text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-ink-muted">姓名 / 经验</span>
                  <span className="text-ink font-medium">
                    {config.realName} · {config.ageLabel} · {config.experienceYears}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-ink-muted">到岗地域</span>
                  <span className="text-signal font-mono">{config.locationScope}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-ink-muted">到岗时间</span>
                  <span className="text-ok font-mono">{config.availability}</span>
                </div>
              </figcaption>
            </figure>
          </aside>
        </div>
      </div>
    </section>
  )
}
