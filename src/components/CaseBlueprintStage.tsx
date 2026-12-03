/**
 * CaseBlueprintStage — 滚动叙事右侧固定工程蓝图舞台
 * 随左侧叙事节拍自动切换，为五个真实交付项目分别渲染定制 SVG 架构拓扑、
 * 生产验收计分板与可交互脱敏实拍图集，杜绝通用模板占位符
 */
import { useState } from 'react'
import type { CaseId, PortfolioItem } from '../types'

interface CaseBlueprintStageProps {
  work: PortfolioItem
  index: number
  total: number
  onOpen: (id: CaseId) => void
  /** 点击舞台内上下步进按钮时同步滚动左侧叙事节拍 */
  onStep?: (index: number) => void
  /** 移动端内联模式：隐藏上下步进器以保持紧凑阅读 */
  compact?: boolean
  /** 详情页复用时隐藏冗余的“查看六段完整档案”链接 */
  hideDetailLink?: boolean
}

/** 01 · 医疗诊所旁路只读与本地敏感字段脱敏路由拓扑 */
function ClinicBypassSvg() {
  return (
    <svg
      viewBox="0 0 640 296"
      className="w-full h-auto"
      role="img"
      aria-label="医疗诊所旁路只读与本地敏感字段脱敏分流架构图"
    >
      {/* 背景细坐标网格 */}
      <defs>
        <pattern id="clinic-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(239,234,224,0.04)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect x="0" y="0" width="640" height="296" rx="12" fill="#121519" />
      <rect x="0" y="0" width="640" height="296" rx="12" fill="url(#clinic-grid)" />

      {/* 节点 1：原云医疗 SaaS（保留不改） */}
      <rect x="20" y="106" width="126" height="84" rx="10" fill="#1b2026" stroke="#39414b" strokeWidth="1.2" />
      <text x="83" y="132" textAnchor="middle" fill="#b5afa3" fontSize="10" fontFamily="monospace">SOURCE OF TRUTH</text>
      <text x="83" y="153" textAnchor="middle" fill="#efeae0" fontSize="13" fontWeight="700">原云医疗 SaaS</text>
      <text x="83" y="173" textAnchor="middle" fill="#7f7a70" fontSize="10">零改造 · 唯一数据源</text>

      {/* 连线 1 → 2 */}
      <line x1="146" y1="148" x2="188" y2="148" stroke="#d94e28" strokeWidth="1.8" className="svg-flow-line" />
      <polygon points="186,143 195,148 186,153" fill="#d94e28" />
      <text x="169" y="137" textAnchor="middle" fill="#b5afa3" fontSize="9" fontFamily="monospace">只读 API</text>

      {/* 节点 2：LiteLLM 脱敏分流网关 */}
      <rect x="196" y="96" width="134" height="104" rx="10" fill="#1e1917" stroke="#d94e28" strokeWidth="1.5" />
      <text x="263" y="120" textAnchor="middle" fill="#ef6a45" fontSize="10" fontFamily="monospace">PRIVACY ROUTER</text>
      <text x="263" y="143" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="700">LiteLLM 分流网关</text>
      <text x="263" y="164" textAnchor="middle" fill="#b5afa3" fontSize="10">字段级白名单规则</text>
      <text x="263" y="182" textAnchor="middle" fill="#ef6a45" fontSize="10">敏感 / 通用双通道</text>

      {/* 上分支：本地隐私安全通道（翡翠绿） */}
      <path d="M 330 124 C 354 124, 354 68, 380 68" fill="none" stroke="#3ec495" strokeWidth="1.8" className="svg-flow-line" />
      <polygon points="378,63 387,68 378,73" fill="#3ec495" />
      <rect x="388" y="24" width="232" height="88" rx="10" fill="#10221d" stroke="#3ec495" strokeWidth="1.3" />
      <text x="404" y="46" fill="#3ec495" fontSize="10" fontFamily="monospace">LOCAL LANE · 零新增硬件</text>
      <text x="404" y="68" fill="#efeae0" fontSize="13" fontWeight="700">现有办公机本地大模型</text>
      <text x="404" y="88" fill="#a7d7c5" fontSize="10.5">姓名 / 手机号 / 病历绝不出内网</text>
      <text x="404" y="103" fill="#7f9f94" fontSize="9.5">PII 脱敏处理后再汇入下游编排</text>

      {/* 下分支：云端脱敏通道 */}
      <path d="M 330 172 C 354 172, 354 182, 380 182" fill="none" stroke="#7f7a70" strokeWidth="1.5" className="svg-flow-line" />
      <polygon points="378,177 387,182 378,187" fill="#7f7a70" />
      <rect x="388" y="140" width="232" height="68" rx="10" fill="#1b2026" stroke="#3a424d" strokeWidth="1.1" />
      <text x="404" y="160" fill="#b5afa3" fontSize="10" fontFamily="monospace">CLOUD LANE · 裁剪白名单</text>
      <text x="404" y="180" fill="#efeae0" fontSize="12.5" fontWeight="700">云端推理仅见脱敏指标</text>
      <text x="404" y="197" fill="#7f7a70" fontSize="10">无患者身份信息 · 低延迟分析</text>

      {/* 底部收敛层：Dify 交互 + 每 2h 巡检 */}
      <path d="M 504 112 L 504 222" fill="none" stroke="#3ec495" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.65" />
      <path d="M 504 208 L 504 222" fill="none" stroke="#b5afa3" strokeWidth="1.2" />
      <rect x="20" y="224" width="600" height="54" rx="10" fill="#171b20" stroke="#2d343d" strokeWidth="1.2" />
      <circle cx="40" cy="251" r="4.5" fill="#3ec495" />
      <text x="56" y="247" fill="#efeae0" fontSize="12" fontWeight="700">Dify 分权周报 &amp; 实时查数  +  每 2 小时业务巡检（飞书脱敏推送）</text>
      <text x="56" y="265" fill="#b5afa3" fontSize="10.5">比对历史接诊医生 · 上线后已在患者到店前成功拦下 1 次同姓误选异常</text>
    </svg>
  )
}

