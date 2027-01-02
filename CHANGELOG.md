# 版本更新日志 (Changelog)

本项目采用语义化递增版本 + Git Tag 标签管理，每次线上更新都会同步记录日志并打上对应版本标签（如 `v1.1`、`v1.2`、`v1.3`...），确保随时可一键回退到任意历史稳定版本。

---

## v1.26 — 新增隔离开关与旋转凸轮转换开关采购及品控指南页与专属配图 (2027-01-02)
- **新增深度指南页**：发布 `/guides/isolator-rotary-cam-switches/`（《Sourcing Isolator & Rotary Cam Switches in Yueqing, China: AC-23A Ratings, Contact Alloys & QC》），涵盖 `IEC 60947-3` 导轨式/箱装挂锁旋转隔离开关与 `LW26/HZ5` 多档凸轮转换开关结构与成本拆解、`AC-21A` 阻性虚标 vs. `AC-23A` 电机堵转分断降容陷阱及 `DC-PV2` 光伏直流灭弧差异、双断点 `AgNi/AgSnO2` 银合金铆接触点与 `T2` 纯铜跳线桥发热隐患、POM 耐磨凸轮定位机构、门联锁钢芯连杆与户外 `IP65` 旋转轴 O 型圈防水核验、6 项出货前称重拆解/`UL94 V-0` 灼热阻燃/200 次分合与毫欧接触电阻抽检清单、7 项 RFQ 询价要素及直连自有 Cloudflare Worker 的询盘表单
- **新增定制工业配图**：生成并引入 `assets/isolator-rotary-cam-switches-guide.jpg`（延续复古羊皮纸网格 + 深蓝画框系列风格，展现 `IP65` 红黄挂锁箱装旋转隔离开关与 `LW26` 多节蓝色凸轮转换开关外观，以及右侧内部钢芯传动轴配 EPDM O 型圈、速动储能弹簧、PA66 阻燃灭弧室、POM 凸轮片、`T2` 纯铜双断点触桥、AgNi 银合金铆接触点与纯铜短接排的等距剖视细节）
- **首页入口、目录页与全站 SEO/GEO 同步**：同步更新 `guides-data.js`、首页 `02 / Field Guides` 精选卡片、`/guides/` 分类目录页（共 15 篇指南）、Guide 14（22mm 按钮与指示灯指南）底部双向互链、`llms.txt` 及 `sitemap.xml`（扩展至 17 个正式 URL）

---

## v1.25 — 新增 22mm 工业按钮开关、急停开关与 LED 指示灯采购及品控指南页与专属配图 (2027-01-01)
- **新增深度指南页**：发布 `/guides/pushbutton-switches-pilot-lights/`（《Sourcing 22mm Pushbutton Switches, E-Stops & LED Pilot Lights in Yueqing, China: Contact Blocks, Anti-Ghosting & QC》），涵盖 `IEC 60947-5-1` 锌合金金属基座 `XB2` vs. 模块化工程塑料 `LAY5` / 卡扣式 `LA38` 结构与成本拆解、AgNi 银镍合金自清洁滑动触点对 `24V DC` PLC 微电流干电路防丢信号与 `AC-15` 接触器线圈抗浪涌粘连的双重作用、`IEC 60947-5-5` 急停开关强制断开（Direct Opening Action `→`）与防掌击底座脱落隐患、`AD16-22DS` 信号指示灯防感应电压微亮（`≤45V AC` 零鬼影）与 `X2` 安规聚丙烯电容降压电路、面板 `IP65` 硅胶轴套与 EPDM 垫圈核验、6 项出货前称重拆解/掌击测试/调压器鬼影与毫欧接触电阻抽检清单、7 项 RFQ 询价要素及直连自有 Cloudflare Worker 的询盘表单
- **新增定制工业配图**：生成并引入 `assets/pushbutton-switches-pilot-lights-guide.jpg`（延续复古羊皮纸网格 + 深蓝画框系列风格，展现 22mm `XB2` 蘑菇头急停开关配 `NO/NC` 触点模块与 `AD16-22DS` 绿色 LED 指示灯外观，以及右侧内部 EPDM/硅胶防水密封、刚性强制断开推杆、AgNi 银合金铆接触点、黄铜压线端子与含 `X2` 安规电容防鬼影电路板的等距剖视细节）
- **首页入口、目录页与全站 SEO/GEO 同步**：同步更新 `guides-data.js`、首页 `02 / Field Guides` 精选卡片、`/guides/` 分类目录页（共 14 篇指南）、Guide 13（双电源自动转换开关 ATS 指南）底部双向互链、`llms.txt` 及 `sitemap.xml`（扩展至 16 个正式 URL）

