/**
 * 交付方法论数据 — 从现场需求判断到多站点复制的六步工程纪律
 */
import type { MethodStep } from './types'

/** 现场 AI 交付六步法：每一条均对应真实生产项目案例 */
export const methodology: MethodStep[] = [
  {
    step: 1,
    title: '现场判断与最小入侵',
    principle: '先问「要不要换系统」，再决定「在哪里加 AI」',
    definition: '深入甲方一线盘点角色、流程与抵触成本，优先通过只读旁路或低门槛入口解决最痛的断点，绝不为了上 AI 强行推翻客户原系统。',
    points: ['书面确认开放范围、验收口径与例外规则，避免交付扯皮', '尽量保留一线原有系统与操作习惯，把切换摩擦降到最低'],
    relatedCase: 'clinic-data-layer',
  },
  {
    step: 2,
    title: 'AI 与确定性规则划界',
    principle: '让大模型处理非标语义，让确定性代码守住账目精度',
    definition: '明确哪些环节交给 LLM 理解提取、哪些交给确定性规则引擎做配方换算与冲突校验、哪些保留人工审核兜底。',
    points: ['商品别名、BOM 配方与单位换算绝不依赖大模型心算', '低置信度歧义与异常单据自动转入人工复核队列'],
    relatedCase: 'tea-ai-inventory',
  },
  {
    step: 3,
    title: '数据隔离与零冗余部署',
    principle: '敏感字段不离本地，算力选型贴合客户真实预算',
    definition: '通过 LiteLLM 路由白名单、本地量化模型与内网 RBAC 知识库分权，在零新增硬件或单卡环境下守住数据合规红线。',
    points: ['姓名、电话、病历等 PII 字段强制走本地模型处理', '多实体项目采用独立目录、独立端口与 Nginx 隔离部署'],
    relatedCase: 'private-rag-kb',
  },
  {
    step: 4,
    title: '上线前量化评测与红队测试',
    principle: '绝不靠“试聊两句挺准”就把系统交到客户手里',
    definition: '上线前必须建立人工复核题集、检索证据召回率核对、跨角色越权测试以及并发压测，用真实通过率决定能否放行。',
    points: ['40 题业务复核集 + 检索证据出处逐条核验', '双账号跨权测试 10/10 拒绝 + 高峰并发预约冲突压测'],
    relatedCase: 'private-rag-kb',
  },
  {
    step: 5,
    title: '区分「服务存活」与「业务链路可用」',
    principle: '把巡检、去重、告警与故障演练做成交付标配',
    definition: '容器没挂不代表业务没坏——补齐定时巡检、重复提交拦截、负库存/待审积压监控与故障恢复演练，移交可读可执行的维护手册。',
    points: ['每 2 小时业务巡检 + 飞书脱敏告警，把错漏拦在发生之前', '上线前完成三类故障演练与备份还原验证，移交维护手册'],
    relatedCase: 'clinic-data-layer',
  },
  {
    step: 6,
    title: '配置抽象与多站点标准化复制',
    principle: '1 个标杆跑通之后，把变化抽进配置，把基座复用到 N 个现场',
    definition: '把首站点验证过的规则、提示词模板与导出结构抽离成配置文件与操作指南，让第二个实体或十余家门店低风险快速复用。',
    points: [
      '健康中心预约基座通过 schedule-config 独立 Fork 复用至新实体',
      '新媒体 Dify 工作流从单店 5 人样板标准化推广至 19+ 家分店',
    ],
    relatedCase: 'booking-fork',
  },
]