/** 02 · 茶饮非标输入 → AI 提取 / 确定性规则硬边界 SVG + 13 周实测进度面板 */
function TeaRulesBlueprint() {
  return (
    <div className="space-y-4">
      <svg
        viewBox="0 0 640 236"
        className="w-full h-auto"
        role="img"
        aria-label="茶饮 AI 非标提取与确定性规则库存核算分层架构图"
      >
        <rect x="0" y="0" width="640" height="236" rx="12" fill="#121519" />

        {/* 左侧：飞书多模态非标采集 */}
        <rect x="18" y="28" width="126" height="176" rx="10" fill="#1b2026" stroke="#363e48" strokeWidth="1.2" />
        <text x="81" y="50" textAnchor="middle" fill="#b5afa3" fontSize="10" fontFamily="monospace">FEISHU INPUT</text>
        <text x="81" y="70" textAnchor="middle" fill="#efeae0" fontSize="12.5" fontWeight="700">飞书多模态采集</text>
        <rect x="32" y="84" width="98" height="26" rx="6" fill="#121519" stroke="#2f3640" />
        <text x="81" y="101" textAnchor="middle" fill="#efeae0" fontSize="10.5">门店聊天文字</text>
        <rect x="32" y="118" width="98" height="26" rx="6" fill="#121519" stroke="#2f3640" />
        <text x="81" y="135" textAnchor="middle" fill="#efeae0" fontSize="10.5">手写小票照片</text>
        <rect x="32" y="152" width="98" height="26" rx="6" fill="#121519" stroke="#2f3640" />
        <text x="81" y="169" textAnchor="middle" fill="#efeae0" fontSize="10.5">语音进销报数</text>

        {/* 箭头 1 → 2 */}
        <line x1="144" y1="116" x2="174" y2="116" stroke="#d94e28" strokeWidth="1.8" className="svg-flow-line" />
        <polygon points="172,111 181,116 172,121" fill="#d94e28" />

        {/* 中左：概率区 LLM 提取（只解析不记账） */}
        <rect x="182" y="28" width="138" height="132" rx="10" fill="#211815" stroke="#d94e28" strokeWidth="1.4" strokeDasharray="5 3" />
        <text x="251" y="50" textAnchor="middle" fill="#ef6a45" fontSize="9.5" fontFamily="monospace">PROBABILISTIC · AI</text>
        <text x="251" y="72" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="700">LLM 非标提取</text>
        <text x="251" y="96" textAnchor="middle" fill="#d4cdc1" fontSize="10.5">解析杂乱图文与语音</text>
        <text x="251" y="114" textAnchor="middle" fill="#d4cdc1" fontSize="10.5">输出标准 JSON 凭证</text>
        <rect x="198" y="128" width="106" height="22" rx="11" fill="rgba(217,78,40,0.22)" />
        <text x="251" y="143" textAnchor="middle" fill="#ff9e82" fontSize="9.5" fontWeight="600">禁止直接做加减算账</text>

        {/* 硬边界分隔线 */}
        <line x1="336" y1="16" x2="336" y2="220" stroke="#d94e28" strokeWidth="1.2" strokeDasharray="3 4" opacity="0.7" />
        <rect x="291" y="182" width="90" height="22" rx="11" fill="#d94e28" />
        <text x="336" y="196.5" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontWeight="700">AI / 规则硬边界</text>

        {/* 箭头 2 → 3 */}
        <line x1="320" y1="94" x2="352" y2="94" stroke="#3ec495" strokeWidth="1.8" className="svg-flow-line" />
        <polygon points="350,89 359,94 350,99" fill="#3ec495" />

        {/* 中右：确定性代码区 */}
        <rect x="360" y="28" width="144" height="132" rx="10" fill="#10211c" stroke="#3ec495" strokeWidth="1.5" />
        <text x="432" y="50" textAnchor="middle" fill="#3ec495" fontSize="9.5" fontFamily="monospace">DETERMINISTIC CODE</text>
        <text x="432" y="72" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="700">确定性规则引擎</text>
        <text x="432" y="96" textAnchor="middle" fill="#b9e2d2" fontSize="10.5">商品别名 · BOM 配方</text>
        <text x="432" y="114" textAnchor="middle" fill="#b9e2d2" fontSize="10.5">单位换算 · 幂等去重</text>
        <rect x="376" y="128" width="112" height="22" rx="11" fill="rgba(62,196,149,0.2)" />
        <text x="432" y="143" textAnchor="middle" fill="#7be5be" fontSize="9.5" fontWeight="600">拦截 179 条重复单据</text>

        {/* 歧义转人工复核支路 */}
        <path d="M 432 160 L 432 186 L 516 186" fill="none" stroke="#f0b45c" strokeWidth="1.3" strokeDasharray="3 3" />
        <rect x="518" y="170" width="104" height="34" rx="8" fill="#231d13" stroke="#d49c48" strokeWidth="1.1" />
        <text x="570" y="185" textAnchor="middle" fill="#f3c677" fontSize="10" fontWeight="700">歧义转人工审核</text>
        <text x="570" y="198" textAnchor="middle" fill="#b5afa3" fontSize="9">低置信度兜底</text>

        {/* 右侧：Supabase + 中文 PDF 周报 */}
        <line x1="504" y1="94" x2="518" y2="94" stroke="#3ec495" strokeWidth="1.8" className="svg-flow-line" />
        <rect x="518" y="28" width="104" height="132" rx="10" fill="#1b2026" stroke="#3a424d" strokeWidth="1.2" />
        <text x="570" y="52" textAnchor="middle" fill="#b5afa3" fontSize="9.5" fontFamily="monospace">LEDGER &amp; PDF</text>
        <text x="570" y="74" textAnchor="middle" fill="#efeae0" fontSize="12" fontWeight="700">Supabase</text>
        <text x="570" y="92" textAnchor="middle" fill="#7f7a70" fontSize="9.5">不可变流水账</text>
        <line x1="532" y1="106" x2="608" y2="106" stroke="#2d343d" />
        <text x="570" y="126" textAnchor="middle" fill="#efeae0" fontSize="11.5" fontWeight="700">中文 PDF 周报</text>
        <text x="570" y="144" textAnchor="middle" fill="#3ec495" fontSize="9.5">8h → 1h 对账</text>
      </svg>

      {/* 13 周生产验证指标条 */}
      <div className="rounded-xl bg-obsidian/80 border border-obsidian-line p-4 space-y-2.5">
        <div className="flex items-center justify-between text-xs font-mono">
          <span className="text-bone-soft">13 周真实线上自动处理率</span>
          <span className="text-sage-bright font-bold tabular-nums">93.0% AUTO · 7.0% HUMAN REVIEW</span>
        </div>
        <div className="h-2 rounded-full bg-obsidian-panel overflow-hidden flex">
          <div className="h-full bg-gradient-to-r from-sage to-sage-bright" style={{ width: '93%' }} />
          <div className="h-full bg-vermilion" style={{ width: '7%' }} />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-bone-faint font-mono">
          <span>自动拦截重复单据与重复照片 179 条</span>
          <span>人工盘点误差 6% · 差额追加调整流水</span>
        </div>
      </div>
    </div>
  )
}