---

## v1.24 — 新增双电源自动转换开关（ATS）采购与品控指南页及专属配图 (2026-12-31)
- **新增深度指南页**：发布 `/guides/automatic-transfer-switches-ats/`（《Sourcing Automatic Transfer Switches (ATS) in Yueqing, China: PC vs. CB Class, Solenoid Coils & QC》），涵盖 `IEC 60947-6-1` 一体式电磁励磁 `PC-Class` vs. 双断路器电机驱动 `CB-Class` 结构拆解、T2 纯铜接线排与 AgSnO2/AgW 银合金触点核验、100% 纯铜脉冲电磁线圈与微动行程开关断电保护（防线圈烧毁）、`AC-33B` vs. `AC-31B` 使用类别与导轨式 63A 虚标 100A/125A 陷阱、宽电压开关电源 + MOV 防浪涌控制器 PCB（防欠压颤动与假干接点）、4P 中性线隔离与手动/自动安全联锁、6 项出货前拆解/20 次吸合耐久/调压器欠过压脱扣与工频耐压抽检清单、7 项 RFQ 询价要素及直连自有 Cloudflare Worker 的询盘表单
- **新增定制工业配图**：生成并引入 `assets/automatic-transfer-switches-ats-guide.jpg`（延续复古羊皮纸网格 + 深蓝画框系列风格，展现 4 极工业级 PC 类双电源自动转换开关外观与顶部控制端子，以及右侧内部 T2 纯铜双投触桥、银合金触点、钢质灭弧栅片、双纯铜电磁铁线圈配行程微动开关与钢质机械联锁、带 MOV 压敏电阻的控制电路板剖视细节）
- **首页入口、目录页与全站 SEO/GEO 同步**：同步更新 `guides-data.js`、首页 `02 / Field Guides` 精选卡片、`/guides/` 分类目录页（共 13 篇指南）、Guide 12（浪涌保护器 SPD 指南）底部双向互链、`llms.txt` 及 `sitemap.xml`（扩展至 15 个正式 URL）

---

## v1.23 — 新增浪涌保护器（SPD）采购与品控指南页及专属配图 (2026-12-30)
- **新增深度指南页**：发布 `/guides/surge-protection-devices-spd/`（《Sourcing Surge Protection Devices (SPDs) in Yueqing, China: MOV Grades, Thermal Disconnectors & QC》），涵盖 34S/25S 氧化锌压敏电阻（MOV）芯片尺寸核验、120°C–145°C 低温合金热脱扣与弹簧灭弧隔板安全机制、N–PE 陶瓷气体放电管（GDT）与 3+1 拓扑选型、Type 1（10/350µs）vs. Type 2（8/20µs）及 1000V/1500V 光伏直流 SPD 虚标识别、全新 PA66 UL94 V-0 阻燃插拔模块壳体、6 项出货前破坏性拆解/U1mA 压敏电压漏电流/冲击台抽检清单、7 项 RFQ 询价要素及直连自有 Cloudflare Worker 的询盘表单
- **新增定制工业配图**：生成并引入 `assets/surge-protection-devices-spd-guide.jpg`（延续复古羊皮纸网格 + 深蓝画框系列风格，展现 35mm DIN 导轨上的 4 极 3+1 插拔式浪涌保护器与遥信端子外观，以及右侧模块内部 34S 方形 MOV 芯片、热脱扣弹簧灭弧隔板、陶瓷放电管与镀银紫铜插片剖视细节）
- **首页入口、目录页与全站 SEO/GEO 同步**：同步更新 `guides-data.js`、首页 `02 / Field Guides` 精选卡片、`/guides/` 分类目录页（共 12 篇指南）、Guide 11（塑壳断路器 MCCB 指南）底部双向互链、`llms.txt` 及 `sitemap.xml`（扩展至 14 个正式 URL）

---

