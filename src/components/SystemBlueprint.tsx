/**
 * 原创定制 SVG 系统架构蓝图组件 — 为 5 项新简历交付项目分别绘制脱敏工程拓扑图
 * 严格使用纯矢量 SVG（零外部依赖、极低体积），以视觉色区分原系统 / 本地隐私层 / AI 层 / 规则风控
 */
import type { WorkId } from '../types'

interface SystemBlueprintProps {
  workId: WorkId
}

/** 公共 SVG 箭头与虚线定义 */
function BlueprintDefs({ prefix }: { prefix: string }) {
  return (
    <defs>
      <marker id={`${prefix}-arrow-cyan`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#22d3ee" />
      </marker>
      <marker id={`${prefix}-arrow-amber`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#f59e0b" />
      </marker>
      <marker id={`${prefix}-arrow-ok`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981" />
      </marker>
      <pattern id={`${prefix}-grid`} width="24" height="24" patternUnits="userSpaceOnUse">
        <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(148,163,184,0.06)" strokeWidth="1" />
      </pattern>
    </defs>
  )
}

/** 案例 1：某诊所业务系统数据出口与监控层（双轨隐私路由蓝图） */
function ClinicDataMonitorSvg() {
  const p = 'cdm'
  return (
    <svg viewBox="0 0 920 330" className="w-full h-auto block" role="img" aria-labelledby="svg-cdm-title svg-cdm-desc">
      <title id="svg-cdm-title">某诊所业务系统数据出口与监控层架构蓝图</title>
      <desc id="svg-cdm-desc">原 ABC 云医疗系统通过官方 API 旁路只读接入 LiteLLM 隐私路由，姓名电话病历留客户本地办公电脑处理，脱敏经营指标走云端，统一汇聚至 Dify 周报与每 2 小时飞书巡检。</desc>
      <BlueprintDefs prefix={p} />
      <rect width="920" height="330" rx="6" fill="#0c1016" />
      <rect width="920" height="330" rx="6" fill={`url(#${p}-grid)`} />

      {/* 顶部图例角标 */}
      <text x="24" y="28" fill="#738196" fontSize="11" fontFamily="monospace">BLUEPRINT // CLINIC-DATA-MONITOR · ZERO-HARDWARE PRIVACY ROUTING</text>

      {/* 节点 1：原 ABC 云医疗 SaaS */}
      <rect x="24" y="92" width="166" height="122" rx="6" fill="#121822" stroke="#334155" strokeWidth="1.5" />
      <text x="40" y="118" fill="#9ba7b8" fontSize="10" fontFamily="monospace">LEGACY SAAS (保留)</text>
      <text x="40" y="144" fill="#f3f6fa" fontSize="14" fontWeight="700">ABC 云医疗系统</text>
      <text x="40" y="168" fill="#9ba7b8" fontSize="11.5">唯一业务数据源</text>
      <text x="40" y="188" fill="#738196" fontSize="11">保留原预约与前台习惯</text>

      {/* 旁路只读箭头 */}
      <line x1="190" y1="153" x2="250" y2="153" stroke="#22d3ee" strokeWidth="1.8" markerEnd={`url(#${p}-arrow-cyan)`} />
      <text x="195" y="142" fill="#22d3ee" fontSize="10" fontFamily="monospace">API 只读</text>

      {/* 节点 2：LiteLLM 隐私路由网关 */}
      <rect x="256" y="92" width="164" height="122" rx="6" fill="#131c28" stroke="#22d3ee" strokeWidth="1.5" />
      <text x="272" y="118" fill="#22d3ee" fontSize="10" fontFamily="monospace">PRIVACY ROUTER</text>
      <text x="272" y="144" fill="#f3f6fa" fontSize="14" fontWeight="700">LiteLLM 路由白名单</text>
      <text x="272" y="168" fill="#9ba7b8" fontSize="11.5">按字段密级自动分流</text>
      <text x="272" y="188" fill="#738196" fontSize="11">不自建业务主库</text>

      {/* 上轨：本地隐私边界框 */}
      <rect x="462" y="46" width="208" height="104" rx="6" fill="rgba(245,158,11,0.06)" stroke="#f59e0b" strokeWidth="1.4" strokeDasharray="5 4" />
      <text x="478" y="70" fill="#f59e0b" fontSize="10" fontFamily="monospace">LOCAL BOUNDARY · ¥0 硬件</text>
      <text x="478" y="95" fill="#f3f6fa" fontSize="13.5" fontWeight="700">客户现有办公 PC 本地模型</text>
      <text x="478" y="117" fill="#fbbf24" fontSize="11.5">姓名 / 电话 / 病历 仅本地处理</text>
      <text x="478" y="135" fill="#9ba7b8" fontSize="10.5">严禁敏感医疗数据出境</text>

      {/* 下轨：云端裁剪通道 */}
      <rect x="462" y="176" width="208" height="92" rx="6" fill="#121a24" stroke="#22d3ee" strokeWidth="1.3" />
      <text x="478" y="200" fill="#22d3ee" fontSize="10" fontFamily="monospace">SANITIZED CLOUD PATH</text>
      <text x="478" y="224" fill="#f3f6fa" fontSize="13.5" fontWeight="700">云端推理（脱敏裁剪字段）</text>
      <text x="478" y="246" fill="#9ba7b8" fontSize="11.5">仅传经营统计与非敏摘要</text>

      {/* 分流连线 */}
      <path d="M 420 132 L 438 132 L 438 98 L 456 98" fill="none" stroke="#f59e0b" strokeWidth="1.6" markerEnd={`url(#${p}-arrow-amber)`} />
      <path d="M 420 174 L 438 174 L 438 222 L 456 222" fill="none" stroke="#22d3ee" strokeWidth="1.6" markerEnd={`url(#${p}-arrow-cyan)`} />

      {/* 汇聚至右侧 Dify 与巡检 */}
      <path d="M 670 98 L 694 98 L 694 128 L 714 128" fill="none" stroke="#10b981" strokeWidth="1.6" markerEnd={`url(#${p}-arrow-ok)`} />
      <path d="M 670 222 L 694 222 L 694 160 L 714 160" fill="none" stroke="#10b981" strokeWidth="1.6" markerEnd={`url(#${p}-arrow-ok)`} />

      {/* 节点 4：Dify 统一业务入口 */}
      <rect x="720" y="62" width="176" height="122" rx="6" fill="rgba(16,185,129,0.08)" stroke="#10b981" strokeWidth="1.5" />
      <text x="736" y="88" fill="#10b981" fontSize="10" fontFamily="monospace">DIFY UNIFIED ENTRY</text>
      <text x="736" y="113" fill="#f3f6fa" fontSize="14" fontWeight="700">Dify 周报 + 对话查数</text>
      <text x="736" y="137" fill="#9ba7b8" fontSize="11.5">诊所审核 · 管理层分权</text>
      <text x="736" y="157" fill="#9ba7b8" fontSize="11.5">实时 API 查询 · 3 人在用</text>
      <text x="736" y="174" fill="#10b981" fontSize="10.5">原 Coze 平滑迁移交付</text>

      {/* 节点 5：2h 巡检与飞书脱敏告警 */}
      <rect x="720" y="208" width="176" height="90" rx="6" fill="rgba(245,158,11,0.07)" stroke="#f59e0b" strokeWidth="1.4" />
      <text x="736" y="232" fill="#f59e0b" fontSize="10" fontFamily="monospace">CRON MONITOR · 2H</text>
      <text x="736" y="255" fill="#f3f6fa" fontSize="13" fontWeight="700">每 2h 巡检 + 飞书告警</text>
      <text x="736" y="276" fill="#9ba7b8" fontSize="11">历史医生比对 · 拦下同姓误选</text>

      {/* 巡检旁路连线 */}
      <path d="M 338 214 L 338 294 L 700 294 L 700 254 L 714 254" fill="none" stroke="#f59e0b" strokeWidth="1.4" strokeDasharray="4 3" markerEnd={`url(#${p}-arrow-amber)`} />
      <text x="466" y="311" fill="#f59e0b" fontSize="10.5" fontFamily="monospace">定时巡检与历史医生比对校验（到店前拦截异常）</text>
    </svg>
  )
}

/** 案例 2：某茶饮 AI 库存管理系统（AI 提取 + 确定性规则双层蓝图） */
function TeaAiInventorySvg() {
  const p = 'tai'
  return (
    <svg viewBox="0 0 920 330" className="w-full h-auto block" role="img" aria-labelledby="svg-tai-title svg-tai-desc">
      <title id="svg-tai-title">某茶饮 AI 库存管理系统架构蓝图</title>
      <desc id="svg-tai-desc">飞书采集文字图片语音进销数据，大模型负责结构化提取，确定性规则负责别名配方与单位换算并核算消耗，经去重与歧义人工审写入 Supabase，输出监控告警与中文 PDF 周报。</desc>
      <BlueprintDefs prefix={p} />
      <rect width="920" height="330" rx="6" fill="#0c1016" />
      <rect width="920" height="330" rx="6" fill={`url(#${p}-grid)`} />

      <text x="24" y="28" fill="#738196" fontSize="11" fontFamily="monospace">BLUEPRINT // TEA-AI-INVENTORY · AI EXTRACTION + DETERMINISTIC ENGINE (13W PROD)</text>

      {/* 阶段 1：飞书多模态输入 */}
      <rect x="24" y="76" width="154" height="128" rx="6" fill="#121822" stroke="#334155" strokeWidth="1.5" />
      <text x="38" y="100" fill="#9ba7b8" fontSize="10" fontFamily="monospace">FEISHU INGEST</text>
      <text x="38" y="124" fill="#f3f6fa" fontSize="13.5" fontWeight="700">飞书多模态采集</text>
      <text x="38" y="148" fill="#9ba7b8" fontSize="11.5">文字 / 单据图 / 语音</text>
      <text x="38" y="168" fill="#738196" fontSize="11">保留无接口原收银机</text>
      <text x="38" y="186" fill="#738196" fontSize="11">员工零门槛上报进销</text>

      <line x1="178" y1="140" x2="212" y2="140" stroke="#22d3ee" strokeWidth="1.8" markerEnd={`url(#${p}-arrow-cyan)`} />

      {/* 阶段 2：LLM 提取层 */}
      <rect x="218" y="76" width="154" height="128" rx="6" fill="#121c28" stroke="#22d3ee" strokeWidth="1.5" />
      <text x="232" y="100" fill="#22d3ee" fontSize="10" fontFamily="monospace">AI LAYER (仅提取)</text>
      <text x="232" y="124" fill="#f3f6fa" fontSize="13.5" fontWeight="700">大模型结构化识别</text>
      <text x="232" y="148" fill="#9ba7b8" fontSize="11.5">抽取品名、杯数、进货</text>
      <text x="232" y="168" fill="#22d3ee" fontSize="11">不参与数学扣减计算</text>
      <text x="232" y="186" fill="#738196" fontSize="11">输出置信度与原始引用</text>

      <line x1="372" y1="140" x2="406" y2="140" stroke="#10b981" strokeWidth="1.8" markerEnd={`url(#${p}-arrow-ok)`} />

      {/* 阶段 3：确定性规则核算层 */}
      <rect x="412" y="76" width="166" height="128" rx="6" fill="rgba(16,185,129,0.08)" stroke="#10b981" strokeWidth="1.5" />
      <text x="426" y="100" fill="#10b981" fontSize="10" fontFamily="monospace">DETERMINISTIC RULES</text>
      <text x="426" y="124" fill="#f3f6fa" fontSize="13.5" fontWeight="700">确定性规则引擎</text>
      <text x="426" y="148" fill="#9ba7b8" fontSize="11.5">别名归并 · 配方 BOM</text>
      <text x="426" y="168" fill="#9ba7b8" fontSize="11.5">单位换算 · 按杯扣料</text>
      <text x="426" y="186" fill="#10b981" fontSize="11">自动处理率 93%</text>

      <line x1="578" y1="140" x2="612" y2="140" stroke="#22d3ee" strokeWidth="1.8" markerEnd={`url(#${p}-arrow-cyan)`} />

      {/* 阶段 4：Supabase 账本 */}
      <rect x="618" y="76" width="134" height="128" rx="6" fill="#131c28" stroke="#22d3ee" strokeWidth="1.5" />
      <text x="632" y="100" fill="#22d3ee" fontSize="10" fontFamily="monospace">DATABASE</text>
      <text x="632" y="124" fill="#f3f6fa" fontSize="13.5" fontWeight="700">Supabase 账本</text>
      <text x="632" y="148" fill="#9ba7b8" fontSize="11.5">原料/包材流水</text>
      <text x="632" y="168" fill="#9ba7b8" fontSize="11.5">盘点追加调整</text>
      <text x="632" y="186" fill="#738196" fontSize="11">误差稳定 6%</text>

      <line x1="752" y1="140" x2="778" y2="140" stroke="#10b981" strokeWidth="1.8" markerEnd={`url(#${p}-arrow-ok)`} />

      {/* 阶段 5：中文 PDF 周报 */}
      <rect x="784" y="76" width="114" height="128" rx="6" fill="rgba(16,185,129,0.08)" stroke="#10b981" strokeWidth="1.5" />
      <text x="796" y="100" fill="#10b981" fontSize="10" fontFamily="monospace">OUTPUT</text>
      <text x="796" y="124" fill="#f3f6fa" fontSize="13" fontWeight="700">PDF 周报</text>
      <text x="796" y="148" fill="#9ba7b8" fontSize="11">单页中文报表</text>
      <text x="796" y="168" fill="#9ba7b8" fontSize="11">自动推飞书</text>
      <text x="796" y="186" fill="#10b981" fontSize="10.5">对账 8h→1h</text>

      {/* 底部风控横贯条 */}
      <rect x="218" y="238" width="680" height="66" rx="6" fill="rgba(245,158,11,0.07)" stroke="#f59e0b" strokeWidth="1.4" strokeDasharray="5 4" />
      <text x="236" y="262" fill="#f59e0b" fontSize="10.5" fontFamily="monospace">RISK CONTROL & OBSERVABILITY GATE（业务链路可用性守护）</text>
      <text x="236" y="286" fill="#f3f6fa" fontSize="12">① 订单与单据图片去重（拦截 179 条）   ·   ② 识别歧义转人工审核   ·   ③ 处理失败 / 待审积压 / 负库存实时告警</text>

      {/* 风控双向连线 */}
      <line x1="295" y1="204" x2="295" y2="232" stroke="#f59e0b" strokeWidth="1.5" markerEnd={`url(#${p}-arrow-amber)`} />
      <line x1="495" y1="204" x2="495" y2="232" stroke="#f59e0b" strokeWidth="1.5" markerEnd={`url(#${p}-arrow-amber)`} />
      <line x1="685" y1="204" x2="685" y2="232" stroke="#f59e0b" strokeWidth="1.5" markerEnd={`url(#${p}-arrow-amber)`} />
    </svg>
  )
}

/** 案例 3：健康中心预约系统（配置化复用与多实体隔离蓝图） */
function WellnessBookingSvg() {
  const p = 'wbk'
  return (
    <svg viewBox="0 0 920 300" className="w-full h-auto block" role="img" aria-labelledby="svg-wbk-title svg-wbk-desc">
      <title id="svg-wbk-title">健康中心预约系统多实体复用部署蓝图</title>
      <desc id="svg-wbk-desc">以核心预约 H5、API 与冲突检测后台作为可复用基座，通过外部容量与对账规则配置驱动，独立私有化部署交付客户旗下两家实体。</desc>
      <BlueprintDefs prefix={p} />
      <rect width="920" height="300" rx="6" fill="#0c1016" />
      <rect width="920" height="300" rx="6" fill={`url(#${p}-grid)`} />

      <text x="24" y="28" fill="#738196" fontSize="11" fontFamily="monospace">BLUEPRINT // WELLNESS-BOOKING · CONFIG-DRIVEN MULTI-ENTITY DEPLOYMENT</text>

      {/* 左侧核心代码基座 */}
      <rect x="24" y="72" width="248" height="178" rx="6" fill="#121c28" stroke="#22d3ee" strokeWidth="1.5" />
      <text x="42" y="98" fill="#22d3ee" fontSize="10.5" fontFamily="monospace">CORE BOOKING BASELINE</text>
      <text x="42" y="124" fill="#f3f6fa" fontSize="14.5" fontWeight="700">预约核心基座（AI 辅助交付）</text>
      <rect x="42" y="140" width="212" height="28" rx="4" fill="#0d131c" stroke="#2d3a4f" />
      <text x="54" y="158" fill="#f3f6fa" fontSize="11.5">用户预约 H5（选服务 / 时段）</text>
      <rect x="42" y="176" width="212" height="28" rx="4" fill="#0d131c" stroke="#2d3a4f" />
      <text x="54" y="194" fill="#f3f6fa" fontSize="11.5">API 服务 + 并发冲突检测引擎</text>
      <rect x="42" y="212" width="212" height="28" rx="4" fill="#0d131c" stroke="#2d3a4f" />
      <text x="54" y="230" fill="#f3f6fa" fontSize="11.5">管理后台 + 明细与对账导出</text>

      {/* 中间配置抽象层 */}
      <line x1="272" y1="161" x2="328" y2="161" stroke="#22d3ee" strokeWidth="1.8" markerEnd={`url(#${p}-arrow-cyan)`} />
      <rect x="334" y="102" width="188" height="118" rx="6" fill="rgba(245,158,11,0.08)" stroke="#f59e0b" strokeWidth="1.5" />
      <text x="350" y="128" fill="#f59e0b" fontSize="10" fontFamily="monospace">CONFIG ABSTRACTION</text>
      <text x="350" y="152" fill="#f3f6fa" fontSize="13.5" fontWeight="700">外部规则配置抽离</text>
      <text x="350" y="176" fill="#9ba7b8" fontSize="11.5">· 服务项目与时段容量</text>
      <text x="350" y="196" fill="#9ba7b8" fontSize="11.5">· 午休/周末与对账口径</text>

      {/* 分发到两个独立私有化实例 */}
      <path d="M 522 142 L 558 142 L 558 106 L 592 106" fill="none" stroke="#10b981" strokeWidth="1.8" markerEnd={`url(#${p}-arrow-ok)`} />
      <path d="M 522 182 L 558 182 L 558 216 L 592 216" fill="none" stroke="#10b981" strokeWidth="1.8" markerEnd={`url(#${p}-arrow-ok)`} />

      {/* 实例 A */}
      <rect x="598" y="56" width="298" height="96" rx="6" fill="rgba(16,185,129,0.07)" stroke="#10b981" strokeWidth="1.5" />
      <text x="616" y="80" fill="#10b981" fontSize="10" fontFamily="monospace">PRIVATE INSTANCE A · 首期 0→1 交付</text>
      <text x="616" y="104" fill="#f3f6fa" fontSize="14" fontWeight="700">健康中心实体 A（独立私有部署）</text>
      <text x="616" y="126" fill="#9ba7b8" fontSize="11.5">独立实例与存储 · 预约流程 + 容量规则配置上线</text>

      {/* 实例 B */}
      <rect x="598" y="172" width="298" height="96" rx="6" fill="rgba(34,211,238,0.07)" stroke="#22d3ee" strokeWidth="1.5" />
      <text x="616" y="196" fill="#22d3ee" fontSize="10" fontFamily="monospace">PRIVATE INSTANCE B · 架构复用交付</text>
      <text x="616" y="220" fill="#f3f6fa" fontSize="14" fontWeight="700">同客户旗下实体 B（独立隔离实例）</text>
      <text x="616" y="242" fill="#9ba7b8" fontSize="11.5">按新实体调整容量与按人头对账规则 · 压测清数交付</text>
    </svg>
  )
}

/** 案例 4：自有诊所私有化知识库问答助手（RTX 5090 全内网 RBAC + 评测门禁蓝图） */
function ClinicPrivateRagSvg() {
  const p = 'cpr'
  return (
    <svg viewBox="0 0 920 330" className="w-full h-auto block" role="img" aria-labelledby="svg-cpr-title svg-cpr-desc">
      <title id="svg-cpr-title">自有诊所私有化知识库问答助手架构蓝图</title>
      <desc id="svg-cpr-desc">基于现有 RTX 5090 全内网部署 RAGFlow、vLLM、LiteLLM 与 Dify，按四类岗位权限隔离服务 12 人，上线前完成 40 题评测、越权测试与三类故障演练。</desc>
      <BlueprintDefs prefix={p} />
      <rect width="920" height="330" rx="6" fill="#0c1016" />
      <rect width="920" height="330" rx="6" fill={`url(#${p}-grid)`} />

      <text x="24" y="28" fill="#738196" fontSize="11" fontFamily="monospace">BLUEPRINT // PRIVATE-CLINIC-RAG · INTRANET RTX 5090 + RBAC ISOLATION</text>

      {/* 内网隔离大框 */}
      <rect x="24" y="46" width="600" height="190" rx="6" fill="rgba(34,211,238,0.035)" stroke="#22d3ee" strokeWidth="1.3" strokeDasharray="6 4" />
      <text x="40" y="68" fill="#22d3ee" fontSize="10.5" fontFamily="monospace">INTRANET ONLY · 现有 RTX 5090 单机私有化堆栈（文档不出内网）</text>

      {/* RAGFlow */}
      <rect x="42" y="86" width="164" height="130" rx="6" fill="#121a24" stroke="#22d3ee" strokeWidth="1.4" />
      <text x="56" y="110" fill="#22d3ee" fontSize="10" fontFamily="monospace">INDEX & RETRIEVAL</text>
      <text x="56" y="135" fill="#f3f6fa" fontSize="14" fontWeight="700">RAGFlow 知识库</text>
      <text x="56" y="158" fill="#9ba7b8" fontSize="11.5">自营诊所业务文档切片</text>
      <text x="56" y="178" fill="#10b981" fontSize="11.5">证据召回 32/32</text>
      <text x="56" y="198" fill="#738196" fontSize="10.5">按岗位密级分库索引</text>

      <line x1="206" y1="151" x2="236" y2="151" stroke="#22d3ee" strokeWidth="1.6" markerEnd={`url(#${p}-arrow-cyan)`} />

      {/* vLLM + LiteLLM */}
      <rect x="242" y="86" width="172" height="130" rx="6" fill="#121a24" stroke="#22d3ee" strokeWidth="1.4" />
      <text x="256" y="110" fill="#22d3ee" fontSize="10" fontFamily="monospace">LOCAL INFERENCE</text>
      <text x="256" y="135" fill="#f3f6fa" fontSize="14" fontWeight="700">vLLM + LiteLLM</text>
      <text x="256" y="158" fill="#9ba7b8" fontSize="11.5">单卡 RTX 5090 推理</text>
      <text x="256" y="178" fill="#9ba7b8" fontSize="11.5">统一内网模型网关</text>
      <text x="256" y="198" fill="#738196" fontSize="10.5">Docker Compose 编排</text>

      <line x1="414" y1="151" x2="444" y2="151" stroke="#22d3ee" strokeWidth="1.6" markerEnd={`url(#${p}-arrow-cyan)`} />

      {/* Dify RBAC */}
      <rect x="450" y="86" width="156" height="130" rx="6" fill="#131e24" stroke="#10b981" strokeWidth="1.5" />
      <text x="464" y="110" fill="#10b981" fontSize="10" fontFamily="monospace">RBAC GATEWAY</text>
      <text x="464" y="135" fill="#f3f6fa" fontSize="14" fontWeight="700">Dify 分权问答</text>
      <text x="464" y="158" fill="#9ba7b8" fontSize="11.5">岗位账号与知识库绑定</text>
      <text x="464" y="178" fill="#f59e0b" fontSize="11">越权测试 10/10 拒绝</text>
      <text x="464" y="198" fill="#738196" fontSize="10.5">上线至今持续使用</text>

      {/* 右侧四类岗位 */}
      <line x1="606" y1="151" x2="656" y2="151" stroke="#10b981" strokeWidth="1.8" markerEnd={`url(#${p}-arrow-ok)`} />

      <rect x="662" y="46" width="234" height="190" rx="6" fill="#121822" stroke="#334155" strokeWidth="1.5" />
      <text x="678" y="70" fill="#10b981" fontSize="10.5" fontFamily="monospace">ROLE ISOLATION · 12 USERS</text>
      <rect x="678" y="84" width="202" height="30" rx="4" fill="#0d131c" stroke="#2d3a4f" />
      <text x="690" y="103" fill="#f3f6fa" fontSize="12">医生岗位（8 名）· 临床业务域</text>
      <rect x="678" y="122" width="202" height="30" rx="4" fill="#0d131c" stroke="#2d3a4f" />
      <text x="690" y="141" fill="#f3f6fa" fontSize="12">前台岗位（2 名）· 接待流程域</text>
      <rect x="678" y="160" width="202" height="30" rx="4" fill="#0d131c" stroke="#2d3a4f" />
      <text x="690" y="179" fill="#f3f6fa" fontSize="12">抓药岗位（1 名）· 药房规范域</text>
      <rect x="678" y="198" width="202" height="28" rx="4" fill="rgba(245,158,11,0.1)" stroke="#f59e0b" />
      <text x="690" y="216" fill="#fbbf24" fontSize="12">诊所负责人（1 名）· 管理全局域</text>

      {/* 底部上线准入门禁 */}
      <rect x="24" y="254" width="872" height="54" rx="6" fill="rgba(245,158,11,0.07)" stroke="#f59e0b" strokeWidth="1.4" />
      <text x="42" y="276" fill="#f59e0b" fontSize="10.5" fontFamily="monospace">PRE-LAUNCH VERIFICATION GATE（上线前硬验收）</text>
      <text x="42" y="296" fill="#f3f6fa" fontSize="12">40 题人工复核通过 32 题（80%）  |  检索证据召回 32/32（100%）  |  两账号越权测试 10/10 拒绝  |  三类故障演练 + 备份还原</text>
    </svg>
  )
}

/** 案例 5：ComfyUI 本地视频工作流（单卡 RTX 5090 量化流水线蓝图） */
function ComfyuiVideoWorkflowSvg() {
  const p = 'cvw'
  return (
    <svg viewBox="0 0 920 270" className="w-full h-auto block" role="img" aria-labelledby="svg-cvw-title svg-cvw-desc">
      <title id="svg-cvw-title">ComfyUI 本地视频工作流架构蓝图</title>
      <desc id="svg-cvw-desc">内部 4 人新媒体团队通过固化工作流入口输入素材，在单卡 RTX 5090 上依次运行 qwen-image-2.1 与 MiniMax-H3 int8 量化模型，批量产出获客与带货视频。</desc>
      <BlueprintDefs prefix={p} />
      <rect width="920" height="270" rx="6" fill="#0c1016" />
      <rect width="920" height="270" rx="6" fill={`url(#${p}-grid)`} />

      <text x="24" y="28" fill="#738196" fontSize="11" fontFamily="monospace">BLUEPRINT // COMFYUI-LOCAL-VIDEO · SINGLE RTX 5090 QUANTIZED PIPELINE</text>

      {/* 输入 */}
      <rect x="24" y="76" width="166" height="120" rx="6" fill="#121822" stroke="#334155" strokeWidth="1.5" />
      <text x="40" y="102" fill="#9ba7b8" fontSize="10" fontFamily="monospace">MEDIA TEAM (4 人)</text>
      <text x="40" y="128" fill="#f3f6fa" fontSize="14" fontWeight="700">新媒体素材输入</text>
      <text x="40" y="152" fill="#9ba7b8" fontSize="11.5">获客脚本与商品参考图</text>
      <text x="40" y="174" fill="#738196" fontSize="11">屏蔽底层复杂节点参数</text>

      <line x1="190" y1="136" x2="232" y2="136" stroke="#22d3ee" strokeWidth="1.8" markerEnd={`url(#${p}-arrow-cyan)`} />

      {/* 单卡 RTX 5090 推理框 */}
      <rect x="238" y="54" width="446" height="164" rx="6" fill="rgba(34,211,238,0.04)" stroke="#22d3ee" strokeWidth="1.4" strokeDasharray="6 4" />
      <text x="256" y="76" fill="#22d3ee" fontSize="10.5" fontFamily="monospace">SINGLE GPU NODE · RTX 5090 显存约束选型交付</text>

      <rect x="256" y="92" width="184" height="106" rx="6" fill="#121c28" stroke="#22d3ee" strokeWidth="1.4" />
      <text x="270" y="116" fill="#22d3ee" fontSize="10" fontFamily="monospace">STAGE 1 · IMAGE</text>
      <text x="270" y="142" fill="#f3f6fa" fontSize="14" fontWeight="700">qwen-image-2.1</text>
      <text x="270" y="166" fill="#9ba7b8" fontSize="11.5">生成高一致性商品与</text>
      <text x="270" y="184" fill="#9ba7b8" fontSize="11.5">获客场景首帧画面</text>

      <line x1="440" y1="145" x2="472" y2="145" stroke="#f59e0b" strokeWidth="1.8" markerEnd={`url(#${p}-arrow-amber)`} />

      <rect x="478" y="92" width="188" height="106" rx="6" fill="rgba(245,158,11,0.07)" stroke="#f59e0b" strokeWidth="1.4" />
      <text x="492" y="116" fill="#f59e0b" fontSize="10" fontFamily="monospace">STAGE 2 · VIDEO (INT8)</text>
      <text x="492" y="142" fill="#f3f6fa" fontSize="14" fontWeight="700">MiniMax-H3 int8</text>
      <text x="492" y="166" fill="#9ba7b8" fontSize="11.5">int8 量化适配单卡显存</text>
      <text x="492" y="184" fill="#fbbf24" fontSize="11.5">稳控峰值防批量 OOM</text>

      <line x1="684" y1="136" x2="722" y2="136" stroke="#10b981" strokeWidth="1.8" markerEnd={`url(#${p}-arrow-ok)`} />

      {/* 批量产出 */}
      <rect x="728" y="76" width="168" height="120" rx="6" fill="rgba(16,185,129,0.08)" stroke="#10b981" strokeWidth="1.5" />
      <text x="744" y="102" fill="#10b981" fontSize="10" fontFamily="monospace">BATCH OUTPUT</text>
      <text x="744" y="128" fill="#f3f6fa" fontSize="14" fontWeight="700">批量成片交付</text>
      <text x="744" y="152" fill="#9ba7b8" fontSize="11.5">获客与带货短视频</text>
      <text x="744" y="174" fill="#10b981" fontSize="11">零云端按次 API 费</text>
    </svg>
  )
}

/** 按项目 ID 分发对应的定制 SVG 架构蓝图 */
export default function SystemBlueprint({ workId }: SystemBlueprintProps) {
  return (
    <div className="bp-card p-3 sm:p-4 overflow-x-auto bg-surface-muted">
      <div className="min-w-[640px]">
        {workId === 'clinic-data-monitor' && <ClinicDataMonitorSvg />}
        {workId === 'tea-ai-inventory' && <TeaAiInventorySvg />}
        {workId === 'wellness-booking' && <WellnessBookingSvg />}
        {workId === 'clinic-private-rag' && <ClinicPrivateRagSvg />}
        {workId === 'comfyui-video-workflow' && <ComfyuiVideoWorkflowSvg />}
      </div>
      <div className="mt-2.5 px-1 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-ink-muted">
        <span>脱敏系统架构蓝图 · 仅展示工程拓扑与边界设计</span>
        <span className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1"><i className="w-2 h-2 rounded-full bg-signal inline-block" aria-hidden="true" />AI/数据流</span>
          <span className="inline-flex items-center gap-1"><i className="w-2 h-2 rounded-full bg-amberx inline-block" aria-hidden="true" />隐私/风控门禁</span>
          <span className="inline-flex items-center gap-1"><i className="w-2 h-2 rounded-full bg-ok inline-block" aria-hidden="true" />规则/生产交付</span>
        </span>
      </div>
    </div>
  )
}