/** 03 · 单卡 RTX 5090 内网私有化 RAG 与四角色分权验收板 */
function PrivateRagBlueprint() {
  const evalRows = [
    { label: '人工业务题复核通过', score: '32 / 40', pct: '80%', bar: 80, tone: 'bg-vermilion' },
    { label: '检索证据出处召回率', score: '32 / 32', pct: '100%', bar: 100, tone: 'bg-sage-bright' },
    { label: '双账号跨角色越权拦截', score: '10 / 10', pct: '100%', bar: 100, tone: 'bg-sage-bright' },
    { label: '上线前故障与恢复演练', score: '3 / 3 类', pct: 'PASS', bar: 100, tone: 'bg-bone' },
  ]

  return (
    <div className="space-y-4">
      <svg
        viewBox="0 0 640 212"
        className="w-full h-auto"
        role="img"
        aria-label="单卡 RTX 5090 内网私有化 RAG 知识库与四岗位分权隔离图"
      >
        <rect x="0" y="0" width="640" height="212" rx="12" fill="#121519" />
        {/* 纯内网封闭外框 */}
        <rect x="14" y="14" width="612" height="184" rx="10" fill="none" stroke="#2f3742" strokeWidth="1.2" strokeDasharray="6 4" />
        <text x="30" y="34" fill="#3ec495" fontSize="10" fontFamily="monospace">AIR-GAPPED INTRANET · SINGLE RTX 5090</text>
        <text x="610" y="34" textAnchor="end" fill="#ef6a45" fontSize="10" fontFamily="monospace">ZERO PUBLIC CLOUD EGRESS</text>

        {/* 上层四类岗位角色隔离卡 */}
        {[
          { x: 30, role: '医生空间', scope: '诊疗规范' },
          { x: 176, role: '前台空间', scope: '接待话术' },
          { x: 322, role: '药房空间', scope: '配药清单' },
          { x: 468, role: '管理层空间', scope: '经营制度' },
        ].map((item) => (
          <g key={item.role}>
            <rect x={item.x} y="48" width="136" height="52" rx="8" fill="#1a1f26" stroke="#36404d" strokeWidth="1.2" />
            <circle cx={item.x + 14} cy="66" r="3.5" fill="#3ec495" />
            <text x={item.x + 26} y="70" fill="#efeae0" fontSize="12" fontWeight="700">{item.role}</text>
            <text x={item.x + 14} y="88" fill="#9a958b" fontSize="10">RBAC 隔离 · {item.scope}</text>
            <line
              x1={item.x + 68}
              y1="100"
              x2={item.x + 68}
              y2="128"
              stroke="#3ec495"
              strokeWidth="1.4"
              className="svg-flow-line"
            />
          </g>
        ))}

        {/* 跨权拦截红色标注 */}
        <line x1="166" y1="74" x2="176" y2="74" stroke="#d94e28" strokeWidth="1.6" />
        <text x="171" y="68" textAnchor="middle" fill="#ef6a45" fontSize="10" fontWeight="700">✕</text>
        <line x1="312" y1="74" x2="322" y2="74" stroke="#d94e28" strokeWidth="1.6" />
        <text x="317" y="68" textAnchor="middle" fill="#ef6a45" fontSize="10" fontWeight="700">✕</text>
        <line x1="458" y1="74" x2="468" y2="74" stroke="#d94e28" strokeWidth="1.6" />
        <text x="463" y="68" textAnchor="middle" fill="#ef6a45" fontSize="10" fontWeight="700">✕</text>

        {/* 下层单卡容器化全栈底座 */}
        <rect x="30" y="130" width="574" height="54" rx="9" fill="#171b20" stroke="#d94e28" strokeWidth="1.2" />
        {[
          { x: 46, title: 'Dify 应用编排', sub: '分权入口' },
          { x: 186, title: 'RAGFlow 检索', sub: '分库召回出处' },
          { x: 326, title: 'LiteLLM 网关', sub: '统一协议路由' },
          { x: 466, title: 'vLLM 本地推理', sub: '单卡 RTX 5090' },
        ].map((node) => (
          <g key={node.title}>
            <rect x={node.x} y="140" width="124" height="34" rx="6" fill="#111418" stroke="#2c333c" />
            <text x={node.x + 62} y="155" textAnchor="middle" fill="#efeae0" fontSize="11" fontWeight="700">{node.title}</text>
            <text x={node.x + 62} y="168" textAnchor="middle" fill="#7f7a70" fontSize="9">{node.sub}</text>
          </g>
        ))}
      </svg>

      {/* 上线前红队与评测验收表 */}
      <div className="grid sm:grid-cols-2 gap-2.5">
        {evalRows.map((row) => (
          <div key={row.label} className="rounded-xl bg-obsidian/80 border border-obsidian-line px-3.5 py-2.5">
            <div className="flex items-center justify-between text-[11px] font-mono mb-1.5">
              <span className="text-bone-soft">{row.label}</span>
              <span className="text-bone font-bold tabular-nums">{row.score} ({row.pct})</span>
            </div>
            <div className="h-1.5 rounded-full bg-obsidian-panel overflow-hidden">
              <div className={`h-full rounded-full ${row.tone}`} style={{ width: `${row.bar}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

/** 04 · 预约系统 0→1 与跨实体独立 Fork 隔离架构图 */
function BookingForkSvg() {
  return (
    <svg
      viewBox="0 0 640 248"
      className="w-full h-auto"
      role="img"
      aria-label="多实体健康预约系统配置化基座与独立 Fork 隔离部署图"
    >
      <rect x="0" y="0" width="640" height="248" rx="12" fill="#121519" />

      {/* 左侧核心代码基座 */}
      <rect x="22" y="64" width="166" height="120" rx="10" fill="#1b2026" stroke="#d94e28" strokeWidth="1.4" />
      <text x="105" y="88" textAnchor="middle" fill="#ef6a45" fontSize="10" fontFamily="monospace">CORE TEMPLATE</text>
      <text x="105" y="110" textAnchor="middle" fill="#ffffff" fontSize="13.5" fontWeight="700">预约核心代码基座</text>
      <text x="105" y="132" textAnchor="middle" fill="#b5afa3" fontSize="10.5">预约 H5 · 规则 API</text>
      <text x="105" y="149" textAnchor="middle" fill="#b5afa3" fontSize="10.5">管理后台 · 对账导出</text>
      <text x="105" y="169" textAnchor="middle" fill="#7f7a70" fontSize="9.5">书面需求确认单锚定边界</text>

      {/* 中间配置抽离层 */}
      <line x1="188" y1="124" x2="226" y2="124" stroke="#d94e28" strokeWidth="1.8" className="svg-flow-line" />
      <polygon points="224,119 233,124 224,129" fill="#d94e28" />
      <rect x="234" y="78" width="144" height="92" rx="10" fill="#1f1a16" stroke="#d49c48" strokeWidth="1.3" />
      <text x="306" y="102" textAnchor="middle" fill="#f3c677" fontSize="10" fontFamily="monospace">JSON CONFIG</text>
      <text x="306" y="124" textAnchor="middle" fill="#efeae0" fontSize="12.5" fontWeight="700">schedule-config</text>
      <text x="306" y="144" textAnchor="middle" fill="#b5afa3" fontSize="10">开放期 / 容量 / 例外</text>
      <text x="306" y="160" textAnchor="middle" fill="#7f7a70" fontSize="9.5">换客户不改核心代码</text>

      {/* 分裂至两个完全隔离的实体实例 */}
      <path d="M 378 108 C 402 108, 404 68, 428 68" fill="none" stroke="#3ec495" strokeWidth="1.7" className="svg-flow-line" />
      <polygon points="426,63 435,68 426,73" fill="#3ec495" />
      <rect x="436" y="24" width="182" height="86" rx="10" fill="#11211c" stroke="#3ec495" strokeWidth="1.3" />
      <text x="452" y="46" fill="#3ec495" fontSize="10" fontFamily="monospace">INSTANCE A · 0→1 验证</text>
      <text x="452" y="68" fill="#efeae0" fontSize="12.5" fontWeight="700">某企业健康预约实例</text>
      <text x="452" y="88" fill="#a7d7c5" fontSize="10">独立端口 + 独立数据目录</text>
      <text x="452" y="102" fill="#7f9f94" fontSize="9.5">按人头 CSV 结算对账验收</text>

      <path d="M 378 140 C 402 140, 404 180, 428 180" fill="none" stroke="#3ec495" strokeWidth="1.7" className="svg-flow-line" />
      <polygon points="426,175 435,180 426,185" fill="#3ec495" />
      <rect x="436" y="138" width="182" height="86" rx="10" fill="#11211c" stroke="#3ec495" strokeWidth="1.3" />
      <text x="452" y="160" fill="#3ec495" fontSize="10" fontFamily="monospace">INSTANCE B · 独立 FORK</text>
      <text x="452" y="182" fill="#efeae0" fontSize="12.5" fontWeight="700">康养中心隔离复用实例</text>
      <text x="452" y="202" fill="#a7d7c5" fontSize="10">Nginx 反代隔离 · 零干扰</text>
      <text x="452" y="216" fill="#7f9f94" fontSize="9.5">上线前并发抢号压测通过</text>
    </svg>
  )
}

/** 05 · 从单店样板复制到 19+ 门店辐射矩阵 + ComfyUI / 求职工具工程卡 */
function MultiStoreBlueprint() {
  return (
    <div className="space-y-3.5">
      <svg
        viewBox="0 0 640 202"
        className="w-full h-auto"
        role="img"
        aria-label="单店 AI 工作流样板标准化推广至 19 家以上连锁分店的辐射复制图"
      >
        <rect x="0" y="0" width="640" height="202" rx="12" fill="#121519" />

        {/* 左侧单店样板 */}
        <rect x="20" y="42" width="156" height="118" rx="10" fill="#1f1916" stroke="#d94e28" strokeWidth="1.5" />
        <text x="98" y="66" textAnchor="middle" fill="#ef6a45" fontSize="10" fontFamily="monospace">PILOT STORE · 5 人</text>
        <text x="98" y="88" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="700">单店 Dify 样板</text>
        <text x="98" y="110" textAnchor="middle" fill="#b5afa3" fontSize="10.5">选题 · 图文 · 投流复盘</text>
        <rect x="40" y="124" width="116" height="24" rx="12" fill="rgba(217,78,40,0.24)" />
        <text x="98" y="140" textAnchor="middle" fill="#ffb199" fontSize="10.5" fontWeight="700">周产视频 2 → 7 条</text>

        {/* 中间模板抽象 */}
        <line x1="176" y1="101" x2="218" y2="101" stroke="#d94e28" strokeWidth="1.8" className="svg-flow-line" />
        <polygon points="216,96 225,101 216,106" fill="#d94e28" />
        <rect x="226" y="56" width="128" height="90" rx="10" fill="#1b2026" stroke="#3d4652" strokeWidth="1.2" />
        <text x="290" y="80" textAnchor="middle" fill="#b5afa3" fontSize="9.5" fontFamily="monospace">TEMPLATE + SOP</text>
        <text x="290" y="102" textAnchor="middle" fill="#efeae0" fontSize="12.5" fontWeight="700">标准化抽象封装</text>
        <text x="290" y="122" textAnchor="middle" fill="#7f7a70" fontSize="9.5">低门槛指引 · 3–5 人即用</text>

        {/* 右侧 19+ 门店阵列 */}
        <line x1="354" y1="101" x2="394" y2="101" stroke="#3ec495" strokeWidth="1.8" className="svg-flow-line" />
        <polygon points="392,96 401,101 392,106" fill="#3ec495" />
        <rect x="402" y="20" width="218" height="162" rx="10" fill="#10211c" stroke="#3ec495" strokeWidth="1.3" />
        <text x="418" y="42" fill="#3ec495" fontSize="10" fontFamily="monospace">ROLLOUT · 19+ 连锁分店落地</text>
        {Array.from({ length: 20 }).map((_, idx) => {
          const col = idx % 5
          const row = Math.floor(idx / 5)
          const cx = 420 + col * 38
          const cy = 56 + row * 29
          const isPlus = idx === 19
          return (
            <g key={idx}>
              <rect
                x={cx}
                y={cy}
                width="30"
                height="21"
                rx="4"
                fill={isPlus ? '#d94e28' : '#17342b'}
                stroke={isPlus ? '#ef6a45' : '#2e6a56'}
                strokeWidth="1"
              />
              <text
                x={cx + 15}
                y={cy + 14}
                textAnchor="middle"
                fill={isPlus ? '#ffffff' : '#9fe5cb'}
                fontSize="9"
                fontFamily="monospace"
                fontWeight="700"
              >
                {isPlus ? '19+' : String(idx + 1).padStart(2, '0')}
              </text>
            </g>
          )
        })}
      </svg>

      {/* 同期两条工程自驱副线卡 */}
      <div className="grid sm:grid-cols-2 gap-2.5">
        <div className="rounded-xl bg-obsidian/80 border border-obsidian-line p-3.5">
          <div className="font-mono text-[10px] text-vermilion uppercase tracking-wider">RTX 5090 · COMFYUI</div>
          <div className="text-bone font-semibold text-xs mt-1">单卡 int8 本地批量视频流</div>
          <p className="text-bone-faint text-[11px] mt-1 leading-relaxed">
            MiniMax-H3 int8 + qwen-image-2.1 选型部署，服务 4 人内部团队素材生产。
          </p>
        </div>
        <div className="rounded-xl bg-obsidian/80 border border-obsidian-line p-3.5">
          <div className="font-mono text-[10px] text-sage-bright uppercase tracking-wider">FORK · CAREER-OPS</div>
          <div className="text-bone font-semibold text-xs mt-1">本地求职筛选与复盘工作台</div>
          <p className="text-bone-faint text-[11px] mt-1 leading-relaxed">
            9 城配额采集、五维校准与只读复盘看板，严守 0 自动代投安全红线。
          </p>
        </div>
      </div>
    </div>
  )
}

export default function CaseBlueprintStage({
  work,
  index,
  total,
  onOpen,
  onStep,
  compact = false,
  hideDetailLink = false,
}: CaseBlueprintStageProps) {
  const hasImages = Boolean(work.images && work.images.length > 0)
  // 预约系统案例优先展示真实脱敏界面实拍，其余案例优先展示定制架构蓝图
  const defaultTab: 'blueprint' | 'gallery' =
    work.story.blueprintType === 'booking-gallery' && hasImages ? 'gallery' : 'blueprint'
  // 将交互状态绑定到 work.id，切换案例时无需 useEffect setState 即可自然复位，避免级联重渲染
  const [stageView, setStageView] = useState<{
    workId: string
    mode: 'blueprint' | 'gallery'
    imageIndex: number
  }>({ workId: work.id, mode: defaultTab, imageIndex: 0 })

  const viewMode = stageView.workId === work.id ? stageView.mode : defaultTab
  const imageIndex = stageView.workId === work.id ? stageView.imageIndex : 0
  const setViewMode = (mode: 'blueprint' | 'gallery') =>
    setStageView({ workId: work.id, mode, imageIndex })
  const setImageIndex = (nextIdx: number) =>
    setStageView({ workId: work.id, mode: viewMode, imageIndex: nextIdx })

  const activeImage = work.images?.[imageIndex] ?? work.images?.[0]

  return (
    <div className="rounded-2xl bg-obsidian-elevated border border-obsidian-line overflow-hidden shadow-[0_30px_80px_-28px_rgba(0,0,0,0.85)]">
      {/* 舞台顶部工程遥测状态栏 */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-5 py-3 border-b border-obsidian-line bg-obsidian/70">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-2 h-2 rounded-full bg-sage-bright animate-signal-pulse shrink-0" aria-hidden="true" />
          <span className="font-mono text-[11px] tracking-wider text-bone-soft truncate">
            {work.story.stageStatus}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {/* 有真实脱敏截图的案例允许一键在蓝图与实拍之间切换 */}
          {hasImages && (
            <div className="inline-flex rounded-full bg-obsidian-panel p-0.5 border border-obsidian-line text-[11px] font-mono">
              <button
                type="button"
                onClick={() => setViewMode('blueprint')}
                className={`px-2.5 py-1 rounded-full transition-colors ${
                  viewMode === 'blueprint'
                    ? 'bg-vermilion text-white'
                    : 'text-bone-faint hover:text-bone'
                }`}
              >
                架构蓝图
              </button>
              <button
                type="button"
                onClick={() => setViewMode('gallery')}
                className={`px-2.5 py-1 rounded-full transition-colors ${
                  viewMode === 'gallery'
                    ? 'bg-vermilion text-white'
                    : 'text-bone-faint hover:text-bone'
                }`}
              >
                脱敏实拍 ({work.images?.length})
              </button>
            </div>
          )}

          {!compact && (
            <div className="inline-flex items-center gap-1 pl-1">
              <span className="font-mono text-xs tabular-nums text-bone-faint mr-1">
                {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </span>
              {onStep && (
                <>
                  <button
                    type="button"
                    disabled={index <= 0}
                    onClick={() => onStep(Math.max(0, index - 1))}
                    aria-label="上一项交付案例"
                    className="w-7 h-7 rounded-full border border-obsidian-line text-bone-soft hover:border-vermilion hover:text-white disabled:opacity-30 disabled:pointer-events-none inline-flex items-center justify-center text-xs transition-colors"
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    disabled={index >= total - 1}
                    onClick={() => onStep(Math.min(total - 1, index + 1))}
                    aria-label="下一项交付案例"
                    className="w-7 h-7 rounded-full border border-obsidian-line text-bone-soft hover:border-vermilion hover:text-white disabled:opacity-30 disabled:pointer-events-none inline-flex items-center justify-center text-xs transition-colors"
                  >
                    ›
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      </div>

      {/* 核心画布：按当前 work.id 触发流畅蓝图入场过渡 */}
      <div key={`${work.id}-${viewMode}`} className="p-4 sm:p-5 animate-blueprint-in">
        {viewMode === 'gallery' && activeImage && work.images ? (
          <div className="space-y-3">
            {/* 脱敏实拍浏览器外框 */}
            <figure className="rounded-xl overflow-hidden border border-obsidian-line bg-obsidian">
              <div className="flex items-center justify-between px-3.5 py-2 border-b border-obsidian-line bg-obsidian-panel/70">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="w-2 h-2 rounded-full bg-bone-faint/40" />
                  <span className="w-2 h-2 rounded-full bg-bone-faint/40" />
                  <span className="w-2 h-2 rounded-full bg-bone-faint/40" />
                </div>
                <span className="font-mono text-[10px] text-bone-faint truncate max-w-[75%]">
                  {activeImage.caption}
                </span>
              </div>
              <div className="aspect-[16/10] bg-obsidian overflow-hidden flex items-center justify-center">
                <img
                  src={activeImage.src}
                  alt={activeImage.caption}
                  width={activeImage.width ?? 1280}
                  height={activeImage.height ?? 800}
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </figure>

            {/* 多图缩略切换条 */}
            {work.images.length > 1 && (
              <div className="flex flex-wrap gap-1.5">
                {work.images.map((item, idx) => (
                  <button
                    key={item.src}
                    type="button"
                    onClick={() => setImageIndex(idx)}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-mono transition-colors ${
                      idx === imageIndex
                        ? 'bg-vermilion text-white'
                        : 'bg-obsidian text-bone-soft border border-obsidian-line hover:border-vermilion/60'
                    }`}
                  >
                    实拍 {String(idx + 1).padStart(2, '0')}
                  </button>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div>
            {work.story.blueprintType === 'clinic-bypass' && <ClinicBypassSvg />}
            {work.story.blueprintType === 'tea-rules' && <TeaRulesBlueprint />}
            {work.story.blueprintType === 'private-rag' && <PrivateRagBlueprint />}
            {work.story.blueprintType === 'booking-gallery' && <BookingForkSvg />}
            {work.story.blueprintType === 'multi-store' && <MultiStoreBlueprint />}
          </div>
        )}
      </div>

      {/* 底部四项真实量化验收账本 + 直达完整档案入口 */}
      <div className="border-t border-obsidian-line bg-obsidian/70 px-4 sm:px-5 py-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {work.metrics.map((m) => (
            <div key={m.label} className="rounded-xl bg-obsidian-panel/70 border border-obsidian-line/80 px-3 py-2.5">
              <div className="font-serif font-black text-lg sm:text-xl text-bone tabular-nums tracking-tight">
                {m.prefix}
                {m.value}
                {m.suffix}
              </div>
              <div className="text-[11px] text-bone-soft mt-0.5 leading-snug">{m.label}</div>
              {m.note && <div className="text-[10px] font-mono text-bone-faint mt-1 leading-snug">{m.note}</div>}
            </div>
          ))}
        </div>

        <div className="mt-4 pt-3 border-t border-obsidian-line/80 flex flex-wrap items-center justify-between gap-3">
          <p className="text-[11px] text-bone-faint leading-relaxed max-w-md">{work.proofHint}</p>
          {!hideDetailLink && (
            <a
              href={`#/cases/${work.id}`}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
                e.preventDefault()
                onOpen(work.id)
              }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-vermilion-glow hover:text-white transition-colors shrink-0"
            >
              <span>查看六段完整档案</span>
              <span aria-hidden="true">→</span>
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
