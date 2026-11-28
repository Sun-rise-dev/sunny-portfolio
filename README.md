# 孙炜烁 · AI 解决方案 / 应用实施 / 项目交付（FDE）作品集

纯静态 React 19 + TypeScript + Vite 作品集，采用 **Obsidian Blueprint（暗色工程蓝图）** 视觉体系，零外部字体与第三方脚本依赖，面向招聘方与技术面试官呈现真实生产交付档案。

线上地址：**https://sun-rise-dev.github.io/sunny-portfolio/**

## 核心定位与内容架构

- **求职意向**：AI 解决方案 / 应用实施 / 项目交付（FDE） · 全国重点城市可到岗 · 一周内到岗 · 2 年经验
- **五项生产交付案例（3 客户项目 + 2 内部项目）**：
  1. `clinic-data-monitor` — 某诊所业务系统数据出口与监控层（零新增硬件本地脱敏路由 + Coze 迁 Dify）
  2. `tea-ai-inventory` — 某茶饮 AI 库存管理系统（13 周生产数据：93% 自动处理、去重 179 条、对账 8h→1h）
  3. `wellness-booking` — 健康中心预约系统（多实体配置化复用独立私有交付 + 脱敏截图）
  4. `clinic-private-rag` — 自有诊所私有化知识库问答助手（RTX 5090 全内网：40 题 80%、召回 32/32、越权 10/10 拒绝）
  5. `comfyui-video-workflow` — ComfyUI 本地视频工作流（单卡 RTX 5090 · MiniMax-H3 int8 + qwen-image-2.1）
- **开源与工程工具**：[`skill-guard`](https://github.com/Sun-rise-dev/skill-guard)（零依赖 Agent Skill / MCP 安全审计）与 `Career-Ops 中文定制工作台`（显式署名上游）
- **隐私与脱敏底线**：全站不暴露真实雇主/客户公司简称，不公开手机号，由 `src/data-integrity.test.ts` 自动化门禁守卫

## 本地开发与校验

```bash
npm ci
npm run dev      # 本地开发（默认端口 5180）
npm run lint     # ESLint 严格校验
npm test         # Vitest 单元测试 + 脱敏与数据一致性门禁
npm run build    # TypeScript 编译 + Vite 生产打包
npm run preview  # 本地预览生产产物
```

## 内容维护索引

| 文件 | 职责 |
|------|------|
| `src/config.ts` | 姓名、岗位定位、地域/到岗、首屏遥测指标、脱敏邮箱与 GitHub |
| `src/works.ts` | 五项生产交付完整档案（业务判断、边界切分、动作、风控、量化指标） |
| `src/content.ts` | FDE 边界决策模型、五大核心能力、技术栈分层、开源工具、脱敏履历与教育背景 |
| `src/components/SystemBlueprint.tsx` | 五项交付项目对应的原创定制 SVG 系统架构蓝图 |
| `public/cases/` | 健康中心预约系统双实体脱敏截图（`wellness-a/`、`wellness-b/`） |

## 路由与旧链接兼容

- `#/` — 主页（概览 → 交付案例 → 核心能力 → 开源工具 → 履历背景 → 联系）
- `#/cases/:id` — 交付档案详情深链（支持新标签打开与上下篇切换）
- 旧深链平滑兼容：`enterprise-booking → wellness-booking`、`clinic-agent` / `tcm-clinic → clinic-data-monitor`、`dm-agent` / `car-shop → 履历区`、`job-workbench` / `jd-matcher → 开源区`

## CI 与部署门禁

推送 `main` 触发 `.github/workflows/deploy.yml`：

`lint → test → build → 体积门禁（dist ≤ 4MB，主 JS gzip ≤ 100KB）→ GitHub Pages`
