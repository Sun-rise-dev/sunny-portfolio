/**
 * FDE 核心能力矩阵、边界决策模型、技术栈分层、开源工程与脱敏履历数据
 * 所有文本严格遵守脱敏规则：不含真实雇主/客户公司简称，不含个人手机号
 */
import type {
  CapabilityPillar,
  DecisionLayer,
  EducationInfo,
  ExperienceItem,
  OpenSourceItem,
  TechLayer,
} from './types'

/** FDE 架构核心决策观：明确把任务切到最稳的层 */
export const decisionMatrix: DecisionLayer[] = [
  {
    code: 'LAYER 01',
    layer: '保留原系统',
    principle: '不强推换系统，旁路叠加价值',
    examples: ['保留 ABC 云医疗 SaaS 为唯一数据源', '保留茶饮原收银机与一线操作习惯'],
    tone: 'neutral',
  },
  {
    code: 'LAYER 02',
    layer: 'AI 能力层',
    principle: '只做理解、提取、生成与语义检索',
    examples: ['飞书文字/图片/语音非标输入结构化', 'Dify 对话查数与 RAGFlow 证据问答'],
    tone: 'cyan',
  },
  {
    code: 'LAYER 03',
    layer: '确定性规则',
    principle: '计算、权限与校验绝不交给模型猜',
    examples: ['茶饮别名/配方/单位换算与原料扣减', 'LiteLLM 隐私路由白名单与预约冲突检测'],
    tone: 'emerald',
  },
  {
    code: 'LAYER 04',
    layer: '人工与风控',
    principle: '歧义转审、异常拦截、演练兜底',
    examples: ['茶饮歧义入审与 179 条重复拦截', '2h 巡检拦下同姓误选 + 10/10 越权拒绝'],
    tone: 'amber',
  },
]

/** 五大核心能力（严格对应新简历） */
export const capabilityPillars: CapabilityPillar[] = [
  {
    index: '01',
    title: '业务需求分析',
    enTitle: 'DISCOVERY & PRESALES',
    summary: '面向甲方业务方梳理角色、流程、数据流转与痛点，将模糊诉求转化为可执行方案。',
    points: [
      '售前协助销售输出专业技术方案与落地边界说明',
      '新闻学背景加持，擅长把复杂架构讲成一线使用者看得懂的操作流程',
    ],
    relatedWork: 'clinic-data-monitor',
  },
  {
    index: '02',
    title: '方案设计与边界判断',
    enTitle: 'SOLUTION ARCHITECTURE',
    summary: '面向无自有产品的定制场景，系统性切分 AI、确定性规则、原系统与人工的职责边界。',
    points: [
      '优先验证真实核心痛点，避免为了用 AI 而推翻客户成熟业务系统',
      '将「AI 提取 + 确定性规则核算」固化为可验证的业务流程',
    ],
    relatedWork: 'tea-ai-inventory',
  },
  {
    index: '03',
    title: '数据安全与风险控制',
    enTitle: 'PRIVACY & GUARDRAILS',
    summary: '以数据权限隔离、敏感信息本地化处理、人工复核与异常校验作为交付底线。',
    points: [
      '零新增硬件实现敏感字段本地路由，非敏字段裁剪后调用云端模型',
      '上线前落实评测集复核、跨岗越权测试、去重拦截与负库存监控',
    ],
    relatedWork: 'clinic-private-rag',
  },
  {
    index: '04',
    title: 'AI 全栈技术集成',
    enTitle: 'AI STACK INTEGRATION',
    summary: '熟练串联开源 AI 引擎、本地推理框架与企业现有办公/数据底座并完成容器化交付。',
    points: [
      'Dify、RAGFlow、LiteLLM、vLLM、ComfyUI 与本地模型量化部署',
      '官方 API 旁路、飞书多模态与告警、Supabase 及 Docker Compose 编排',
    ],
    relatedWork: 'clinic-private-rag',
  },
  {
    index: '05',
    title: '端到端项目交付',
    enTitle: 'END-TO-END DELIVERY',
    summary: '立项至客户验收全流程负责，用 AI 辅助开发与排障，清晰区分「服务存活」与「业务链路可用」。',
    points: [
      '覆盖调研、选型、开发部署、故障演练、客户验收与维护手册移交',
      '移交后由客户日常自维护，仅在重大异常时介入支持',
    ],
    relatedWork: 'wellness-booking',
  },
]

/** 技术栈分层图谱 */
export const techStackLayers: TechLayer[] = [
  {
    category: '应用与工作流编排',
    enLabel: 'ORCHESTRATION',
    items: ['Dify', 'ComfyUI', 'Prompt Engineering', 'Agent Workflow', 'PDF 自动周报'],
  },
  {
    category: '检索、网关与本地推理',
    enLabel: 'RAG & INFERENCE',
    items: ['RAGFlow', 'LiteLLM', 'vLLM', '本地大模型部署', 'MiniMax-H3 int8', 'qwen-image-2.1'],
  },
  {
    category: '数据底座与业务集成',
    enLabel: 'DATA & INTEGRATION',
    items: ['Supabase', '飞书开放平台', '官方 API 旁路只读', 'Node.js', '确定性规则引擎'],
  },
  {
    category: '私有化交付与运维',
    enLabel: 'DELIVERY & OPS',
    items: ['Docker Compose', 'RTX 5090 单机部署', 'RBAC 权限隔离', '故障演练与备份还原', 'AI 辅助开发排障'],
  },
]