## v1.22 — 新增塑壳断路器（MCCB）采购与品控指南页及专属配图 (2026-12-29)
- **新增深度指南页**：发布 `/guides/mccb-molded-case-circuit-breakers/`（《Sourcing MCCBs (Molded Case Circuit Breakers) in Yueqing, China: Copper Busbars, Icu/Ics Ratings & QC》），涵盖 T2 电解纯铜导电排 vs. 黄铜/铜包钢识别、AgC/AgSnO2 主触点与 AgW 引弧触头材质、`Icu` 与 `Ics` 分断能力虚标拆解、热磁脱扣 vs. 电子式 LSI/LSIG 脱扣器差异、BMC 热固性壳体与相间隔板、6 项出货前破坏性拆解/微欧接触电阻/过载脱扣台抽检清单、7 项 RFQ 询价要素及直连自有 Cloudflare Worker 的询盘表单
- **新增定制工业配图**：生成并引入 `assets/mccb-circuit-breakers-guide.jpg`（延续复古羊皮纸网格 + 深蓝画框系列风格，展现 3 极工业塑壳断路器外观、相间隔板及内部 T2 纯铜母排、银合金触点、12 片灭弧栅片与热磁脱扣机构剖视细节）
- **首页入口、目录页与全站 SEO/GEO 同步**：同步更新 `guides-data.js`、首页 `02 / Field Guides` 精选卡片、`/guides/` 分类目录页（共 11 篇指南）、Guide 10（交流接触器指南）底部双向互链、`llms.txt` 及 `sitemap.xml`（扩展至 13 个正式 URL）

---

## v1.21 — 新增交流接触器与热过载继电器采购及品控指南页与专属配图 (2026-12-28)
- **新增深度指南页**：发布 `/guides/ac-contactors-thermal-overload-relays/`（《Sourcing AC Contactors & Thermal Overload Relays in Yueqing, China: Silver Contacts, Coil Wire & QC》），涵盖 AgSnO2/AgCdO 银合金触点 vs. 镀银铜铆钉识别、100% 无氧铜电磁线圈 vs. 铜包铝（CCA）、硅钢片铁芯与铜短路环防 50/60Hz 嗡鸣颤动、BMC/PA66 V-0 灭弧室材质、热过载继电器断相保护与环境温度补偿、6 项出货前破坏性拆解与 85%–110% Us 吸合台抽检清单、7 项 RFQ 询价要素及直连自有 Cloudflare Worker 的询盘表单
- **新增定制工业配图**：生成并引入 `assets/ac-contactors-overload-relays-guide.jpg`（延续复古羊皮纸网格 + 深蓝画框系列风格，展现 35mm DIN 导轨上的 3 极交流接触器与直插式热过载继电器组合，以及右侧接触器内部纯铜线圈、硅钢 E 型铁芯短路环、银合金触点与钢质灭弧栅片剖视细节）
- **首页入口、目录页与全站 SEO/GEO 同步**：同步更新 `guides-data.js`、首页 `02 / Field Guides` 精选卡片、`/guides/` 分类目录页（共 10 篇指南）、Guide 09（MCB/RCCB 指南）底部双向互链、`llms.txt` 及 `sitemap.xml`（扩展至 12 个正式 URL）

---

## v1.20 — 优化首页首屏蒙版对比度、副标题层次、主次按钮与移动端适配 (2026-12-28)
- **增强首屏背景蒙版对比度**：加深 Hero 区域左侧文字区与上下边缘的深海军蓝渐变遮罩（桌面端保留右侧工程师蓝图细节，移动端采用全幅均匀深色遮罩），确保前景白色标题与副标题在任意屏幕亮度下清晰易读
- **优化主标题与业务副标题层次**：放大 `.hero-title-sub` 字号至 `clamp(1.0625rem, 1.8vw, 1.35rem)` 并提高对比度，精炼英文文案自然突出 `Yueqing, Wenzhou`、`electrical sourcing`、`on-site QC inspection`、`plastic distribution boxes`、`ABS waterproof enclosures`、`PVC cable trunking`，让访客在 3 秒内看清核心业务价值
- **强化主次 CTA 视觉区分**：主按钮（`Discuss Your Sourcing Project`）升级为高亮琥珀黄（`#FCD34D`）实心按钮配深海军蓝粗体文字及悬停上浮阴影动效；次按钮（`Field Guides`）升级为等高线框幽灵按钮，主次引导更清晰
- **完善窄屏移动端适配**：优化移动端首屏标题字号下限、垂直间距、双按钮堆叠宽度及底部 4 个信任锚点（含双列平板断点下边框对齐）

---

