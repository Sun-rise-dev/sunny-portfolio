/**
 * 站点品牌、求职定位与脱敏联系配置 — 全站唯一事实源
 * 隐私红线：不出现真实公司全称/客户简称，不公开手机号
 */

export interface SocialLink {
  name: string
  url: string
  label: string
}

export interface HeroStat {
  label: string
  value: string
  unit?: string
  context: string
  tone: 'cyan' | 'amber' | 'emerald'
}

const config = {
  /** 对外真名（首屏主标题） */
  realName: '孙炜烁',
  name: 'Sunny',
  initials: 'S',

  /** 浏览器标题与 SEO 标识 */
  siteTitle: '孙炜烁 | AI 解决方案 · 应用实施 · 项目交付（FDE）',
  brandCode: 'SUNNY // FDE.ARCHIVE',

  /** 最新简历求职定位 */
  title: 'AI 解决方案 / 应用实施 / 项目交付（FDE）',
  shortRole: 'AI 解决方案 · FDE 交付',
  ageLabel: '24 岁',
  experienceYears: '2 年经验',
  locationScope: '全国重点城市可到岗',
  availability: '一周内到岗',
  statusText: 'AVAILABLE · 全国重点城市 · 一周内到岗',

  /** 首屏核心主张（直击 FDE 核心区分度） */
  headlinePrinciple: '不止让「服务存活」，更让「业务链路可用」。',

  /** 首屏定位副文案 */
  tagline:
    '专注无自有产品的企业定制化 AI 交付：走入实体业务梳理痛点，判断哪些环节交给 AI、哪些交给确定性规则与原系统、哪些保留人工，以私有化与数据安全为底线完成立项至验收全链路落地。',

  /** SEO 与页脚精炼摘要（脱敏） */
  description:
    '孙炜烁，AI 解决方案 / 应用实施 / 项目交付（FDE），2 年经验，全国重点城市可一周内到岗。端到端交付诊所本地脱敏数据层、茶饮 AI 库存系统（13 周 93% 自动处理）、多实体健康中心预约系统及 RTX 5090 私有化知识库。',

  /** 首屏右侧「生产交付遥测面板」核心指标 — 100% 源自最新简历 */
  heroStats: [
    {
      label: '自动处理率',
      value: '93%',
      context: '茶饮 AI 库存 · 13 周真实生产数据',
      tone: 'emerald',
    },
    {
      label: '周对账耗时',
      value: '8h → 1h',
      context: '去重拦截 179 条 · 盘点误差 6%',
      tone: 'cyan',
    },
    {
      label: '越权拦截 / 召回',
      value: '10/10',
      context: 'RTX 5090 私有知识库 · 证据召回 32/32',
      tone: 'amber',
    },
    {
      label: '新增硬件成本',
      value: '¥0',
      context: '办公电脑本地脱敏路由 · LiteLLM 白名单',
      tone: 'cyan',
    },
  ] as HeroStat[],

  /** 脱敏邮箱（全站不暴露手机号） */
  emailAddress: 'sunfree2001@outlook.com',
  contactEmail: 'mailto:sunfree2001@outlook.com',
  githubUrl: 'https://github.com/Sun-rise-dev',

  socialLinks: [
    {
      name: 'GitHub',
      url: 'https://github.com/Sun-rise-dev',
      label: 'Sun-rise-dev',
    },
    {
      name: 'Email',
      url: 'mailto:sunfree2001@outlook.com',
      label: 'sunfree2001@outlook.com',
    },
  ] as SocialLink[],

  /** 个人形象照（复用仓库已有脱敏证件照） */
  profileImage: `${import.meta.env.BASE_URL}character-bg.jpg`,
  profileImagePosition: 'center 20%',

  /** 线上部署地址 */
  siteUrl: 'https://sun-rise-dev.github.io/sunny-portfolio/',
}

export default config
