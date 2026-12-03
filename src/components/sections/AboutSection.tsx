/**
 * AboutSection — 四象限工程能力账本、脱敏实操履历与真实职责边界
 * 摒弃空泛的技能进度条与虚浮自评，以建筑编目账本 + 馆藏级人像展陈呈现真实背景
 */
import config from '../../config'

export default function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative bg-paper-deep/55 border-y border-hairline"
    >
      <div className="section-shell">
        {/* 区块头 */}
        <div className="reveal max-w-3xl">
          <div className="chapter-kicker">03 · CAPABILITIES &amp; BOUNDARY</div>
          <h2 id="about-heading" className="chapter-title text-ink mt-3">
            能力边界
          </h2>
          <p className="mt-4 text-sm sm:text-base text-ink-soft leading-relaxed">
            把能扛得住生产现场的事写清楚，也把不越界、不夸大的边界说透明。
          </p>
        </div>

        {/* 第一部分：四象限工程能力账本（无缝 1px 网格编排） */}
        <div className="reveal mt-10 grid md:grid-cols-2 gap-px bg-hairline border border-hairline rounded-2xl overflow-hidden shadow-[0_18px_40px_-28px_rgba(22,20,17,0.16)]">
          {config.capabilityGroups.map((group) => (
            <div key={group.code} className="bg-paper-card p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-vermilion">
                  {group.code}
                </div>
                <h3 className="font-serif font-bold text-lg sm:text-xl text-ink mt-1.5">
                  {group.title}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <li key={item} className="chip-paper text-[11px]">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <p className="mt-5 pt-4 border-t border-hairline/80 text-xs text-ink-faint leading-relaxed">
                {group.note}
              </p>
            </div>
          ))}
        </div>

        {/* 第二部分：实操时间线（左 7）× 馆藏装裱肖像卡（右 5） */}
        <div className="mt-14 grid lg:grid-cols-12 gap-10 items-start">
          {/* 左 7 列：真实脱敏履历 + 职责边界声明 */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center justify-between border-b border-hairline pb-3">
              <h3 className="font-serif font-bold text-xl text-ink">实操路径与教育背景</h3>
              <span className="font-mono text-[11px] text-ink-faint">2021 – 2026</span>
            </div>

            <ol className="relative border-l border-hairline ml-2 space-y-6">
              {config.experiences.map((exp, idx) => (
                <li key={exp.period} className="relative pl-6 sm:pl-7">
                  {/* 时间轴朱红/墨色节点 */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full border-2 border-paper ${
                      idx === 0 ? 'bg-vermilion' : 'bg-ink'
                    }`}
                  />
                  <div className="rounded-2xl bg-paper-card border border-hairline p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs text-vermilion font-semibold">
                        {exp.period}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-paper border border-hairline text-ink-soft">
                        {exp.badge}
                      </span>
                    </div>

                    <div className="mt-2 font-serif font-bold text-lg text-ink">
                      {exp.organization} · {exp.role}
                    </div>
                    <p className="mt-2 text-sm text-ink-soft leading-relaxed">{exp.summary}</p>

                    <ul className="mt-3 space-y-1.5 text-xs sm:text-sm text-ink-soft">
                      {exp.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <span className="text-vermilion mt-0.5" aria-hidden="true">▸</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>

            {/* 真实职责边界声明卡片 */}
            <aside className="rounded-2xl bg-paper-card border border-hairline p-6">
              <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-ink-faint mb-3">
                HONESTY BOUNDARY · 真实职责边界
              </div>
              <p className="pull-quote">{config.boundaryStatement}</p>
            </aside>
          </div>

          {/* 右 5 列：馆藏装裱风肖像与求职档案卡 */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <figure className="rounded-2xl bg-paper-card border border-hairline p-3.5 shadow-[0_24px_50px_-28px_rgba(22,20,17,0.22)]">
              <div className="rounded-xl overflow-hidden bg-paper-deep aspect-[4/5]">
                <img
                  src={config.backgroundImage}
                  alt={`${config.realName}个人近照`}
                  width={800}
                  height={1000}
                  className="w-full h-full object-cover"
                  style={{ objectPosition: config.backgroundPosition }}
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <figcaption className="px-2 pt-4 pb-1">
                <div className="flex items-baseline justify-between gap-2">
                  <div>
                    <div className="font-serif font-black text-lg text-ink">
                      {config.realName}
                      <span className="font-mono text-xs font-normal text-ink-faint ml-2">
                        {config.name}
                      </span>
                    </div>
                    <div className="text-xs text-ink-soft mt-0.5">{config.title}</div>
                  </div>
                  <span className="font-mono text-[10px] px-2.5 py-1 rounded-full bg-obsidian text-bone shrink-0">
                    {config.availability}
                  </span>
                </div>

                <dl className="mt-4 pt-3.5 border-t border-hairline grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <dt className="font-mono text-[10px] uppercase text-ink-faint">意向城市</dt>
                    <dd className="text-ink font-medium mt-0.5">{config.city}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase text-ink-faint">学历背景</dt>
                    <dd className="text-ink font-medium mt-0.5">本科 · 新闻学前 3%</dd>
                  </div>
                </dl>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  )
}