## v1.19 — 新增 MCB 微型断路器与 RCCB 漏电断路器采购及品控指南页与专属配图 (2026-12-27)
- **新增深度指南页**：发布 `/guides/mcb-rccb-circuit-breakers/`（《Sourcing MCBs & RCCBs in Yueqing, China: Contact Alloys, Breaking Capacity (6kA/10kA) & QC》），涵盖 AgSnO2/AgC 银合金触点 vs. 镀银铜铆钉识别、9–13 片灭弧栅片与真 6kA/10kA 分断能力核验、纯铜磁脱扣线圈 vs. 铜包铝（CCA）、Type A vs. Type AC 漏电互感器、PA66 V-0 壳体铆接公差、6 项出货前破坏性拆解与脱扣校准台抽检清单、7 项 RFQ 询价要素及直连自有 Cloudflare Worker 的询盘表单
- **新增定制工业配图**：生成并引入 `assets/mcb-rccb-circuit-breakers-guide.jpg`（延续复古羊皮纸网格 + 深蓝画框系列风格，展现 35mm 钢质 DIN 导轨上的 2P RCCB 与 1P MCB 汇流排组合，以及右侧 1P 6kA 断路器内部 11 片灭弧室、纯铜线圈、铜编织软连接与双金属片剖视细节）
- **首页入口、目录页与全站 SEO/GEO 同步**：同步更新 `guides-data.js`、首页 `02 / Field Guides` 精选卡片、`/guides/` 分类目录页（共 9 篇指南）、Guide 08（DIN 导轨接线端子指南）底部双向互链、`llms.txt` 及 `sitemap.xml`（扩展至 11 个正式 URL）

---

## v1.18 — 补齐 GEO/SEO 技术配置：新增 `llms.txt`、显式放行 AI 爬虫并增强结构化数据 (2026-12-27)
- **新增 GEO 索引文件 `llms.txt`**：按 `llmstxt.org` 规范在根目录创建 `llms.txt`，以精炼 Markdown 清晰声明乐清买方侧电气采购与质检定位、`/guides/` 分类目录、核心板块入口及全部 8 篇深度指南摘要链接，方便 ChatGPT、Claude、Perplexity、Gemini 等 AI 搜索引擎精准抓取与引用
- **升级 `robots.txt` 爬虫策略**：在保留 `User-agent: *` 放行的基础上，显式声明放行 `Googlebot`、`Bingbot`、`GPTBot`、`OAI-SearchBot`、`ChatGPT-User`、`ClaudeBot`、`Claude-Web`、`PerplexityBot`、`Google-Extended` 与 `Applebot-Extended`
- **增强首页 JSON-LD 结构化数据**：将首页实体升级为 `["Organization", "ProfessionalService"]`，补充 `@id` 关联、`knowsAbout` 专业领域标签及指向 `#contact` 表单的 `contactPoint`（保持零暴露个人邮箱/WhatsApp）

---

## v1.17 — 全站接入 Cloudflare 轻量流量统计与 Microsoft Clarity 埋点 (2026-12-27)
- **接入自建 Cloudflare Worker + D1 轻量流量统计**：全站 11 个 HTML 页面（首页、`/guides/` 目录页、8 篇指南页与 `404.html`）统一引入无 Cookie、免广告拦截的 `https://chinaelectric-analytics.wzz0513-cab.workers.dev/t.js` 脚本，采集实时在线、PV/UV、停留时长、热门页、来源及边缘国家分布
- **接入 Microsoft Clarity 体验健康度埋点**：同步在全站 `<head>` 嵌入 Clarity 追踪脚本（Project ID: `zs78l7p6hz`），开启会话录屏、滚动深度、愤怒点击/无效点击/快速返回分析
- **SEO 同步**：更新 `sitemap.xml` 中全站页面 `<lastmod>` 为 `2026-12-27`

---

## v1.16 — 恢复首页与 /guides 分类目录页文章卡片缩略图 (2026-12-26)
- **补全文章缩略图元数据**：在 `guides-data.js` 与 `_drafts/*.md` 中为全部 8 篇指南关联对应 `assets/*.jpg` 缩略图路径及无障碍 `imageAlt` 文本
- **恢复图文卡片排版**：首页紧凑双列精选卡片与 `/guides/` 分类目录卡片顶部均恢复固定 `16:9` 宽高比（`object-fit: cover`）缩略图与轻缩放悬停动效，完整保留「最新 2 篇 + 热门 2–4 篇自动去重补齐」与分类实时筛选逻辑

---

