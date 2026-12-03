/** @type {import('tailwindcss').Config} */
// 建筑纪实画册 × 工程白皮书视觉令牌：明暗双幕交替 + 朱红信号色 + 验收墨绿色
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // 暖石膏纸面（浅色叙事章节）
        paper: {
          DEFAULT: '#f3efe6',
          card: '#faf8f3',
          deep: '#e8e2d5',
        },
        // 曜石炭黑（深色滚动叙事剧场与悬停导航）
        obsidian: {
          DEFAULT: '#0f1113',
          elevated: '#171a1e',
          panel: '#1d2126',
          line: '#2a2f36',
        },
        // 浅底墨色层级
        ink: {
          DEFAULT: '#161411',
          soft: '#4d473d',
          faint: '#787063',
        },
        // 深底暖骨色文字层级
        bone: {
          DEFAULT: '#efeae0',
          soft: '#b5afa3',
          faint: '#7f7a70',
        },
        // 现场印记朱红（信号色，仅用于焦点、进度与关键数字）
        vermilion: {
          DEFAULT: '#d94e28',
          deep: '#b53c1b',
          glow: '#ef6a45',
        },
        // 线上已验收状态色（翡翠蓝绿）
        sage: {
          DEFAULT: '#1f7a5c',
          bright: '#3ec495',
        },
        hairline: '#dcd5c7',
      },
      fontFamily: {
        // 离线可用的高对比中文字体栈：宋体展示标题 + 苹方/微软雅黑正文 + 等宽工程遥测字
        sans: [
          '"PingFang SC"',
          '"Hiragino Sans GB"',
          '"Microsoft YaHei"',
          '"Noto Sans SC"',
          'system-ui',
          '-apple-system',
          'sans-serif',
        ],
        serif: [
          '"Songti SC"',
          '"Source Han Serif CN"',
          '"STSong"',
          '"Noto Serif SC"',
          'Georgia',
          'serif',
        ],
        mono: [
          '"JetBrains Mono"',
          '"Cascadia Code"',
          '"Sarasa Mono SC"',
          'Consolas',
          'ui-monospace',
          'monospace',
        ],
      },
      zIndex: {
        progress: '60',
        nav: '50',
        skip: '70',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'slide-up': 'slideUp 0.75s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'blueprint-in': 'blueprintIn 0.45s cubic-bezier(0.22, 1, 0.36, 1) both',
        'signal-pulse': 'signalPulse 2.4s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(28px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        blueprintIn: {
          '0%': { opacity: '0', transform: 'translateY(14px) scale(0.985)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        signalPulse: {
          '0%, 100%': { opacity: '0.5', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.18)' },
        },
      },
    },
  },
  plugins: [],
}
