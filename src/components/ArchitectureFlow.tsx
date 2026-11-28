/**
 * ArchitectureFlow — 方案架构分层节点卡片流，按所属层级着色
 */
import type { ArchNode } from '../types'

const LAYER_STYLES: Record<NonNullable<ArchNode['layer']>, { label: string; border: string; text: string }> = {
  legacy: { label: '原系统', border: 'border-line-strong', text: 'text-ink-soft' },
  local: { label: '本地/隔离', border: 'border-amberx/45', text: 'text-amberx' },
  ai: { label: 'AI 能力层', border: 'border-signal/45', text: 'text-signal' },
  rule: { label: '确定性规则', border: 'border-ok/45', text: 'text-ok' },
  human: { label: '人工/风控', border: 'border-amberx/45', text: 'text-amberx' },
}

export default function ArchitectureFlow({ nodes }: { nodes: ArchNode[] }) {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
      {nodes.map((node, i) => {
        const meta = node.layer ? LAYER_STYLES[node.layer] : LAYER_STYLES.legacy
        return (
          <div
            key={node.name}
            className={`p-4 rounded-md bg-surface border ${meta.border} flex flex-col justify-between`}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="font-mono text-[10px] text-ink-muted">
                  NODE {String(i + 1).padStart(2, '0')}
                </span>
                <span className={`font-mono text-[10px] ${meta.text}`}>{meta.label}</span>
              </div>
              <div className="text-ink font-semibold text-sm mb-1.5">{node.name}</div>
              <div className="text-ink-soft text-xs leading-relaxed">{node.desc}</div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