## v1.15 — 优化首页文章精选展示逻辑与新增 /guides 分类目录页 (2026-12-26)
- **统一文章元数据（`guides-data.js` 与草稿 Frontmatter）**：为全站 8 篇英文指南统一结构化元数据字段（`pubDate`、`category` 严格 5 分类枚举、`views` 默认 0、`summary` 一句话摘要），并同步补全 `_drafts/*.md` Frontmatter
- **改造首页文章展示区（`index.html`）**：改为紧凑双列卡片网格并接入自动去重筛选逻辑（最新 2 篇标记 `Latest` + 剩余文章中 `views > 0` 按点击量倒序取 2–4 篇标记 `Most Read` + 数量不足时按 `pubDate` 倒序自动补齐至 4 篇无重复），底部新增 `Explore all guides by category →` 按钮直达 `/guides/`
- **新建独立分类目录页（`/guides/index.html`）**：按发布时间倒序展示全站英文指南，顶部支持 `All`、`Enclosures & Boxes`、`Cable Management`、`Accessories`、`Sourcing & QC`、`Electronics & Components` 前端实时筛选与空分类 `Coming soon` 友好提示
- **全站导航与 SEO 同步**：首页、目录页及 8 篇指南页顶部导航（桌面端与移动端）、面包屑和页脚均统一加入 `Guides` 链接指向 `/guides/`，并更新 `sitemap.xml` 至 10 个正式 URL

---

## v1.14 — 新增 DIN 导轨接线端子采购与品控指南页及专属配图 (2026-12-26)
- **新增深度指南页**：发布 `/guides/din-rail-terminal-blocks/`（《Sourcing DIN-Rail Terminal Blocks in Yueqing, China: Clamp Metallurgy, PA66 Insulation & QC》），涵盖镀锡电解铜导流条 vs. 黄铜/镀锌铁压线框对比、原生 UL94 V-0 PA66 vs. 回收尼龙识别、螺钉/弹簧/直插式工艺差异、10 极桥接件间距兼容、6 项出货前 QC 清单、RFQ 询价要素及直连自有 Cloudflare Worker 的询盘表单
- **新增定制工业配图**：生成并引入 `assets/din-rail-terminal-blocks-guide.jpg`（延续复古羊皮纸网格 + 深蓝画框系列风格，展现 35mm 钢质 DIN 导轨上的灰/蓝/黄绿 PA66 接线端子、桥接件与内部铜导流条/钢压线框剖视细节）
- **首页入口与全站 SEO 同步**：首页 `02 / Field Guides` 新增 Guide 08 卡片入口，补齐 Guide 07（IEC 60309 工业插头插座指南）底部互链，并更新 `sitemap.xml` 至 9 个正式 URL 及最新 `<lastmod>`

---

## v1.13 — 新增 IEC 60309 工业防水插头插座采购与品控指南页及专属配图 (2026-12-25)
- **新增深度指南页**：发布 `/guides/iec-60309-industrial-plugs-sockets/`（《Sourcing IEC 60309 Industrial Plugs & Sockets in Yueqing, China: Pin Alloys, IP67 Seals & QC》），涵盖 PA66 vs. PP 壳体与接触件耐热对比、HPb59-1 黄铜插针与插套弹簧圈核验、IP44 vs. IP67 密封结构、IEC 60309-2 时钟位编码、6 项出货前 QC 清单、RFQ 询价要素及直连自有 Cloudflare Worker 的询盘表单
- **新增定制工业配图**：生成并引入 `assets/iec-60309-industrial-plugs-sockets-guide.jpg`（延续复古羊皮纸网格 + 深蓝画框系列风格，展现 32A 400V IP67 工业防水插头与带翻盖法兰插座的黄铜插针、卡口 O 型密封圈与尾部压紧防水接头）
- **首页入口与全站 SEO 同步**：首页 `02 / Field Guides` 新增 Guide 07 卡片入口，补齐 Guide 06（IP68 防水电缆接头指南）底部互链，并更新 `sitemap.xml` 至 8 个正式 URL 及最新 `<lastmod>`

---

