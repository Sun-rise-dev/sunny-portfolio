/**
 * 站点品牌、求职定位与实操履历唯一数据源
 * 所有对外展示均严格脱敏、100% 对齐真实交付事实，不夸大职级与数据
 */
import type { CapabilityGroup, ExperienceEntry } from './types'

const config = {
  /** 对外真名 */
  realName: '孙炜烁',

  name: 'Sunny',

  initials: '孙',

  siteTitle: '孙炜烁 | AI 解决方案 · 应用实施与项目交付（FDE）',

  brandName: 'SUNNY · FIELD ARCHIVE',

  brandSub: 'AI 交付档案',

  /** 目标岗位定位 */
  title: 'AI 解决方案 · 应用实施与项目交付（FDE）',

  /** 真实经验定位（2024.11 实习入职转正至今） */
  level: 'FDE / 端到端交付',

  city: '全国重点城市可到岗',

  salary: '一周内到岗',

  availability: '一周内到岗',

  tagline: '面向无自有产品的真实甲方现场，区分「服务存活」与「业务链路可用」——把 AI、确定性规则与私有化部署做成客户长期在用的系统。',

  description:
    '专注面向甲方真实业务现场的 AI 定制化私有部署与端到端交付：擅长业务需求拆解、AI 与确定性规则边界设计、敏感数据本地脱敏路由与上线前量化评测，多个线上系统持续稳定运行。',

  statusText: '在看机会 · 2026 Q4',

  serialLabel: 'FIELD ARCHIVE · N° 05',

  emailAddress: 'sunfree2001@outlook.com',

  contactEmail: 'mailto:sunfree2001@outlook.com',

  /** 首屏核心事实指标条（全部来自真实线上项目验收数据） */
  heroMetrics: [
    { value: 93, suffix: '%', label: '茶饮库存自动处理率', note: '13 周持续运行实测' },
    { value: 8, suffix: 'h→1h', label: '客户每周对账耗时', note: '去重拦截 179 条异常' },
    { value: 10, suffix: '/10', label: '内网知识库越权拦截', note: '检索证据召回 32/32' },
    { value: 19, suffix: '+', label: '门店 AI 工作流复制', note: '单店周产视频 2→7 条' },
  ],

  /** 滚动叙事核心技术标签 */
  tags: [
    'Dify',
    'RAGFlow',
    'LiteLLM',
    'vLLM',
    'Docker Compose',
    'Supabase',
    '飞书开放平台',
    '本地大模型脱敏路由',
    '确定性规则引擎',
    '私有化验收与巡检',
  ],

  /** 四象限工程能力账本（取代空泛的进度条与抽象自评） */
  capabilityGroups: [
    {
      code: '01 / ORCHESTRATION',
      title: 'AI 编排与私有模型层',
      items: ['Dify 工作流与智能体', 'RAGFlow 知识库与分权', 'LiteLLM 混合路由与白名单', 'vLLM 本地模型部署', 'ComfyUI 量化工作流'],
      note: '区分敏感字段本地推理与通用字段云端裁剪调用，平衡隐私、精度与硬件成本。',
    },
    {
      code: '02 / INTEGRATION',
      title: '业务集成与数据链路',
      items: ['存量 SaaS 官方 API 旁路只读', '飞书文字/图片/语音采集', 'Supabase 数据建模与流水账', 'Node.js / H5 预约与后台', '单页中文 PDF 自动周报'],
      note: '尽量保留甲方原系统与一线员工操作习惯，降低组织切换阻力。',
    },
    {
      code: '03 / RELIABILITY',
      title: '风控、评测与部署运维',
      items: ['AI 提取 + 确定性规则分层', '歧义转人工审核与去重校验', '上线前人工评测集与越权测试', 'Docker Compose / Nginx 隔离部署', '定时巡检、故障演练与备份还原'],
      note: '上线前完成真实业务题集复核、越权测试与异常告警，确保业务链路真正可用。',
    },
    {
      code: '04 / DELIVERY',
      title: '现场调研与端到端交付',
      items: ['甲方流程与角色痛点梳理', '售前协助输出可执行技术方案', '书面确认单与验收口径对齐', '面向非技术用户的维护手册移交', '单店样板抽象与多门店推广'],
      note: '新闻学本科背景带来的沟通优势：把复杂架构讲成一线人员看得懂的操作规范。',
    },
  ] satisfies CapabilityGroup[],

  /** 真实时间线（脱敏公司名，清晰交代实习转正晋升与甲方交付路径） */
  experiences: [
    {
      period: '2026.03 – 至今',
      organization: '某 AI 技术服务商',
      role: 'AI 实施顾问 / 项目交付（FDE）',
      badge: '甲方定制交付',
      summary: '面向外部大客户旗下多业态实体提供无自有产品的 AI 定制私有化交付，并负责公司内部自营业务提效系统落地。',
      highlights: [
        '售前协助销售完成技术可行性判断与方案输出，立项后独立负责调研、架构选型、部署验收与手册移交',
        '端到端上线诊所旁路数据服务、茶饮 AI 库存系统、多实体预约系统与单卡 RTX 5090 内网知识库',
      ],
    },
    {
      period: '2024.11 – 2026.01',
      organization: '某连锁汽车服务品牌',
      role: '一线实习 → 团队管理提效专员',
      badge: '实习转正晋升',
      summary: '前 5 个月扎根一线业务运营，因表现获老板提拔转正进入管理岗并负责新媒体 AI 工作流提效与多门店复制。',
      highlights: [
        '用 Dify 跑通单店 5 人团队选题、图文与数据复盘智能体，周产完整视频由 2 条提升至 7 条',
        '将验证后的工作流抽象为标准化模板，复制推广至旗下 19+ 家连锁分店团队落地使用',
      ],
    },
    {
      period: '2021.09 – 2025.06',
      organization: '河北传媒学院',
      role: '新闻学（本科）',
      badge: 'GPA 3.82/4 · 前 3%',
      summary: '校级优秀学生一等奖；训练出结构化访谈、复杂信息降维表达与撰写可执行操作文档的核心能力。',
      highlights: [
        '能直接与非技术甲方负责人、前台、门店员工高效对齐真实诉求，减少需求返工',
      ],
    },
  ] satisfies ExperienceEntry[],

  socialLinks: [
    { name: 'GitHub', url: 'https://github.com/Sun-rise-dev' },
    { name: 'Email', url: 'mailto:sunfree2001@outlook.com' },
  ],

  /** 求职意向摘要（用于统一展示与测试断言） */
  get jobIntent() {
    return [this.title, this.level, this.city, this.availability]
  },

  /** 真实职责边界声明 */
  boundaryStatement:
    '擅长业务需求拆解、方案选型、AI 集成配置、私有化部署与验收交付；能借助 AI 辅助完成脚本开发与线上排障，不夸大底层算法或大型高并发后端研发背景，也不对纯销售获客指标负责。',

  ctaText: '邮件联系 ↗',

  backgroundImage: `${import.meta.env.BASE_URL}character-bg.jpg`,
  backgroundPosition: 'center 22%',

  siteUrl: 'https://sun-rise-dev.github.io/sunny-portfolio/',
}

export type SocialLink = { name: string; url: string }

export default config
