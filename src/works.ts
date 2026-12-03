/**
 * 五项核心真实交付档案 — 与最新简历及真实现场成果完全对齐
 * 所有客户与公司名称严格脱敏；每个案例均包含滚动叙事三拍 + 六段式详情档案
 */
import type { PortfolioItem, WorkId } from './types'

/** 静态资源路径（兼容 GitHub Pages 相对 base） */
const img = (path: string) => `${import.meta.env.BASE_URL}${path}`

export const works: PortfolioItem[] = [
  {
    id: 'clinic-data-layer',
    kind: 'agent',
    kindLabel: '医疗旁路 AI',
    title: '某医疗诊所 · 旁路 AI 数据出口与监控层',
    industry: '医疗健康 · 存量系统改造',
    period: '2026.08 – 至今',
    role: '立项至交付端到端负责',
    summary:
      '保留原云医疗 SaaS 为唯一数据源、不自建业务库；通过官方 API 旁路只读 + 办公机本地模型脱敏路由（零新增硬件），实现自动经营周报、实时对话查数与每 2 小时异常巡检。',
    deliverables: ['旁路只读架构', '本地敏感字段脱敏', '每 2h 巡检告警'],
    proofHint: '含脱敏飞书通知物证；医疗客户生产环境不公开，面试可讲架构与路由策略',
    story: {
      chapterLabel: 'CHAPTER 01 · 旁路只读与本地脱敏',
      conflict:
        '一线员工年龄偏大、强烈抗拒换新系统；管理层远程查经营数据，每次都得让前台花 1–2 小时手工导表拼凑。',
      decision:
        '判断真正诉求是「快速取数与监控」而非推翻重建——保留原医疗 SaaS 为唯一数据源，仅在其外侧挂一层只读 AI 数据服务，并用现有办公电脑部署本地模型隔离姓名、电话与病历。',
      outcome:
        '零新增硬件上线至今持续稳定运行；每 2 小时自动巡检并推送飞书脱敏提醒，曾比对历史接诊记录在患者到店前拦下 1 次同姓误选。',
      stageStatus: 'ONLINE · 零新增硬件 · 持续运行',
      blueprintType: 'clinic-bypass',
    },
    background: {
      industry: '医疗诊所 · 存量 SaaS 旁路增强',
      scale: '客户生产环境 · 零硬件增量私有部署',
      painPoints: [
        '一线人员习惯原有医疗 SaaS，强行替换系统会引发极高的培训成本与抵触情绪',
        '管理层无法远程实时掌握经营与预约状态，依赖前台每天手工整理 1–2 小时',
        '姓名、手机号、病历属强敏感信息，严禁直接明文上传公有云大模型',
      ],
    },
    responsibilities: ['现场业务判断', '旁路只读架构设计', 'LiteLLM 路由与白名单', 'Dify 迁移与周报编排', '巡检告警与手册移交'],
    architecture: [
      { name: '原云医疗 SaaS', desc: '保留为唯一业务数据源，AI 层绝不自建冗余业务库' },
      { name: '官方 API 旁路只读', desc: '定时拉取与实时查询并行，不干扰诊所原有预约操作' },
      { name: 'LiteLLM 脱敏分流网关', desc: '姓名/电话/病历仅走本地办公机模型，脱敏字段裁剪后走云端模型' },
      { name: 'Dify 统一交互入口', desc: '自动生成分权周报（诊所审核 / 管理层查看）+ 对话式查数' },
      { name: '每 2h 巡检与飞书提醒', desc: '比对历史接诊医生自动预警异常，原 Coze 完整迁移至 Dify' },
    ],
    actions: [
      {
        step: 1,
        title: '现场止损：否决“重建系统”伪需求',
        tools: ['业务流程访谈', '角色权限盘点'],
        desc: '调研一线与管理层真实动作后，确认核心痛点在数据出口而非业务录入，锁定最小入侵的旁路方案。',
      },
      {
        step: 2,
        title: '搭建本地 + 云端混合脱敏路由',
        tools: ['LiteLLM', '本地大模型', '白名单策略'],
        desc: '利用客户现有办公电脑部署本地模型，配置字段级白名单与路由规则，实现零新增硬件投入下的数据合规。',
      },
      {
        step: 3,
        title: '从 Coze 迁移至 Dify 并接通巡检闭环',
        tools: ['Dify', '官方 API', '飞书脱敏通知'],
        desc: '统一对话查询与周报审核流程，增加每 2 小时业务巡检，比对历史记录在到店前拦下同姓误选异常。',
      },
      {
        step: 4,
        title: '验收交付与维护手册移交',
        tools: ['部署文档', '运维 SOP'],
        desc: '完成客户验收与操作手册移交，前台手工取数切换为自动周报 + 实时查询。',
      },
    ],
    metrics: [
      { label: '新增硬件成本', value: 0, suffix: ' 元', note: '复用现有办公电脑' },
      { label: '业务巡检频次', value: 2, suffix: ' 小时', note: '飞书脱敏自动告警' },
      { label: '手工取数耗时', value: '1–2h→0', note: '自动周报 + 实时查询' },
      { label: '线上防错案例', value: 1, suffix: ' 次', note: '到店前拦下同姓误选' },
    ],
    images: [
      { src: img('cases/clinic-agent/feishu-notification.png'), caption: '飞书 · 结构化脱敏业务通知（脱敏示例）', width: 1280, height: 800 },
      { src: img('cases/clinic-agent/coze-appointment-flow.png'), caption: '前期对话采集与通知编排链路（后续已迁移至 Dify）', width: 1280, height: 800 },
      { src: img('cases/clinic-agent/coze-consult-faq.png'), caption: 'FAQ 边界控制与回复规范示例', width: 1280, height: 800 },
      { src: img('cases/clinic-agent/coze-plugin-search.png'), caption: '业务查询插件调用链路（脱敏）', width: 1280, height: 800 },
    ],
    review: {
      lessons: [
        '优秀的 AI 实施不是强行换掉客户旧系统，而是在最小改动下打通最痛的数据断点',
        '必须明确区分「服务进程活着」和「业务链路真正可用」，定时巡检比事后救火更关键',
      ],
      reusable: ['存量 SaaS 旁路只读模式', 'LiteLLM 敏感字段本地/云端分流模板', '飞书脱敏巡检告警卡片'],
      scaleOutTitle: '可复用架构边界',
      scaleOutHint: '该旁路脱敏架构可直接迁移至任意拥有只读 API 且含敏感数据的存量行业 SaaS。',
      scaleOut: [
        '数据源层仅需替换 API 适配器，核心脱敏路由与周报分权机制保持不变',
        '硬件预算紧张的传统客户可直接复用内网办公机跑轻量本地模型处理 PII 字段',
        '由 Coze 平滑迁往 Dify 的经验可复用至客户私有化合规升级场景',
      ],
    },
  },
  {
    id: 'tea-ai-inventory',
    kind: 'system',
    kindLabel: 'AI + 规则系统',
    title: '某连锁茶饮 · AI 非标业务流与库存核算系统',
    industry: '零售茶饮 · 供应链数字化',
    period: '2026.07 – 至今',
    role: '立项至交付端到端负责',
    summary:
      '原收银系统封闭无接口且不可替换；改用飞书采集员工文字/图片/语音进销数据，大模型负责非标信息提取，确定性规则引擎负责配方/别名/单位换算与原料核算，写入 Supabase 并自动推送中文 PDF 周报。',
    deliverables: ['13 周真实线上数据', 'AI 与规则严格分层', '飞书 PDF 自动周报'],
    proofHint: '13 周真实线上运行数据可核验；涉及客户经营流水与配方表，采用脱敏架构展示',
    story: {
      chapterLabel: 'CHAPTER 02 · AI 提取与确定性规则划界',
      conflict:
        '原收银系统完全封闭无 API 且不能更换；门店员工报数与进货全靠非标准的聊天文字、小票照片和语音，老板每周对账要熬 8 小时。',
      decision:
        '不让大模型直接做算术和库存扣减——AI 只负责把文字/图片/语音提取成标准 JSON；商品别名映射、配方配比、单位换算与原料消耗全部交给确定性规则引擎，歧义自动转人工复核。',
      outcome:
        '连续 13 周线上真实运行：自动处理率 93%、自动去重拦截 179 条重复单据、人工盘点误差 6%，客户每周对账从 8 小时压缩至 1 小时。',
      stageStatus: 'VERIFIED · 13 周真实生产运行',
      blueprintType: 'tea-rules',
    },
    background: {
      industry: '实体茶饮 · 非标进销存与对账自动化',
      scale: '真实生产环境连续运行 13 周+',
      painPoints: [
        '原收银系统无开放接口且更换成本过高，无法直接接入 ERP',
        '门店上报形式极其非标（手写进货单照片、语音、简写别名混杂），直接人工录入耗时且易重单',
        '纯靠大模型核算库存与成本会出现幻觉误差，财务对账无法验收',
      ],
    },
    responsibilities: ['非标流程重构', '多模态提示词与提取 schema', '确定性规则与配方核算', '去重/风控监控', 'PDF 周报与长期验收'],
    architecture: [
      { name: '飞书多模态采集端', desc: '员工零门槛发送文字、小票图片与语音，贴合日常习惯' },
      { name: '大模型结构化提取层', desc: '专注非标语义解析，输出带置信度与原始凭证的结构化记录' },
      { name: '确定性规则核算引擎', desc: '严格处理商品别名、BOM 配方与单位换算，按杯数精确扣减原料与包材' },
      { name: 'Supabase 账本与风控', desc: '订单与图片去重、歧义转人工审核、盘点差额追加调整流水、负库存告警' },
      { name: '单页中文 PDF 周报', desc: '每周自动汇总原料消耗、异常拦截与盘点差异并推送飞书' },
    ],
    actions: [
      {
        step: 1,
        title: '把非标员工输入收口为飞书标准入口',
        tools: ['飞书机器人', '多模态采集'],
        desc: '不强制员工学复杂后台，允许直接拍单据或发语音，由后端统一落库留痕。',
      },
      {
        step: 2,
        title: '划清 AI 与确定性规则的职责边界',
        tools: ['LLM JSON 提取', '规则引擎', 'Supabase'],
        desc: '所有涉及配方、换算与加减账目的计算脱离 LLM，彻底杜绝核算幻觉，确保财务可对账。',
      },
      {
        step: 3,
        title: '补齐去重、人工审核与监控告警闭环',
        tools: ['幂等去重', '审核队列', '异常监控'],
        desc: '识别重复图片/重复订单并拦截，对低置信度歧义转人工确认，实时监控处理失败、积压与负库存。',
      },
      {
        step: 4,
        title: '交付单页中文 PDF 周报与 13 周持续跟踪',
        tools: ['PDF 自动化生成', '飞书推送'],
        desc: '连续追踪 13 周真实运营数据，将客户每周 8 小时的手工对账降至 1 小时。',
      },
    ],
    metrics: [
      { label: '自动处理率', value: 93, suffix: '%', note: '13 周生产实测' },
      { label: '去重拦截', value: 179, suffix: ' 条', note: '重复订单/图片防重' },
      { label: '每周对账耗时', value: '8h→1h', note: '效率提升 8 倍' },
      { label: '人工盘点误差', value: 6, suffix: '%', note: '差额自动追加流水' },
    ],
    review: {
      lessons: [
        '生产级 AI 系统的核心竞争力往往不在换更贵的模型，而在把「AI 擅长理解」与「代码擅长算账」切分干净',
        '面向中小实体门店，飞书/微信这类零学习成本入口 + 确定性防呆机制，比复杂后台更容易活下来',
      ],
      reusable: ['飞书多模态非标采集模板', 'AI 提取 + 确定性规则双层架构', '图片/单据去重与调整流水模型', '中文单页经营 PDF 周报'],
      scaleOutTitle: '跨行业复用模型',
      scaleOutHint: '凡是「原系统封闭 + 一线非标录入 + 需要精准核算对账」的线下业态均可直接复用。',
      scaleOut: [
        '餐饮、烘焙、轻零售、汽修配件均可沿用「飞书采集 → LLM 提取 → 规则 BOM 核算 → Supabase」链路',
        '歧义转人工队列保证冷启动期就能上线，随别名表沉淀逐步拉高自动处理率',
        '所有盘点误差采用不可变追加流水，天然符合财务审计追溯规范',
      ],
    },
  },
  {
    id: 'private-rag-kb',
    kind: 'agent',
    kindLabel: '私有化 RAG',
    title: '自营诊所 · 单卡内网私有化知识库与权限隔离',
    industry: '医疗健康 · 内网私有部署',
    period: '2026.06 – 至今',
    role: '方案设计、评测与部署交付',
    summary:
      '基于 RAGFlow + LiteLLM + vLLM + Dify 在现有单卡 RTX 5090 内网搭建多角色分权知识库；上线前完成 40 题人工复核评测、越权拒绝测试与三类故障演练。',
    deliverables: ['单卡 RTX 5090 私有化', '岗位权限隔离', '上线前量化评测'],
    proofHint: '内部内网系统不开放公网访问；完整评测题集口径、越权测试与故障演练记录面试可详述',
    story: {
      chapterLabel: 'CHAPTER 03 · 私有化 RAG、分权与上线前评测',
      conflict:
        '自营诊所业务文档、诊疗流程与内部规章分散；医生、前台、药房与管理层可见权限严格不同，且资料严禁出内网。',
      decision:
        '用 RAGFlow + LiteLLM + vLLM + Dify 在现有单卡 RTX 5090 完成全链路内网私有化部署；上线前拒绝拍脑袋放行，专门建立 40 题人工复核集、双账号越权测试与三类故障演练。',
      outcome:
        '40 题人工复核通过 32 题（80%），检索证据召回率 32/32（100%），跨角色越权测试 10/10 全部拒绝，上线至今稳定服务全岗日常查询。',
      stageStatus: 'VERIFIED · 10/10 越权拒绝 · 32/32 召回',
      blueprintType: 'private-rag',
    },
    background: {
      industry: '医疗自营机构 · 内网私有化 RAG 问答',
      scale: '单卡 RTX 5090 内网全栈部署 · 四类岗位角色分权',
      painPoints: [
        '业务制度、项目口径与内部文档散落各处，新人和一线查询成本高且口径不统一',
        '医疗与经营内部资料必须纯内网闭环，不能调用外部公有云问答服务',
        '不同岗位（医生 / 前台 / 药房 / 负责人）必须做到严格的数据可见边界隔离',
      ],
    },
    responsibilities: ['文档清洗与切片策略', 'RAGFlow + vLLM + LiteLLM + Dify 集成', '岗位 RBAC 权限隔离', '40 题评测集与越权验收', '故障演练与备份还原'],
    architecture: [
      { name: '文档治理与切片', desc: '按业务域与密级拆分知识库，保留原文出处便于核验' },
      { name: 'RAGFlow 检索引擎', desc: '负责混合检索与证据召回，严格绑定知识库可见范围' },
      { name: 'vLLM + LiteLLM 推理层', desc: '单卡 RTX 5090 本地托管模型，统一 OpenAI 协议路由' },
      { name: 'Dify 分权应用入口', desc: '按医生、前台、抓药、负责人四类角色分发专属问答空间' },
      { name: '评测与灾备机制', desc: '40 题评测集 + 10 组越权用例 + 3 类故障演练与备份还原脚本' },
    ],
    actions: [
      {
        step: 1,
        title: '盘点内部文档并按岗位划定密级边界',
        tools: ['文档结构化清洗', 'RBAC 矩阵'],
        desc: '梳理医生、前台、药房与管理层四类角色的问答边界，从数据源头实现知识库分库隔离。',
      },
      {
        step: 2,
        title: '单卡 RTX 5090 全栈私有化部署',
        tools: ['RAGFlow', 'vLLM', 'LiteLLM', 'Dify', 'Docker Compose'],
        desc: '在客户现有单张显卡上完成本地模型推理、向量检索与应用编排的容器化串联。',
      },
      {
        step: 3,
        title: '建立上线前量化评测与越权红队测试',
        tools: ['40 题人工复核集', '双账号越权测试'],
        desc: '逐题核对回答准确率与证据召回率（32/40 通过，32/32 证据命中），并实测 10 组跨角色越权请求全部拦截。',
      },
      {
        step: 4,
        title: '执行三类故障演练与备份还原验收',
        tools: ['故障演练', '数据备份脚本'],
        desc: '提前验证容器重启、模型服务中断与数据恢复流程，确保交付后长期可控可维护。',
      },
    ],
    metrics: [
      { label: '人工复核通过', value: 80, suffix: '%', note: '40 题通过 32 题' },
      { label: '检索证据召回', value: '32/32', note: '100% 命中出处' },
      { label: '越权测试拦截', value: '10/10', note: '双账号跨权零泄露' },
      { label: '故障演练覆盖', value: 3, suffix: ' 类', note: '含完整备份还原' },
    ],
    review: {
      lessons: [
        'RAG 能不能上线，不是看 Demo 聊两句准不准，而是看「评测题集通过率 + 证据召回率 + 越权零泄露」',
        '内网私有化交付必须把故障演练和备份还原前置到上线前，才能真正安心移交',
      ],
      reusable: ['RAGFlow + vLLM + LiteLLM + Dify Docker 编排蓝图', '分角色知识库隔离方案', '40 题上线前评测与越权验收表'],
      scaleOutTitle: '私有化知识库标准交付包',
      scaleOutHint: '适用于医疗、法务、制造、政企等有强内网隐私与角色隔离诉求的企业知识库场景。',
      scaleOut: [
        '单卡消费级/专业卡均可复用 vLLM + LiteLLM 推理底座，按显存切换量化模型规格',
        '标准化「文档分级 → 检索调优 → 越权测试 → 灾备演练」四步验收流程直接复用',
        '容器化部署脚本与维护手册可移交企业自有 IT 团队接手',
      ],
    },
  },
  {
    id: 'booking-fork',
    kind: 'system',
    kindLabel: 'B2B 系统交付',
    title: '多实体健康中心 · 预约系统 0→1 与隔离 Fork 复用',
    industry: '企业服务 / 康养 · B2B 交付',
    period: '2026.04 – 2026.07',
    role: '需求梳理、私有化交付与 Fork 复用',
    summary:
      '梳理甲方预约流程、时段容量与冲突检测规则，完成预约 H5、API、后台与对账导出 0→1 交付；随后将配置化基座独立 Fork 适配旗下另一企业实体，隔离部署并压测验收。',
    deliverables: ['0→1 预约系统', '配置驱动 Fork 隔离', '对账导出与压测'],
    proofHint: '含多组脱敏真机界面截图与完整交付流程图（客户生产环境不公开）',
    story: {
      chapterLabel: 'CHAPTER 04 · 0→1 建基座与跨实体隔离复用',
      conflict:
        '健康中心原本靠手工登记预约，极易时段冲突且结算对账困难；当客户旗下第二家企业实体需要上线时，必须做到业务规则独立、数据完全隔离。',
      decision:
        '将开放期、服务项目、时段容量与午休/周末例外全部抽离为 JSON 规则配置（schedule-config），先打磨首套 0→1 基座，再通过独立目录、独立端口与 Nginx 反代完成零干扰 Fork 复用。',
      outcome:
        '两套实体系统均按书面确认单完成并发压测、测试数据清理与对账导出验收，并沉淀为可复用的标准预约基座。',
      stageStatus: 'DELIVERED · 2 套独立实例 · 含脱敏实拍',
      blueprintType: 'booking-gallery',
    },
    background: {
      industry: '企业健康理疗 / 康养中心预约交付',
      scale: '首客户 0→1 验证 + 第二实体独立 Fork 隔离部署',
      painPoints: [
        '人工登记预约易冲突、难追溯，且按人头核销结算对账繁琐',
        '不同实体开放周期、理疗项目、时段容量与对账口径各不相同，硬编码无法复用',
        '多实体间数据与运行实例必须严格隔离，新客户变更不能影响已上线实体',
      ],
    },
    responsibilities: ['书面需求确认单', 'schedule-config 规则配置', '预约 H5 + API + 后台交付', '独立 Fork 隔离部署', '并发压测与对账验收'],
    architecture: [
      { name: '员工/用户预约 H5', desc: '自助选择理疗项目、日期与可用时段，实时冲突校验' },
      { name: 'Node.js 规则 API', desc: '由 schedule-config JSON 驱动时段容量与例外规则，避免硬编码' },
      { name: '管理后台与对账', desc: '预约查询、规则查看、明细 CSV 与按人头对账表导出' },
      { name: '独立 Fork 实例隔离', desc: 'Nginx 反代 + 独立端口与数据目录，实体间零干扰' },
    ],
    actions: [
      {
        step: 1,
        title: '起草书面需求确认单并锁死规则边界',
        tools: ['需求确认单', '容量与冲突规则表'],
        desc: '将开放期、服务项目、周末不可约、午休与容量上限形成书面确认件，作为验收对照基准。',
      },
      {
        step: 2,
        title: 'AI 辅助完成预约 H5、API 与后台 0→1 落地',
        tools: ['Node.js', 'HTML/JS', 'JSON 配置'],
        desc: '实现预约选时、冲突检测、后台管理与明细对账导出，优先保证结构简洁、易于维护。',
      },
      {
        step: 3,
        title: '抽象配置基座并 Fork 交付第二实体',
        tools: ['Nginx', '独立实例隔离'],
        desc: '复用核心基座代码，仅替换 schedule-config 与对账口径即完成另一实体的独立部署上线。',
      },
      {
        step: 4,
        title: '上线前并发压测与清理验收',
        tools: ['并发模拟', '运维文档'],
        desc: '模拟高峰并发抢号验证容量锁，彻底清理测试数据后移交账号与维护说明。',
      },
    ],
    metrics: [
      { label: '交付实体', value: 2, suffix: ' 套', note: '0→1 基座 + 独立 Fork' },
      { label: '交付模块', value: 4, suffix: ' 个', note: '预约 / API / 后台 / 对账' },
      { label: '配置化项目', value: 5, suffix: ' 类', note: 'JSON 驱动免改代码' },
      { label: '部署隔离', value: '100%', note: '独立端口与数据目录' },
    ],
    images: [
      { src: img('cases/zhongyou/1.png'), caption: '企业实体 · 员工预约端界面（脱敏）', width: 1280, height: 800 },
      { src: img('cases/zhongyou/2.png'), caption: '企业实体 · 管理后台与对账导出（脱敏）', width: 1280, height: 800 },
      { src: img('cases/kangyang/1.png'), caption: '康养实体 · 用户预约页（脱敏）', width: 1280, height: 800 },
      { src: img('cases/kangyang/2.png'), caption: '康养实体 · 预约管理后台（脱敏）', width: 1280, height: 800 },
      { src: img('cases/kangyang/3.png'), caption: '康养实体 · 规则配置与导出（脱敏）', width: 1280, height: 800 },
    ],
    deliveryFlow: {
      src: img('cases/delivery-flow.svg'),
      caption: 'B2B 系统标准交付流：书面需求确认 → 规则配置 → 开发集成 → 隔离部署 → 压测验收 → 交付移交',
      width: 1200,
      height: 400,
    },
    review: {
      lessons: [
        'B2B 交付的锚点是「书面确认单 + 配置化规则」，而不是在没有边界的情况下无限堆功能',
        '把变化项抽进配置表，第二客户的交付周期和回归风险会断崖式下降',
      ],
      reusable: ['需求确认单模板', 'schedule-config 规则引擎结构', '多实体 Fork 隔离部署清单', '按人头对账导出格式'],
      scaleOutTitle: '配置驱动与隔离复制设计',
      scaleOutHint: '新实体上线无需改动核心代码，替换配置文件并拉起独立实例即可交付。',
      scaleOut: [
        '新客户 = 新目录 + 新端口 + 新 schedule-config，代码基座 100% 复用',
        '确认单 → JSON 规则 → 并发压测 → 对账验收形成完整闭环',
        '同时交付部署脚本与脱敏运维说明，便于客户侧自行日常维护',
      ],
    },
  },
  {
    id: 'multi-store-workflow',
    kind: 'tool',
    kindLabel: '推广与工程工具',
    title: '19+ 门店 AI 工作流推广 · 本地视频与个人工程工具',
    industry: '多门店提效 · 个人定制工具链',
    period: '2025.07 – 2026.09',
    role: '工作流标准化推广 / 定制 Fork',
    summary:
      '从单店 5 人团队跑通 Dify 选题图文与复盘工作流（周产视频 2→7 条），标准化推广至 19+ 家分店；另落地单卡 RTX 5090 ComfyUI 本地视频流，并基于开源 Career-Ops / BossHunter 深度定制本地求职与复盘工作台。',
    deliverables: ['19+ 门店模板复制', 'RTX 5090 ComfyUI', '本地求职工程定制'],
    proofHint: '多门店为脱敏实战经历，个人本地工具链支持面试现场演示架构与配置，开源上游已明确署名',
    attribution: {
      name: 'Career-Ops',
      url: 'https://github.com/career-ops-hq/career-ops',
      note: '个人求职工程模块基于开源项目完成中文化画像、多平台配额控制、安全门禁与只读复盘看板定制，不宣称从零原创上游框架。',
    },
    story: {
      chapterLabel: 'CHAPTER 05 · 从 1 到 19+ 门店复制与工程自驱',
      conflict:
        '单点 Demo 跑通容易，难的是把 AI 工作流抽象成非技术一线员工也能稳定复用的标准流程；同时在个人求职中也需要一套克制风控、可复盘的本地工程工具。',
      decision:
        '在单店验证 Dify 选题与复盘流后，沉淀标准模板与操作指引向 19+ 家分店团队推广；同步搭建 RTX 5090 ComfyUI 量化本地视频流，并深度定制本地求职采集、配额与复盘看板闭环。',
      outcome:
        '单店周产完整视频由 2 条提升至 7 条并成功复制到 19+ 家分店；个人工具实现 9 城配额采集、五维校准与全手动确认零代投安全边界。',
      stageStatus: 'SCALED · 19+ 门店落地 · 本地闭环',
      blueprintType: 'multi-store',
    },
    background: {
      industry: '多门店新媒体提效 & 个人 AI 工作流工程实践',
      scale: '19+ 家分店团队推广 · RTX 5090 本地工作流 · 本地求职工具链',
      painPoints: [
        '门店一线团队人数少（3–5 人）且无技术背景，需要极低上手门槛的标准 AI 流程',
        '视频素材生产依赖外采成本高，需要单卡本地化批量生成工作流',
        '通用开源求职工具与国内平台不匹配，且存在登录态风控与状态追踪断层',
      ],
    },
    responsibilities: ['Dify 模板标准化', '19+ 门店落地培训', 'ComfyUI 量化模型选型', '开源项目定制与风控门禁', '复盘看板开发'],
    architecture: [
      { name: '单店样板验证', desc: 'Dify 串联图文/文案选题与账号投流复盘，跑出 2→7 条周产增幅' },
      { name: '19+ 门店标准分发', desc: '固化提示词模板与操作手册，让 3–5 人小团队开箱即用' },
      { name: 'ComfyUI 本地渲染流', desc: '单卡 RTX 5090 跑通 MiniMax-H3 int8 量化 + qwen-image-2.1 批量视频流' },
      { name: '本地求职与复盘工作台', desc: '分城配额采集 + 五维结构化校准 + 只读 SQLite 复盘看板，严守人工确认红线' },
    ],
    actions: [
      {
        step: 1,
        title: '一线业务沉淀后搭建单店 AI 提效样板',
        tools: ['Dify', '数据复盘智能体'],
        desc: '先在 5 人团队验证选题、文案与账号数据复盘工作流，将周产完整视频从 2 条拉升至 7 条。',
      },
      {
        step: 2,
        title: '抽离标准化模板并推广至 19+ 家分店',
        tools: ['标准化 SOP', '门店培训'],
        desc: '剥离单店偶发配置，形成标准化 Dify 模板与操作说明，协助 19+ 家门店团队顺利上手。',
      },
      {
        step: 3,
        title: '单卡 RTX 5090 选型交付 ComfyUI 视频工作流',
        tools: ['ComfyUI', 'MiniMax-H3 int8', 'qwen-image-2.1'],
        desc: '在有限单卡显存内完成量化模型选型与工作流交付，服务内部 4 人新媒体团队批量视频生产。',
      },
      {
        step: 4,
        title: '深度定制本地求职筛选与复盘看板闭环',
        tools: ['Python', 'Node.js', 'SQLite', 'React'],
        desc: '基于开源工作流定制分城配额、五维打分校准、只读复盘看板与零自动代投红线，提升日常执行效率。',
      },
    ],
    metrics: [
      { label: '推广分店', value: 19, suffix: '+ 家', note: '标准化 Dify 模板' },
      { label: '单店周产出', value: '2→7 条', note: '完整视频提效 3.5×' },
      { label: '本地视频部署', value: '1 卡', note: 'RTX 5090 int8 量化' },
      { label: '工具安全边界', value: '0 代投', note: '100% 人工确认操作' },
    ],
    review: {
      lessons: [
        '让 19+ 家非技术门店把工具用起来，关键不是炫技，而是把操作步数压到最少、把文档写成人话',
        '开源定制的价值在于诚实署名上游，把精力花在贴合真实场景的配额控制、风控边界与数据闭环上',
      ],
      reusable: ['多门店 Dify 标准化分发清单', '单卡显存量化选型方法', '只读复盘看板与人工确认门禁设计'],
      scaleOutTitle: '推广与工程自驱边界',
      scaleOutHint: '分店推广属真实过往任职经历，个人工具属自用定制项目，两类边界均如实区分。',
      scaleOut: [
        '「单点跑通 → 抽象模板 → 多站点推广」节奏可直接迁移至 B 端企业客户多部门 Rollout',
        '具备用工程工具解决自身真实工作流痛点的习惯，能快速定位接口、数据库与前端交互问题',
        '始终严守不夸大、不冒认上游源码、不绕过安全边界的职业底线',
      ],
    },
  },
]

/** 全部作品 id（路由白名单由此派生） */
export const WORK_IDS: readonly WorkId[] = works.map((w) => w.id)

export function getWork(id: string): PortfolioItem | undefined {
  return works.find((w) => w.id === id)
}

/** @deprecated 兼容旧 import 名 */
export const cases = works
export const featuredCases = works
export const archiveCases: PortfolioItem[] = []
