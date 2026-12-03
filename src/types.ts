/**
 * 作品集核心类型定义 — 滚动叙事案例、方法论步骤与路由锚点
 */

/** 页面两态：滚动叙事主页 / 完整交付档案详情页 */
export type PageId = 'home' | 'case'

/** 主页章节锚点（招聘阅读路径：封面 → 滚动叙事案例 → 交付方法 → 实操边界 → 联系） */
export type SectionId = 'hero' | 'works' | 'methodology' | 'about' | 'contact'

/** 作品分类 */
export type WorkKind = 'system' | 'agent' | 'tool'

/** 五项核心作品唯一标识（与最新生产交付履历完全对齐） */
export type WorkId =
  | 'clinic-data-layer'
  | 'tea-ai-inventory'
  | 'private-rag-kb'
  | 'booking-fork'
  | 'multi-store-workflow'

/** @deprecated 兼容旧命名，等同 WorkId */
export type CaseId = WorkId

/** 脱敏物证截图 */
export interface WorkImage {
  src: string
  caption: string
  /** 显式宽高，降低 CLS 布局偏移 */
  width?: number
  height?: number
}

/** 量化成果指标 */
export interface Metric {
  label: string
  value: number | string
  prefix?: string
  suffix?: string
  note?: string
}

/** 方案架构节点 */
export interface ArchNode {
  name: string
  desc: string
}

/** 关键交付动作步骤 */
export interface WorkAction {
  step: number
  title: string
  tools: string[]
  desc: string
}

/** 开源二次开发或定制项目的上游署名 */
export interface WorkAttribution {
  name: string
  url: string
  note: string
}

/** 滚动叙事核心三拍：现场困境 → 架构取舍 → 线上验收 */
export interface StoryBeats {
  /** 章节眉标（例如 01 · 医疗旁路与本地脱敏） */
  chapterLabel: string
  /** 现场最真实的问题冲突 */
  conflict: string
  /** 最关键的架构与取舍判断 */
  decision: string
  /** 一句话可核验线上结果 */
  outcome: string
  /** 右侧固定舞台的状态标签（例如 持续运行中 · 零新增硬件） */
  stageStatus: string
  /** 右侧舞台的蓝图类型标识 */
  blueprintType: 'clinic-bypass' | 'tea-rules' | 'private-rag' | 'booking-gallery' | 'multi-store'
}

/** 统一作品交付档案（同时驱动滚动叙事主页与六段式详情页） */
export interface PortfolioItem {
  id: WorkId
  kind: WorkKind
  /** 列表与舞台短分类标签 */
  kindLabel: string
  title: string
  industry: string
  period: string
  role: string
  /** 一句话交付摘要 */
  summary: string
  /** 核心交付物标签 */
  deliverables: string[]
  /** 可验证方式与隐私脱敏说明 */
  proofHint: string
  /** 滚动叙事专属剧本字段 */
  story: StoryBeats
  /** 涉及开源项目定制时的上游署名 */
  attribution?: WorkAttribution
  background: {
    industry: string
    scale: string
    painPoints: string[]
  }
  responsibilities: string[]
  architecture: ArchNode[]
  actions: WorkAction[]
  metrics: Metric[]
  images?: WorkImage[]
  deliveryFlow?: WorkImage
  review: {
    lessons: string[]
    reusable: string[]
    scaleOut: string[]
    scaleOutTitle?: string
    scaleOutHint?: string
  }
}

/** @deprecated 兼容旧 Case 命名 */
export type Case = PortfolioItem
export type CaseImage = WorkImage
export type CaseAction = WorkAction

/** 交付方法论步骤 */
export interface MethodStep {
  step: number
  title: string
  /** 工程化短句原则 */
  principle: string
  definition: string
  points: string[]
  relatedCase?: WorkId
}

/** 实操经历时间线条目 */
export interface ExperienceEntry {
  period: string
  organization: string
  role: string
  badge: string
  summary: string
  highlights: string[]
}

/** 工程能力账本分组 */
export interface CapabilityGroup {
  code: string
  title: string
  items: string[]
  note: string
}
