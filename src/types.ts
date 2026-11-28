/**
 * 站点核心类型定义 — 覆盖 FDE 交付案例、边界切分、能力矩阵、开源工具与脱敏履历
 */

/** 页面两态：主页控制台 / 交付档案详情 */
export type PageId = 'home' | 'case'

/** 主页章节锚点（FDE 招聘判断路径） */
export type SectionId =
  | 'hero'
  | 'works'
  | 'capabilities'
  | 'opensource'
  | 'experience'
  | 'contact'

/** 交付项目分类：外部客户项目 / 公司内部自营项目 */
export type WorkCategory = 'client' | 'internal'

/** 交付项目运行状态 */
export type WorkStatus = '生产持续运行' | '已验收交付'

/** 五项新简历核心交付项目唯一标识 */
export type WorkId =
  | 'clinic-data-monitor'
  | 'tea-ai-inventory'
  | 'wellness-booking'
  | 'clinic-private-rag'
  | 'comfyui-video-workflow'

/** 兼容旧类型名，方便路由与组件复用 */
export type CaseId = WorkId

/** 脱敏物证截图 */
export interface WorkImage {
  src: string
  caption: string
  /** 显式宽高，降低布局偏移（CLS） */
  width?: number
  height?: number
}

/** 量化验收指标（支持数字与对比字符串） */
export interface Metric {
  label: string
  value: number | string
  prefix?: string
  suffix?: string
  note?: string
  /** 视觉语义强调：青色技术项 / 琥珀风控项 / 绿色生产验收项 */
  tone?: 'cyan' | 'amber' | 'emerald'
}

/** 系统架构节点说明 */
export interface ArchNode {
  name: string
  desc: string
  /** 节点所属系统层级，用于高亮区分隐私边界与 AI 层 */
  layer?: 'legacy' | 'local' | 'ai' | 'rule' | 'human'
}

/** 职责与系统边界切分项（凸显 AI vs 规则 vs 原系统 vs 人工判断力） */
export interface BoundaryItem {
  layer: '原系统' | '本地隐私层' | 'AI 能力层' | '确定性规则' | '人工与风控'
  responsibility: string
}

/** 核心工程动作步骤 */
export interface WorkAction {
  step: number
  title: string
  tools: string[]
  desc: string
}

/** 统一交付项目档案（FDE 完整叙事模型） */
export interface PortfolioItem {
  id: WorkId
  category: WorkCategory
  /** 列表与卡片短标签 */
  categoryLabel: string
  status: WorkStatus
  /** 是否在首页以旗舰双栏卡片突出展示 */
  featured?: boolean
  title: string
  shortTitle: string
  industry: string
  period: string
  role: string
  /** 卡片一句话核心摘要 */
  summary: string
  /** 卡片内直观展示的 3–4 个核心技术标签 */
  stack: string[]
  /** 交付物关键词 */
  deliverables: string[]
  /** 物证与可演示边界说明 */
  proofHint: string
  background: {
    industry: string
    scale: string
    /** 关键业务判断（为什么不推翻重写或为什么选此架构） */
    judgment: string
    painPoints: string[]
  }
  responsibilities: string[]
  /** AI / 确定性规则 / 原系统 / 本地隐私 / 人工边界切分 */
  boundarySplit: BoundaryItem[]
  architecture: ArchNode[]
  actions: WorkAction[]
  /** 风控、安全隔离、评测与演练清单 */
  safeguards: string[]
  metrics: Metric[]
  images?: WorkImage[]
  review: {
    lessons: string[]
    reusable: string[]
    scaleOutTitle: string
    scaleOutHint?: string
    scaleOut: string[]
  }
}

/** 兼容旧 Case 别名 */
export type Case = PortfolioItem

/** 核心能力模块（对齐简历五大核心能力） */
export interface CapabilityPillar {
  index: string
  title: string
  enTitle: string
  summary: string
  points: string[]
  relatedWork: WorkId
}

/** FDE 决策边界层（首页方法论核心展示） */
export interface DecisionLayer {
  code: string
  layer: string
  principle: string
  examples: string[]
  tone: 'cyan' | 'amber' | 'emerald' | 'neutral'
}

/** 技术栈分层图谱 */
export interface TechLayer {
  category: string
  enLabel: string
  items: string[]
}

/** 开源与工程工具项目 */
export interface OpenSourceItem {
  id: string
  name: string
  badge: string
  tagline: string
  description: string
  highlights: string[]
  tech: string[]
  repoUrl: string
  /** 终端示例命令或演示摘要 */
  cliSnippet?: string
  /** 若基于上游开源项目二次定制，必须显式署名 */
  attribution?: {
    name: string
    url: string
    note: string
  }
}

/** 工作履历条目（全脱敏） */
export interface ExperienceItem {
  period: string
  companyLabel: string
  companyType: string
  role: string
  scope: string
  highlights: string[]
  metrics: string[]
}

/** 教育背景 */
export interface EducationInfo {
  period: string
  school: string
  major: string
  degree: string
  gpa: string
  honors: string[]
  fdenote: string
}
