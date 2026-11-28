/** @type {import('tailwindcss').Config} */
/**
 * Tailwind 视觉令牌 — Obsidian Blueprint 暗色工程蓝图体系
 * 坚持零外部字体依赖，国内网络与离线环境瞬时渲染
 */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        /* 暗色工程画布与分层表面 */
        canvas: '#090b0e',
        surface: {
          DEFAULT: '#10141b',
          elevated: '#161c26',
          muted: '#0d1117',
        },
        /* 1px 工程结构线 */
        line: {
          DEFAULT: '#1f2937',
          strong: '#2d3a4f',
        },
        /* 高对比度文字层级（满足 WCAG AA/AAA） */
        ink: {
          DEFAULT: '#f3f6fa',
          soft: '#9ba7b8',
          muted: '#738196',
        },
        /* 信号青：技术数据流、主交互与路由高亮 */
        signal: {
          DEFAULT: '#22d3ee',
          strong: '#06b6d4',
          soft: 'rgba(34, 211, 238, 0.12)',
        },
        /* 工业琥珀：风控边界、人工审核与告警校验 */
        amberx: {
          DEFAULT: '#f59e0b',
          soft: 'rgba(245, 158, 11, 0.12)',
        },
        /* 验收绿：真实生产持续运行与通过指标 */
        ok: {
          DEFAULT: '#10b981',
          soft: 'rgba(16, 185, 129, 0.12)',
        },
      },
      fontFamily: {
        /* 本地高质无衬线系统栈 */
        sans: [
          '"PingFang SC"',
          '"HarmonyOS Sans SC"',
          '"Microsoft YaHei"',
          '"Noto Sans SC"',
          'system-ui',
          '-apple-system',
          'sans-serif',
        ],
        /* 工程等宽字体栈：用于指标、代码、架构编号 */
        mono: [
          '"JetBrains Mono"',
          '"Cascadia Code"',
          '"Sarasa Mono SC"',
          '"SFMono-Regular"',
          'Consolas',
          'ui-monospace',
          'monospace',
        ],
      },
      zIndex: {
        progress: '50',
        nav: '40',
        skip: '60',
      },
    },
  },
  plugins: [],
}