/** 开源与工程工具小板块（辅助证明代码落地与安全风控意识） */
export const openSourceProjects: OpenSourceItem[] = [
  {
    id: 'skill-guard',
    name: 'skill-guard',
    badge: '开源原创 · MIT · 零依赖',
    tagline: 'AI Agent Skills / Cursor Rules / MCP 配置静态安全审计与权限清单生成器',
    description:
      '针对 Claude Code、Cursor、Codex、Antigravity 等 Agent 生态中第三方 SKILL.md 与 MCP 配置的供应链风险，100% 本地零联网静态扫描潜在数据外传、管道远程执行（curl | bash）、安全分类器绕过与敏感凭证访问，并输出清晰权限清单。',
    highlights: [
      '零外部依赖、零 API Key、100% 本地运行（毫秒级完成扫描）',
      '内置 11 条安全审计规则（网络外传 / 远程执行 / 绕过诱导 / 凭证读取）',
      '支持 GitHub Actions PR 拦截与自定义 `.skillguardrc.json` 白名单',
    ],
    tech: ['Node.js', '零依赖静态分析', 'MCP / Agent 安全', 'GitHub Actions'],
    repoUrl: 'https://github.com/Sun-rise-dev/skill-guard',
    cliSnippet: 'npx github:Sun-rise-dev/skill-guard --global',
  },
  {
    id: 'career-ops-cn',
    name: 'Career-Ops 中文定制工作台',
    badge: '开源定制 Fork · 工作流安全门禁',
    tagline: '面向中文 AI 实施 / FDE 求职场景的本地工作流整合与四平台浏览安全门禁',
    description:
      '基于开源 Career-Ops 进行个人化中文改造，以统一事实源驱动岗位职责匹配、评估报告与投递追踪；并针对登录态招聘平台开发分站限额、随机间隔、验证码熔断与「系统永不代投」安全门禁。',
    highlights: [
      '用户层画像与上游系统解耦，支持持续同步上游更新',
      '内置四平台分站限额、4–8 秒节奏控制与验证码自动熔断',
      '坚持人工最终确认提交，自动化仅用于降噪与结构化评估',
    ],
    tech: ['YAML / Markdown', 'Node.js', 'Agent Skills', '安全熔断门禁'],
    repoUrl: 'https://github.com/Sun-rise-dev/career-ops',
    attribution: {
      name: 'career-ops-hq/career-ops',
      url: 'https://github.com/career-ops-hq/career-ops',
      note: '明确署名上游开源项目，本人贡献聚焦于中文求职画像定制、职责边界配置与四平台登录态安全门禁。',
    },
  },
]

/** 工作履历时间线（全脱敏） */
export const experiences: ExperienceItem[] = [
  {
    period: '2026.03 – 至今',
    companyLabel: '某 AI 技术服务商',
    companyType: 'ToB 定制私有化交付 + 内部提效',
    role: 'AI 实施顾问 / 项目交付',
    scope: '面向外部甲方大客户旗下多业态实体（3 家健康中心、1 家诊所、1 家茶饮）提供无自有产品的 AI 定制化私有部署交付；同时负责公司内部自营业务提效项目。',
    highlights: [
      '售前协助销售输出专业技术支撑与可行性边界，降低需求偏差与交付返工',
      '立项至验收端到端负责调研、方案设计、模型与架构选型、测试验收与文档移交',
      '坚持尽量保留原系统与一线操作习惯，移交维护手册由客户自行日常维护，仅重大问题兜底支持',
    ],
    metrics: ['5 家外部实体交付', '3 客户 + 2 内部项目', '立项至验收端到端负责'],
  },
  {
    period: '2025.07 – 2026.01',
    companyLabel: '某汽车饰品企业',
    companyType: '内容生产工作流与数据复盘',
    role: '团队管理提效专员',
    scope: '面向 5 人内容与投流团队，基于 Dify 搭建图片、文案选题工作流与数据复盘智能体，打通内容生产到投流复盘的提效闭环。',
    highlights: [
      '用 Dify 梳理并落地图文与文案选题标准化工作流，减少重复人工整理耗时',
      '搭建数据复盘智能体，同步完成投流数据与账号数据的周期性复盘优化',
      '助力 5 人团队每周完整产出视频从 2 条提升至 7 条（+250%）',
    ],
    metrics: ['周完整视频 2 → 7 条', '5 人团队 Dify 工作流', '投流 + 账号数据复盘'],
  },
]

/** 教育背景（对齐简历） */
export const education: EducationInfo = {
  period: '2021.09 – 2025.06',
  school: '河北传媒学院',
  major: '新闻学',
  degree: '本科',
  gpa: 'GPA 3.82 / 4.0（专业前 3%）',
  honors: ['校级优秀学生一等奖'],
  fdenote: '新闻学背景带来的核心 FDE 优势：擅长访谈业务一线、提炼关键事实，并把复杂技术方案讲成使用者看得懂的操作流程与维护手册。',
}
