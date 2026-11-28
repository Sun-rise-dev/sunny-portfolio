/**
 * 五项生产交付核心作品数据 — 严格 1:1 对齐 2026-11 最新简历
 * 包含 3 项外部客户项目 + 2 项公司内部自营项目；所有客户与公司名称严格脱敏
 */
import type { PortfolioItem, WorkId } from './types'

/** 静态资源路径拼接（兼容 GitHub Pages 相对 base） */
const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`

export const works: PortfolioItem[] = [
  {
    id: 'clinic-data-monitor',
    category: 'client',
    categoryLabel: '客户项目',
    status: '生产持续运行',
    featured: true,
    title: '某诊所业务系统数据出口与监控层',
    shortTitle: '诊所数据出口与监控层',
    industry: '医疗健康 · 外部大客户实体',
    period: '2026.08 – 至今',
    role: '立项至交付端到端负责',
    summary:
      '不替换原有 ABC 云医疗 SaaS 与前台操作习惯，通过官方 API 旁路只读叠加 AI 数据服务层；利用客户现有办公电脑零新增硬件部署本地模型，以 LiteLLM 实现敏感病历本地处理与云端脱敏裁剪路由，自动生成周报并每 2 小时巡检告警。',
    stack: ['Dify', 'LiteLLM', '本地大模型', '官方 API 旁路', '飞书脱敏通知', 'Docker Compose'],
    deliverables: ['旁路只读数据层', '零硬件本地隐私路由', '自动周报 + 实时查询', '部署维护手册'],
    proofHint: '客户内网医疗数据严格保密，此处通过脱敏系统蓝图与边界切分呈现架构，面试可深入拆解路由与巡检机制。',
    background: {
      industry: '线下医疗诊所 · 经营数据分析与异常巡检',
      scale: '客户 3 人高频使用 · 上线至今持续稳定运行',
      judgment:
        '一线员工年龄偏大、强烈抗拒换新系统；负责人远程获取经营数据需前台手工整理 1–2 小时。判断真正需求是「低摩擦获取经营报告与异常预警」而非重建业务系统，因此保留原 SaaS 为唯一数据源，仅叠加旁路 AI 数据服务层。',
      painPoints: [
        '诊所前台习惯原 ABC 云医疗系统，强推新系统会导致极高落地阻力',
        '管理层远程看数需前台人工导出拼表，每次耗时 1–2 小时且滞后',
        '患者姓名、电话、病历属于高度敏感医疗数据，严禁直接出境调用公有云大模型',
        '客户无预算采购独立 GPU 服务器，需要在现有办公硬件条件下落地',
      ],
    },
    responsibilities: [
      '业务调研与范围界定',
      '旁路只读架构设计',
      '本地模型 + LiteLLM 隐私路由',
      'Coze 迁移至 Dify',
      '2h 异常巡检与飞书脱敏提醒',
      '客户验收与维护手册移交',
    ],
    boundarySplit: [
      { layer: '原系统', responsibility: 'ABC 云医疗 SaaS 保持为唯一业务数据源，完整保留原有挂号、预约与病历录入流程' },
      { layer: '本地隐私层', responsibility: '现有办公电脑运行本地大模型，LiteLLM 路由白名单确保姓名、电话、病历仅在本地处理' },
      { layer: 'AI 能力层', responsibility: '非敏感经营字段裁剪后调云端模型；Dify 统一入口承接对话实时调用 API 查询与自动周报草拟' },
      { layer: '确定性规则', responsibility: '官方 API 旁路只读拉取、字段脱敏裁剪白名单、每 2 小时定时巡检与历史医生比对校验' },
      { layer: '人工与风控', responsibility: '周报由诊所审核后分权供管理层查看；飞书脱敏告警触发人工到店前复核纠正' },
    ],
    architecture: [
      { name: 'ABC 云医疗 SaaS', desc: '唯一业务数据源，不自建业务库、不改动原预约方式', layer: 'legacy' },
      { name: '官方 API 旁路只读', desc: '只读拉取经营与排班数据，杜绝写脏业务主库风险', layer: 'rule' },
      { name: 'LiteLLM 隐私网关', desc: '路由白名单分流：敏感字段留本地办公 PC，裁剪统计走云端', layer: 'local' },
      { name: 'Dify 统一业务入口', desc: '自动周报生成（诊所审核 / 管理层分权）+ 对话实时 API 查数', layer: 'ai' },
      { name: '2h 巡检与飞书告警', desc: '历史医生比对异常监测，脱敏消息推送至飞书群', layer: 'human' },
    ],
    actions: [
      {
        step: 1,
        title: '明确旁路只读边界，零侵入保留原系统',
        tools: ['业务调研', '官方 API'],
        desc: '确立原 ABC 云医疗系统为唯一数据源，AI 层不自建重复业务库，所有取数走官方 API 旁路只读，彻底消除前台换系统阻力。',
      },
      {
        step: 2,
        title: '零新增硬件搭建本地 + 云端混合隐私路由',
        tools: ['本地大模型', 'LiteLLM'],
        desc: '复用客户现有办公电脑部署本地模型，通过 LiteLLM 配置路由策略与字段白名单：姓名、电话、病历仅本地处理，脱敏裁剪后的经营字段再调用云端模型。',
      },
      {
        step: 3,
        title: '由 Coze 迁移至 Dify，构建周报与对话查数入口',
        tools: ['Dify', 'Docker Compose'],
        desc: '将前期原型从 Coze 迁移至私有可控的 Dify，实现自动生成经营周报（诊所审核、管理层分权查看）并支持管理层对话式实时调用 API 查询。',
      },
      {
        step: 4,
        title: '落地每 2 小时巡检告警并移交维护文档',
        tools: ['定时巡检', '飞书 Webhook', '维护手册'],
        desc: '配置每 2 小时自动巡检与飞书脱敏提醒，通过比对历史就诊医生成功在到店前拦下 1 次同姓误选；移交完整部署与维护文档，客户可日常自维护。',
      },
    ],
    safeguards: [
      '敏感医疗数据（姓名、电话、病历）强制锁定在客户本地办公电脑处理，云端仅见脱敏裁剪字段',
      '官方 API 严格只读模式，AI 层不持有业务主库写权限，零破坏原 SaaS 风险',
      '每 2 小时自动巡检 + 历史医生比对规则，已在生产环境到店前拦截 1 次同姓医生误选',
      '自动周报采取「诊所审核 → 管理层分权查看」机制，保障经营数据口径准确与权限隔离',
    ],
    metrics: [
      { label: '新增硬件成本', value: 0, prefix: '¥', note: '复用现有办公电脑跑本地模型', tone: 'cyan' },
      { label: '自动巡检频次', value: '每 2h', note: '飞书脱敏提醒 · 拦下 1 次同姓误选', tone: 'amber' },
      { label: '取数方式升级', value: '1–2h → 实时', note: '手工整理变为自动周报 + 对话查数', tone: 'emerald' },
      { label: '稳定交付状态', value: '3 人在用', note: 'Coze 迁 Dify · 持续运行中', tone: 'emerald' },
    ],
    review: {
      lessons: [
        '企业 AI 交付首先要判断「该不该换系统」——尊重一线操作习惯的旁路架构，往往比推倒重来上线更快、存活更久',
        '隐私合规并不一定需要昂贵算力：用 LiteLLM 切分敏感与非敏感字段，就能在零硬件预算下达成安全与效果平衡',
      ],
      reusable: ['SaaS 旁路只读数据层模式', 'LiteLLM 敏感字段本地/云端分流模板', 'Dify 分权周报与对话查数架构', '客户自维护交付手册框架'],
      scaleOutTitle: '多门店与同类医疗机构复用路径',
      scaleOutHint: '架构与原业务库解耦，可平滑复制至同类型 SaaS 诊所或体检机构。',
      scaleOut: [
        '更换只读 API 适配器即可对接不同医疗/美业 SaaS，上层 Dify 入口与分权周报逻辑不变',
        'LiteLLM 路由白名单策略可沉淀为行业通用脱敏网关配置',
        '每 2 小时巡检规则支持按门店追加挂号冲突、异常退费等业务监控项',
      ],
    },
  },
  {
    id: 'tea-ai-inventory',
    category: 'client',
    categoryLabel: '客户项目',
    status: '生产持续运行',
    featured: true,
    title: '某茶饮 AI 库存管理系统',
    shortTitle: '茶饮 AI 库存管理系统',
    industry: '新茶饮实体 · 外部大客户',
    period: '2026.07 – 至今',
    role: '立项至交付端到端负责',
    summary:
      '针对收银系统无接口且不替换的现场约束，改用飞书采集员工文字、图片、语音销售与进货信息；由 AI 负责非结构化提取、确定性规则核算配方与包材消耗并写入 Supabase，配套人工审核与风控监控，13 周真实运行自动处理率达 93%。',
    stack: ['飞书多模态', 'LLM 信息提取', '确定性规则引擎', 'Supabase', 'PDF 周报', '异常监控'],
    deliverables: ['飞书多模态采集', 'AI + 规则核算引擎', '去重与风控流水', '单页中文 PDF 周报'],
    proofHint: '生产系统持续运行已满 13 周（真实数据：93% 自动处理率 / 179 条去重拦截 / 6% 误差 / 对账 8h→1h），客户经营数据脱敏展示。',
    background: {
      industry: '线下茶饮门店 · 原料与包材库存核算',
      scale: '13 周真实生产运行 · 系统持续运行中',
      judgment:
        '原收银系统完全无 API 且客户不愿替换硬件。如果让大模型直接算库存必然产生幻觉误差，因此将系统拆成「AI 读懂非标准输入 + 确定性规则精确扣减 + 人工兜底歧义」三段闭环。',
      painPoints: [
        '原有收银机无数据接口，无法直接拉取标准销售明细',
        '门店员工日常通过文字、单据拍照、语音报数，输入极度非标准化且存在重复提交',
        '茶饮 SKU 存在大量别名、定制配方和不同进货单位换算，纯 LLM 计算准确率不可控',
        '客户每周手工核对销售、进货与库存消耗耗时约 8 小时',
      ],
    },
    responsibilities: [
      '现场流程梳理与采集方案设计',
      '飞书多模态（文/图/语音）对接',
      'AI 提取与确定性配方规则分层',
      'Supabase 库存账本与调整流水设计',
      '去重/歧义审核/负库存监控告警',
      '自动中文 PDF 周报与客户验收',
    ],
    boundarySplit: [
      { layer: '原系统', responsibility: '保留现有收银设备不动，不干扰门店高峰期出杯与结账动作' },
      { layer: 'AI 能力层', responsibility: '仅负责把员工飞书发送的非标准文字、进货单图片、语音转为结构化草稿字段' },
      { layer: '确定性规则', responsibility: '商品别名映射、标准化配方 BOM、进货/消耗单位换算及按杯数精确扣减原料与包材' },
      { layer: '人工与风控', responsibility: '低置信度/歧义单转人工审核；订单与图片去重拦截；盘点差额追加调整流水而非覆写历史账本' },
    ],
    architecture: [
      { name: '飞书多模态入口', desc: '员工发送文字、进货单图片、语音，零学习成本采集数据', layer: 'human' },
      { name: '大模型结构化提取', desc: '识别品名、数量、规格与单据内容，不参与数学扣减', layer: 'ai' },
      { name: '确定性规则核算层', desc: '别名映射 + 配方 BOM + 单位换算，按杯数准确核算原料与包材', layer: 'rule' },
      { name: '风控门禁与 Supabase', desc: '订单/图片去重、歧义入待审队列、盘点追加调整流水落库', layer: 'local' },
      { name: '监控告警与 PDF 周报', desc: '监控处理失败/待审积压/负库存，自动生成单页中文 PDF 周报推飞书', layer: 'rule' },
    ],
    actions: [
      {
        step: 1,
        title: '将非标准化员工输入改造为可管理采集流',
        tools: ['飞书机器人', '多模态识别'],
        desc: '放弃强迫员工填复杂 ERP 表单，改为在日常使用的飞书群内接收文字、图片、语音进销数据，大幅提升一线配合度。',
      },
      {
        step: 2,
        title: '落地「AI 提取 + 确定性规则计算」双层架构',
        tools: ['LLM', '规则引擎', 'Supabase'],
        desc: '大模型只做信息抽取；所有别名归并、配方配比、单位换算与按杯扣减原料/包材均交由确定性代码规则计算后写入 Supabase。',
      },
      {
        step: 3,
        title: '构建去重、人工审核与可追溯流水风控体系',
        tools: ['去重拦截', '人工审核流', '审计流水'],
        desc: '设计订单号与单据图片去重机制拦截重复上报；识别歧义自动转人工复核；月/周盘点差额通过追加调整流水入账，保障账实可溯源。',
      },
      {
        step: 4,
        title: '完善业务链路监控与单页中文 PDF 周报',
        tools: ['告警监控', 'PDF 生成', '飞书推送'],
        desc: '持续监控处理失败、待审积压与负库存异常，每周自动渲染单页中文 PDF 经营与库存周报推送飞书，支撑 13 周持续稳定运行。',
      },
    ],
    safeguards: [
      'AI 仅负责信息提取、严禁直接做库存加减，杜绝模型算术与单位换算幻觉',
      '订单与单据图片双重去重机制，13 周真实运行累计拦截重复提交 179 条',
      '歧义记录自动路由至人工审核队列，配合处理失败、待审积压与负库存实时告警',
      '盘点差额坚持「追加调整流水」原则，不直接修改历史库存记录，便于对账审计',
    ],
    metrics: [
      { label: '自动处理率', value: 93, suffix: '%', note: '13 周真实生产数据', tone: 'emerald' },
      { label: '去重拦截', value: 179, suffix: ' 条', note: '订单与单据图片双重去重', tone: 'amber' },
      { label: '每周对账耗时', value: '8h → 1h', note: '效率提升 87.5%', tone: 'cyan' },
      { label: '人工盘点误差', value: 6, suffix: '%', note: '持续运行可对账可控', tone: 'emerald' },
    ],
    review: {
      lessons: [
        '「AI 负责非结构化理解 + 规则负责确定性计算 + 人工兜底歧义」是实体零售落地最稳健的工程范式',
        '区分「服务存活」与「业务链路可用」：除了接口 200，更要监控待审积压、负库存与去重率等业务健康度指标',
      ],
      reusable: ['飞书多模态非标采集框架', 'AI 提取 + BOM 确定性核算引擎', '单据图片去重与调整流水模型', '单页中文 PDF 经营周报生成器'],
      scaleOutTitle: '多门店与餐饮零售复制路径',
      scaleOutHint: '核心提取、去重与流水表均按门店 ID 隔离，适配连锁茶饮、咖啡、轻食门店。',
      scaleOut: [
        '新门店接入只需导入商品别名表与标准配方 BOM，无需改动采集与计算主链路',
        '可按需扩展供应商采购单 OCR 核价与临期原料预警规则',
        '单页中文 PDF 周报模板可直接扩展为多门店汇总对比视图',
      ],
    },
  },
  {
    id: 'wellness-booking',
    category: 'client',
    categoryLabel: '客户项目',
    status: '已验收交付',
    featured: false,
    title: '健康中心预约系统（多实体复用交付）',
    shortTitle: '健康中心预约系统',
    industry: '健康康养 · 多实体私有化交付',
    period: '2026.04',
    role: '需求梳理与私有化交付',
    summary:
      '梳理甲方预约流程、时段容量与冲突规则，AI 辅助完成预约 H5、API 与管理后台并私有化部署；沉淀配置化规则架构，复用至该客户旗下另一实体独立部署交付，灵活调整容量与按人头对账规则。',
    stack: ['H5 预约前端', 'Node.js API', '配置化规则引擎', '冲突检测', '私有化部署', '对账导出'],
    deliverables: ['预约 H5 + API + 后台', '冲突检测与容量规则', '双实体独立私有化部署', '明细与对账导出'],
    proofHint: '下方展示两套实体交付的脱敏前端预约页、管理后台及规则配置截图（客户生产环境不公开）。',
    background: {
      industry: '大客户旗下多实体健康中心 · 到店服务预约',
      scale: '两家同集团实体独立私有化部署交付',
      judgment:
        '客户旗下不同实体在开放周期、服务项目、时段容量与结算对账口径上各不相同，且要求数据完全隔离。采用「核心代码基座 + 外部规则配置 + 独立私有化实例」模式，兼顾首单速度与二期复用效率。',
      painPoints: [
        '原有人工登记预约易产生时段冲突，且难以按服务项目控制并发容量',
        '客户旗下不同实体的服务类目、周末/午休开放规则与对账维度存在差异',
        '多实体间业务数据需独立部署隔离，互不影响稳定性与结算数据',
      ],
    },
    responsibilities: [
      '预约流程与容量规则梳理',
      'AI 辅助全栈开发（H5 / API / 后台）',
      '时段冲突检测与规则配置化',
      '双实体独立私有化部署',
      '按人头对账导出与验收交付',
    ],
    boundarySplit: [
      { layer: '确定性规则', responsibility: '开放周期、服务类目、午休/周末禁用、单时段并发容量上限与预约冲突检测全部规则化配置' },
      { layer: 'AI 能力层', responsibility: '交付阶段使用 AI 辅助代码生成、并发冲突用例验证与快速二次适配开发' },
      { layer: '人工与风控', responsibility: '上线前完成书面需求规则确认、并发压测与测试数据清理，后台提供完整明细与按人头对账导出' },
    ],
    architecture: [
      { name: '员工/客户预约 H5', desc: '自助选择服务项目、日期与可用时段，实时反馈余量', layer: 'ai' },
      { name: '预约 API 与冲突引擎', desc: '基于外部配置动态计算可约时段，原子校验容量防超卖', layer: 'rule' },
      { name: '管理后台与对账导出', desc: '预约记录查询、规则管理、明细 CSV 与按人头结算表导出', layer: 'local' },
      { name: '多实体独立私有化部署', desc: '独立端口与存储隔离，配置替换即可复用交付旗下新实体', layer: 'legacy' },
    ],
    actions: [
      {
        step: 1,
        title: '梳理预约流程并沉淀书面容量规则',
        tools: ['需求确认单', '容量规则表'],
        desc: '与甲方对齐服务项目、单时段容量、午休与周末例外规则以及对账导出格式，书面确认后进入研发。',
      },
      {
        step: 2,
        title: 'AI 辅助交付预约 H5、API 与冲突检测后台',
        tools: ['Node.js', 'H5', 'JSON 规则配置'],
        desc: '实现完整预约链路与冲突检测逻辑，并将变动频繁的排班与容量规则外置为配置文件，杜绝硬编码。',
      },
      {
        step: 3,
        title: '架构复用适配客户旗下另一实体独立交付',
        tools: ['实例隔离', '私有化部署', '对账规则'],
        desc: '基于已验证基座快速复用到同客户旗下另一实体，独立调整服务项目、容量上限与按人头对账导出规则，完成隔离部署与压测验收。',
      },
    ],
    safeguards: [
      '核心预约逻辑内置并发冲突检测，压测验证无超约与时段重叠',
      '不同实体采用完全独立的私有化部署实例与数据目录，零跨实体数据串扰',
      '上线前执行全量测试数据清理与书面规则对照验收，移交运维操作文档',
    ],
    metrics: [
      { label: '独立交付实体', value: 2, suffix: ' 套', note: '架构复用 · 数据完全隔离', tone: 'emerald' },
      { label: '核心交付模块', value: 4, suffix: ' 个', note: 'H5 / API / 后台 / 对账', tone: 'cyan' },
      { label: '冲突校验', value: '100%', note: '容量上限与并发冲突检测', tone: 'amber' },
      { label: '规则变更方式', value: '配置驱动', note: '快速适配新实体容量与对账', tone: 'cyan' },
    ],
    images: [
      { src: asset('cases/wellness-a/1.png'), caption: '实体 A · 用户预约 H5 页面（脱敏）', width: 1280, height: 800 },
      { src: asset('cases/wellness-a/2.png'), caption: '实体 A · 预约管理后台（脱敏）', width: 1280, height: 800 },
      { src: asset('cases/wellness-a/3.png'), caption: '实体 A · 规则配置与导出（脱敏）', width: 1280, height: 800 },
      { src: asset('cases/wellness-b/1.png'), caption: '实体 B · 复用交付预约页（脱敏）', width: 1280, height: 800 },
      { src: asset('cases/wellness-b/2.png'), caption: '实体 B · 独立后台与对账导出（脱敏）', width: 1280, height: 800 },
    ],
    review: {
      lessons: [
        '项目制 B2B 交付的效率密码不是堆砌通用大平台，而是先用配置化把高频变更点抽离，实现低风险复用',
        '按人头对账导出直接命中甲方行政结算痛点，是项目顺利验收的决定性细节',
      ],
      reusable: ['预约需求规则确认单模板', '配置化时段与容量计算基座', '多实体独立部署清单', '按人头结算对账导出 schema'],
      scaleOutTitle: '多门店 / 企业福利预约复用能力',
      scaleOutHint: '同一套基座已完成同客户旗下双实体独立验证。',
      scaleOut: [
        '新增实体只需复制部署模板并替换容量/服务/对账配置，交付周期显著缩短',
        '支持在单店与企业驻场福利预约两种模式下平滑切换规则',
        '可按需向上叠加飞书通知或企微提醒模块',
      ],
    },
  },
  {
    id: 'clinic-private-rag',
    category: 'internal',
    categoryLabel: '内部项目',
    status: '生产持续运行',
    featured: false,
    title: '自有诊所私有化知识库问答助手',
    shortTitle: '自有诊所私有化知识库',
    industry: '医疗内网 · 公司自营诊所',
    period: '2026.06 – 至今',
    role: '方案设计与交付',
    summary:
      '为公司内部自营诊所（与上述外部甲方诊所非同一家）整理业务文档，在现有 RTX 5090 上用 RAGFlow + LiteLLM + vLLM + Dify 搭建全内网知识库；按四类岗位权限隔离服务 12 人，上线前完成 40 题评测、越权测试与三类故障演练。',
    stack: ['RAGFlow', 'vLLM', 'LiteLLM', 'Dify', 'RTX 5090', 'Docker Compose'],
    deliverables: ['全内网 RAG 问答系统', '4 类岗位权限隔离', '40 题上线评测报告', '故障演练与备份方案'],
    proofHint: '全内网私有部署（RTX 5090），上线前 40 题评测通过率 80%、检索证据召回 32/32、越权测试 10/10 拒绝，面试可详述评测集与容灾设计。',
    background: {
      industry: '公司内部自营诊所 · 内部业务规程与专业资料检索',
      scale: '服务 12 名岗位成员（8 医生 / 2 前台 / 1 抓药 / 1 负责人）· 持续使用',
      judgment:
        '诊所内不同岗位可查阅的内部资料存在严格边界（如管理制度、前台话术、药房规范、临床资料），且核心业务文档不出内网。相比直接接公有云知识库，在现有 RTX 5090 上以全栈开源私有部署 + 严格上线评测更为可控。',
      painPoints: [
        '自营诊所内部操作规范、诊疗参考与前台指引分散在各类文档中，一线查找耗时',
        '医生、前台、抓药与负责人四类角色权限不同，必须防止跨岗位越权查询',
        '私有化 RAG 容易出现「服务活着但检索失效」或「答非所问」，上线前缺少量化准入门槛',
      ],
    },
    responsibilities: [
      '业务文档清洗与知识结构梳理',
      'RAGFlow + vLLM + LiteLLM + Dify 私有架构搭建',
      '四类岗位 RBAC 知识隔离配置',
      '40 题人工评测集与越权渗透测试',
      '三类故障演练与备份还原验证',
    ],
    boundarySplit: [
      { layer: '本地隐私层', responsibility: '基于现有 RTX 5090 单机内网部署 vLLM 与 RAGFlow，全部业务文档与推理不出局域网' },
      { layer: 'AI 能力层', responsibility: 'RAGFlow 负责文档解析与向量/关键词混合检索，vLLM 驱动本地大模型生成带证据溯源的回答' },
      { layer: '确定性规则', responsibility: 'LiteLLM 统一路由管控 + Dify 按 4 类岗位（医生/前台/抓药/负责人）严格绑定独立知识库访问权限' },
      { layer: '人工与风控', responsibility: '上线前执行 40 题人工复核评测、双账号 10 次越权测试与三类故障恢复演练，达标方允许上线' },
    ],
    architecture: [
      { name: '业务文档清洗层', desc: '按岗位密级与业务主题分库切片，确保证据颗粒度准确', layer: 'human' },
      { name: 'RAGFlow 检索引擎', desc: '内网文档解析、切片索引与高召回证据检索（32/32 命中）', layer: 'rule' },
      { name: 'vLLM + LiteLLM (5090)', desc: '依托现有 RTX 5090 提供稳定内网推理与模型路由网关', layer: 'local' },
      { name: 'Dify 分权问答入口', desc: '8 医生 / 2 前台 / 1 抓药 / 1 负责人按岗位隔离访问', layer: 'ai' },
      { name: '评测与容灾基线', desc: '40 题人工评测 + 越权拒绝测试 + 3 类故障演练与备份还原', layer: 'human' },
    ],
    actions: [
      {
        step: 1,
        title: '整理自营诊所业务文档并划定四类岗位权限域',
        tools: ['文档梳理', '权限矩阵'],
        desc: '联合诊所梳理医生、前台、抓药、负责人四类角色的知识使用场景，按权限边界完成文档分类与分库准备。',
      },
      {
        step: 2,
        title: '基于现有 RTX 5090 部署全栈内网 RAG 架构',
        tools: ['RAGFlow', 'vLLM', 'LiteLLM', 'Dify', 'Docker Compose'],
        desc: '以 Docker Compose 编排 RAGFlow、vLLM、LiteLLM 与 Dify，在单台现有 RTX 5090 机器上跑通全内网检索增强问答闭环。',
      },
      {
        step: 3,
        title: '执行量化上线前评测与双账号越权测试',
        tools: ['40 题评测集', '越权验证'],
        desc: '构建 40 道真实业务测试题，人工复核通过 32 题（80%），其中通过题检索证据召回率达 32/32（100%）；开展两账号跨岗越权测试，10/10 全部拒绝。',
      },
      {
        step: 4,
        title: '完成三类故障演练与备份还原后交付上线',
        tools: ['故障演练', '数据备份还原'],
        desc: '针对服务中断、索引损坏等三类典型故障完成实操演练与备份还原验证，保障上线至今持续稳定服务 12 名一线成员。',
      },
    ],
    safeguards: [
      '40 题真实业务测试集人工复核通过 32 题（80%），检索证据召回 32/32（100% 可溯源）',
      '双账号 10 轮跨岗位越权测试 10/10 全部精准拒绝，验证岗位权限隔离真实生效',
      '上线前完成三类故障演练及数据备份还原实测，确保「服务存活」与「业务链路可用」双重达标',
      '全栈运行于内网现有 RTX 5090，内部文档零外泄、零持续云端 Token 支出',
    ],
    metrics: [
      { label: '越权测试拒绝', value: '10/10', note: '双账号跨岗隔离 100% 拦截', tone: 'amber' },
      { label: '检索证据召回', value: '32/32', note: '通过题证据 100% 可溯源', tone: 'emerald' },
      { label: '人工复核通过', value: 80, suffix: '%', note: '40 题评测通过 32 题', tone: 'cyan' },
      { label: '覆盖一线岗位', value: 12, suffix: ' 人', note: '8 医生 / 2 前台 / 1 抓药 / 1 负责人', tone: 'emerald' },
    ],
    review: {
      lessons: [
        '私有化知识库能不能用，核心不在换更大的模型，而在文档清洗质量、权限隔离与上线前的真实业务评测集',
        '故障演练与备份还原是区分「Demo 跑通」与「生产交付」的分水岭',
      ],
      reusable: ['RAGFlow + vLLM + LiteLLM + Dify Docker Compose 编排模板', '岗位 RBAC 知识分库方案', '上线前评测集与越权测试用例清单', '单机 GPU 私有化备份还原 SOP'],
      scaleOutTitle: '企业级私有知识库复制路径',
      scaleOutHint: '全开源私有化堆栈，适用于对数据不出域有硬性要求的医疗、法务与制造企业。',
      scaleOut: [
        '标准化 Docker Compose 堆栈可快速迁移至其他企业内网 GPU 节点',
        '评测 + 越权 + 容灾三道准入门禁可直接作为后续所有 RAG 交付项目的验收标准',
        '支持平滑叠加日志审计与知识文档定时同步流水线',
      ],
    },
  },
  {
    id: 'comfyui-video-workflow',
    category: 'internal',
    categoryLabel: '内部项目',
    status: '已验收交付',
    featured: false,
    title: 'ComfyUI 本地视频工作流',
    shortTitle: 'ComfyUI 本地视频工作流',
    industry: '新媒体内容生产 · 公司内部提效',
    period: '2026.04',
    role: '方案设计与交付',
    summary:
      '为公司内部 4 人新媒体团队搭建 ComfyUI 本地视频工作流，围绕单卡 RTX 5090 显存与吞吐约束完成 MiniMax-H3 int8 量化与 qwen-image-2.1 选型交付，服务批量获客与带货视频生产。',
    stack: ['ComfyUI', 'MiniMax-H3 (int8)', 'qwen-image-2.1', '单卡 RTX 5090', '模型量化选型'],
    deliverables: ['单卡 5090 模型选型', 'ComfyUI 批量工作流', '新媒体团队操作规范'],
    proofHint: '内部生产环境部署于单卡 RTX 5090，面试可展示工作流编排思路、量化显存平衡策略与批量参数设计。',
    background: {
      industry: '内部 4 人新媒体团队 · 批量获客与带货短视频制作',
      scale: '服务内部 4 人团队 · 单卡 RTX 5090 本地交付',
      judgment:
        '高频获客与带货视频若全部调用外部商业视频 API，批量试错成本高且排队不稳定；在现有单卡 RTX 5090 硬件边界内，通过 int8 量化模型与图像生成模型组合，既能控制显存不溢出，又能满足批量产出质量。',
      painPoints: [
        '4 人新媒体团队面临批量获客与带货视频产出压力，人工剪辑与素材制作瓶颈明显',
        '商业视频生成 API 按次计费昂贵，批量测试不同脚本与画面变体成本不可控',
        '单卡 RTX 5090 显存资源有限，需要在画质、显存占用与单条生成耗时之间精准选型',
      ],
    },
    responsibilities: [
      '硬件显存约束下的开源视频/图像模型选型',
      'MiniMax-H3 int8 量化与 qwen-image-2.1 集成调优',
      'ComfyUI 标准化批量生成工作流封装',
      '面向非技术新媒体成员的交付与操作培训',
    ],
    boundarySplit: [
      { layer: '本地隐私层', responsibility: '单卡 RTX 5090 本地推理运行，无云端按次调用成本与素材外泄顾虑' },
      { layer: 'AI 能力层', responsibility: 'qwen-image-2.1 生成高精度基础分镜画面，MiniMax-H3 int8 量化模型驱动动态视频生成' },
      { layer: '确定性规则', responsibility: '封装固定分辨率、帧率、量化加载与批量队列参数的 ComfyUI 标准模板，降低误操作' },
      { layer: '人工与风控', responsibility: '新媒体成员仅调整文案/参考图与挑选成片，无需接触底层节点参数与显存调优' },
    ],
    architecture: [
      { name: '获客/带货素材输入', desc: '4 人新媒体团队输入商品图与分镜提示词', layer: 'human' },
      { name: 'qwen-image-2.1 生图', desc: '本地生成高一致性商品与场景关键帧', layer: 'ai' },
      { name: 'MiniMax-H3 (int8)', desc: '量化部署适配单卡 RTX 5090，稳定驱动图生视频', layer: 'local' },
      { name: 'ComfyUI 批处理工作流', desc: '固化参数模板与输出归档，降低非技术团队使用门槛', layer: 'rule' },
    ],
    actions: [
      {
        step: 1,
        title: '在单卡 RTX 5090 约束下完成模型组合选型',
        tools: ['RTX 5090', 'MiniMax-H3 int8', 'qwen-image-2.1'],
        desc: '对比多套本地图像与视频模型在显存占用、推理速度和带货画面质感上的表现，最终选定 qwen-image-2.1 + MiniMax-H3 int8 量化方案。',
      },
      {
        step: 2,
        title: '封装面向批量生产的 ComfyUI 标准工作流',
        tools: ['ComfyUI', '模板固化'],
        desc: '将复杂的节点连线、显存释放与量化参数固化为标准工作流，仅向团队暴露文案、参考图与批次数量入口。',
      },
      {
        step: 3,
        title: '转化为新媒体成员看得懂的操作流程并交付',
        tools: ['操作手册', '团队培训'],
        desc: '发挥新闻学与内容沟通优势，编写清晰的参数说明与避坑指引，确保 4 人团队能独立稳定跑通日常批量视频生产。',
      },
    ],
    safeguards: [
      '采用 MiniMax-H3 int8 量化方案严格压控单卡 RTX 5090 显存峰值，防止批量队列 OOM 中断',
      '底层节点参数固化锁定，面向非技术新媒体成员仅开放业务输入项，减少误改故障',
      '全本地部署实现边际推理零 API 费用，支持团队高频迭代带货脚本与素材',
    ],
    metrics: [
      { label: '算力约束交付', value: '单卡 5090', note: '零额外云端 GPU 租用成本', tone: 'cyan' },
      { label: '核心模型组合', value: 'int8 量化', note: 'MiniMax-H3 + qwen-image-2.1', tone: 'amber' },
      { label: '服务团队规模', value: 4, suffix: ' 人', note: '内部新媒体团队批量使用', tone: 'emerald' },
      { label: '应用场景', value: '获客 / 带货', note: '批量视频本地生产流', tone: 'cyan' },
    ],
    review: {
      lessons: [
        '面向非技术团队交付 AI 工作流，成功的关键不是节点多炫酷，而是把工程复杂度藏起来、把操作界面简化到不会用错',
        '算力受限时的量化选型与显存管理，是把前沿开源模型变成团队日常生产力的核心功底',
      ],
      reusable: ['单卡 RTX 5090 视频模型量化选型清单', 'ComfyUI 非技术友好封装规范', '批量获客/带货视频生产 SOP'],
      scaleOutTitle: '本地多模态内容工厂扩展方向',
      scaleOutHint: '可与 Dify 文案选题工作流联动，形成「选题 → 生图 → 生视频 → 复盘」闭环。',
      scaleOut: [
        '上游接入 Dify 选题与脚本工作流，实现提示词自动批量注入 ComfyUI API',
        '支持按需扩展 LoRA 风格包以统一不同品牌或门店的视觉调性',
        '同套量化部署方法可复用至其他单机 GPU 客户的私有内容生成需求',
      ],
    },
  },
]

/** 全部合法作品 ID（路由白名单由此自动派生） */
export const WORK_IDS: readonly WorkId[] = works.map((w) => w.id)

/** 按 ID 查询单个交付档案 */
export function getWork(id: string): PortfolioItem | undefined {
  return works.find((w) => w.id === id)
}

/** 获取当前作品的上一篇 / 下一篇（用于详情页底部连续浏览） */
export function getAdjacentWorks(id: WorkId): { prev: PortfolioItem | null; next: PortfolioItem | null } {
  const idx = works.findIndex((w) => w.id === id)
  if (idx === -1) return { prev: null, next: null }
  return {
    prev: idx > 0 ? works[idx - 1] : null,
    next: idx < works.length - 1 ? works[idx + 1] : null,
  }
}