## v1.12 — 新增 IP68 防水电缆接头采购与品控指南页及专属配图 (2026-12-24)
- **新增深度指南页**：发布 `/guides/ip68-waterproof-cable-glands/`（《Sourcing IP68 Waterproof Cable Glands in Yueqing, China: Nylon PA66 vs. Brass, Thread Standards & QC》），涵盖原生 PA66 尼龙 vs. 回收料 vs. 镀镍黄铜对比、EPDM/NBR 密封圈与垫片核验、Metric（M）/PG/NPT 螺纹规范、5 项出货前 QC 清单、RFQ 询价要素及直连自有 Cloudflare Worker 的询盘表单
- **新增定制工业配图**：生成并引入 `assets/ip68-waterproof-cable-glands-guide.jpg`（延续复古羊皮纸网格 + 深蓝画框系列风格，展现 PA66 尼龙防水接头爆炸结构与镀镍黄铜防水接头细节）
- **首页入口与全站 SEO 同步**：首页 `02 / Field Guides` 新增 Guide 06 卡片入口，补齐塑料配电箱指南页互链，并更新 `sitemap.xml` 至 7 个正式 URL 及最新 `<lastmod>`

---

## v1.11 — 新增塑料配电箱采购与品控指南页及专属配图 (2026-12-23)
- **新增深度指南页**：发布 `/guides/plastic-distribution-boxes/`（《Sourcing Plastic Distribution Boxes in Yueqing, China: DIN-Rail Specs, Flame Ratings & QC》），涵盖 ABS vs. 阻燃 PC/ABS 材质与灼热丝等级对比、明装/暗装结构隐患、DIN 导轨与铜排五金核验、6 项出货前 QC 清单、RFQ 询价要素及直连自有 Cloudflare Worker 的询盘表单
- **新增定制工业配图**：生成并引入 `assets/plastic-distribution-boxes-guide.jpg`（延续复古羊皮纸网格 + 深蓝画框系列风格，展现 12 回路塑料配电箱内部 35mm DIN 导轨、黄铜 N/PE 排、PU 发泡密封圈与透明 PC 翻盖）
- **首页入口与全站 SEO 同步**：首页 `02 / Field Guides` 新增 Guide 05 卡片入口，更新 `sitemap.xml` 至 6 个正式 URL 及最新 `<lastmod>`，并将本地草稿目录 `_drafts/` 加入 `.gitignore`

---

## v1.10 — 新增防水箱四大材质对比选型指南与 2×2 四篇互链矩阵 (2026-12-11)
- **新增深度指南页**：发布 `/guides/enclosure-materials-comparison/`（《Metal vs. Aluminum vs. Plastic Waterproof Enclosures: A Yueqing Sourcing Guide》），含目录导览、四大材质对比矩阵、正文内链（联动 ABS 指南与 PSI 指南）及直连自有 Cloudflare Worker 的选型询盘表单（并修正原文第二段 `运行中` 笔误为 `Working`）
- **新增定制工业配图**：生成并引入 `assets/enclosure-materials-comparison-guide.jpg`（延续复古羊皮纸网格 + 深蓝画框系列风格，同框展示喷塑冷轧钢、拉丝不锈钢、压铸铝与 ABS+透明 PC 盖四种防水箱）
- **2×2 对称排版与全站四篇互链**：首页 `02 / Field Guides` 调整为对称 2×2 四篇矩阵展示；四篇指南全部打通双向推荐与底部快捷链接，并更新 `sitemap.xml` 至 5 个正式 URL

---

## v1.9 — 新增乐清出货前验货（PSI）指南及三篇指南三角内链闭环 (2026-12-11)
- **新增深度指南页**：发布 `/guides/yueqing-pre-shipment-inspection/`（《Pre-Shipment Inspection (PSI) in Yueqing: Managing Defect Rates, Spare Hardware & Contract Standards》），包含目录导览、PSI 决策矩阵表、PO 合同三条护城河及直连自有 Cloudflare Worker 的验货预约表单（并修正原文第二段 `运行中` 笔误为 `Working`）
- **新增定制工业配图**：生成并引入 `assets/yueqing-psi-inspection-guide.jpg`（延续复古羊皮纸网格 + 深蓝画框系列风格，展现抽箱外贸纸箱、游标卡尺与透明备用五金配件包）
- **三篇指南三角内链闭环**：首页 `02 / Field Guides` 升级为桌面三列卡片并排展示；3 篇指南底部均升级为双卡片 `Related Field Guides` 互相推荐矩阵，并同步更新 `sitemap.xml` 至 4 个正式 URL

---

