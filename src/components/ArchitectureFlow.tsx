/**
 * ArchitectureFlow — 详情页方案架构节点顺序流
 */
import type { ArchNode } from '../types'

export default function ArchitectureFlow({ nodes }: { nodes: ArchNode[] }) {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
      {nodes.map((node, i) => (
        <div
          key={node.name}
          className="relative rounded-2xl p-5 border border-hairline bg-paper-card flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <span className="font-mono text-[11px] font-semibold text-vermilion">
                NODE 0{i + 1}
              </span>
              {i < nodes.length - 1 && (
                <span className="font-mono text-xs text-ink-faint" aria-hidden="true">
                  → 0{i + 2}
                </span>
              )}
            </div>
            <div className="font-serif font-bold text-base text-ink mb-1.5">{node.name}</div>
            <div className="text-ink-soft text-xs leading-relaxed">{node.desc}</div>
          </div>
        </div>
      ))}
    </div>
  )
}
