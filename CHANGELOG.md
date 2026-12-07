# 版本更新日志 (Changelog)

本项目采用语义化递增版本 + Git Tag 标签管理，每次线上更新都会同步记录日志并打上对应版本标签（如 `v1.1`、`v1.2`、`v1.3`...），确保随时可一键回退到任意历史稳定版本。

---

## v1.2 — 新增户外 ABS 防水盒采购避坑指南与专属配图 (2026-12-07)
- **新增深度指南页**：发布 `/guides/abs-waterproof-enclosures/`（《Sourcing Outdoor ABS Waterproof Enclosures from China: 6 Insider Pitfalls Buyers Miss》），包含目录导览、对比参数表、3 步 QC 协议及内置 Web3Forms 检货清单领取表单
- **新增定制工业配图**：生成并引入 `assets/abs-enclosure-seal-guide.jpg`（展示 ABS 防水盒凹凸咬合边、PU 发泡密封圈、安装耳与配套防水接头细节）
- **首页联动与 SEO**：在首页新增 `Field Guides` 专栏入口、在 ABS 防水盒产品卡片增加指南直达链接、在导航与页脚加入指南入口，并更新 `sitemap.xml` 与 `Article` JSON-LD 结构化数据

---

## v1.1 — 上线版本 1.1 (2026-12-07)
- **定位**：China Electric Sourcing Guide 正式上线基线版本
- **核心内容**：
  - 独立生产级纯静态架构（`index.html`、`styles.css`、`script.js`），移除 Tailwind CDN 运行时依赖
  - 完整 B2B 电气采购官网模块：Hero 首屏、信任条、01 采购理念、02 三大核心产品区（含参数标签与表单预填）、03 验厂与 QC、04 工作流程、05 个人介绍、06 买家 FAQ、07 询盘表单
  - 接入 Web3Forms 异步询盘提交与邮件兜底机制
  - 完成 SEO、Open Graph、JSON-LD 结构化数据、`404.html`、`robots.txt`、`sitemap.xml`
  - 绑定自定义域名 `chinaelectricguide.com`（GitHub Pages + Cloudflare DNS）
  - 旧版 AstroWind 仓库保留于 `backup-astrowind` 分支