## v1.8 — 新增 PVC 线槽采购指南、定制配图及全站文章内链闭环 (2026-12-11)
- **新增深度指南页**：发布 `/guides/pvc-cable-trunking/`（《Sourcing PVC Cable Trunking from China: Batch Consistency, Freight Math & Real-World QC》），包含目录导览、对比策略表、3 步出货前核验清单及直连自有 Cloudflare Worker 的询盘表单
- **新增定制工业配图**：生成并引入 `assets/pvc-cable-trunking-guide.jpg`（与官网和 ABS 指南保持一致的复古羊皮纸网格 + 深蓝边框工业风插图）
- **首页升级与内链闭环**：首页 `02 / Field Guides` 升级为双列卡片展示；在 ABS 防水盒指南与 PVC 线槽指南两篇文章底部双向补齐 `Related Field Guides` 互相推荐内链模块，并同步更新 `sitemap.xml` 与 `Article` / `BreadcrumbList` 结构化数据

---

## v1.7 — 精简首页结构，移除 02 产品重点区块 (2026-12-07)
- **移除产品重点区块**：按用户需求完整删除首页 `02 / Product Focus` 区块，保留其余全部内容模块
- **排版与导航顺延**：将 `Field Guides` 专栏顺延为 `02 / Field Guides` 并切换暖灰底色（`section-alt`），保持首页交替视觉节奏；同步清理首页与指南页顶部导航、移动端抽屉、Hero 副按钮和页脚中的 `#products` 旧锚点链接

---

## v1.6 — 全站基础 SEO 体检与深度优化 (2026-12-07)
- **精准 Meta 与 Title 长度控制**：将首页与指南页 `<title>` 优化至 63–64 字符、`<meta name="description">` 优化至 149–150 字符，完整覆盖 `Yueqing electrical sourcing`、`ABS waterproof enclosures`、`PVC cable trunking`、`plastic distribution boxes` 等 B2B 核心词且避免在 Google 搜索结果中被截断
- **强化 H1 语义与唯一性**：全站每页保持唯一规范 `<h1>`，在首页 Hero 主标题内补充清晰可见的电气采购副标题，提升核心关键词权重
- **补齐结构化数据与抓取规范**：首页新增 `WebSite` 与 `FAQPage` JSON-LD，指南页新增 `BreadcrumbList` JSON-LD，补齐 `og:site_name` / `og:locale` / `og:image:alt`；修复 `404.html` 深层路径样式引用并添加 `noindex, follow`；核验 `robots.txt` 与 `sitemap.xml` 格式零报错

---

## v1.5 — 接入自有 Cloudflare Worker 私有表单邮件接口 (2026-12-07)
- **零第三方依赖高可用架构**：替换在实测中出现 521 宕机的 FormSubmit，全面接入自有 Cloudflare Worker（`chinaelectric-inquiry`）+ Cloudflare Email Routing 原生发信通道，每日 10 万次免费额度、不依赖第三方表单平台
- **直达 Gmail 且支持一键回复**：发件人使用已验证域名 `noreply@chinaelectricguide.com` 并自动附带买家 `Reply-To`，站长在 `wzz0513@gmail.com` 可直接点击回复海外买家，同时网页代码依然零暴露个人邮箱与 WhatsApp 号码

---

## v1.4 — 切换表单后端为免费 FormSubmit 并对接 Cloudflare 转发 (2026-12-07)
- **替换表单通道**：将首页与指南页表单从旧 Web3Forms 切换为免费不限次数的 **FormSubmit**（`https://formsubmit.co/ajax/info@chinaelectricguide.com`），配合 Cloudflare Email Routing 自动转发至 `wzz0513@gmail.com`
- **保留零曝光安全**：网页中不出现站长个人 Gmail 和 WhatsApp 号码，并内置 `_honey` 蜜罐防垃圾机制与表格化邮件模板（`_template=table`）

---

## v1.3 — 升级 100% 纯表单防骚扰联系模式 (2026-12-07)
- **零曝光防骚扰**：彻底移除首页与文章页上的明文手机号、WhatsApp 链接及未开通 MX 记录的 `info@chinaelectricguide.com` 邮箱链接，防止爬虫抓取与诈骗骚扰，同时避免客户发错邮箱退信
- **双向高效建联**：在首页询盘表单与文章页 QC 清单表单中新增「Your WhatsApp / Phone (optional)」选填栏，由真实买家主动留号，站长筛选后再主动联系
- **优化表单交互**：清理 `script.js` 中的旧邮箱回退逻辑，全部统一走 Web3Forms 安全异步投递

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
