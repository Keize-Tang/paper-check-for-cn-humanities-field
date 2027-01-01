# 文科论文引注核对备忘（只读静态档案）

一个只用于分享论文引注核对成果的静态网页。逐条列出公开论文与通行典籍、书目、研究原文之间的表述差异，附中文检索词、原文短摘录与**公开原始网址**，供读者自行复核，并善意提请作者与编辑部留意。

页面不设评论区、不接受投稿、不开放访客上传任何内容；不转载论文全文，不作性质判断，不推断写作过程或主观动机。如作者、编辑部或读者提供版本依据与勘误说明，本档案将据以修订或撤下相关条目。

## 收录概览

| 档案 | 论文 | 刊物与等级 | 核对线索 |
|---|---|---|---|
| A | 《观象授时与天道秩序——昆仑文化的形成演变与文明建构》 | 《中华民族共同体研究》2026 年第 4 期，66—75 页；**CSSCI（2025—2026）扩展版来源期刊 · AMI 入库**（[国家民委公告](https://www.neac.gov.cn/seac/xwzx/202509/1182887.shtml)） | 7 处中文典籍与书目引注提请核对（A1—A7） |
| C | 《吐鲁番出土叙利亚语、粟特语、回鹘语医药文献概述》 | 《吐鲁番学研究》2026 年第 4 期，137—151 页；**省级专业期刊，未见 CSSCI / 北大核心收录记录**（[维普期刊概览](https://oa.cqvip.com/journal/89371X)） | 疑似生成式写作特征与内部一致、数字合计、著录要素线索 5 组（C1—C5） |

两份档案分开陈列，措辞限于"疑""似""建议核对"，均附公开网址；任何结论均应以原刊与作者正式说明为准。

## 网页文件

- `index.html` — 首页：收录概览（含刊物等级徽章与等级依据网址）、12 条逐字对照、30 处原始网址总表、A/C 两段善意提醒措辞、站点边界、证据文件清单；支持筛选、检索、明暗主题切换。
- `case-medicine.html` — 档案 C 独立页，与首页同一视觉体系。
- `evidence/` — 13 份英文命名的纯文本摘录，含论文原句、参考资料原文、Ctrl+F 检索词与在线核验网址。

## 一分钟可核的 4 条

1. 《山海经·西次三经》"司天之九部及帝之囿时"按通行文本为神陆吾职司，论文归于西王母。见 `evidence/A02_shanhaijing_luwu.txt`。
2. "昆仑者，天象之大也"据青海日报、新疆日报专文出自北宋司马光《集注太玄经》，论文径称《太玄经》原文。见 `evidence/A03_taixuan_simaguang.txt`。
3. 王丹、杨富学《回鹘医学与东西方医学关系考》原刊为《敦煌研究》2016 年第 4 期、119—125 页，论文脚注著录为《敦煌学辑刊》2022 年第 2 期、112~121 页。见 `evidence/C02_wangdan_yangfuxue_citation.txt`。
4. 论文称 65 件回鹘语医学写本，所列分项 13+9+5+4+32 相加为 63 件；开放获取原文另有"2 件出自《莲华心陀罗尼经》"。见 `evidence/C03_65_texts_arithmetic.txt`。

## 证据摘录清单

- `A01_shangshu_zhaogao.txt` — 《尚书·召诰》
- `A02_shanhaijing_luwu.txt` — 《山海经》陆吾与西王母
- `A03_taixuan_simaguang.txt` — 《太玄经》与司马光注
- `A04_hanshu_yutian.txt` — 《汉书·西域传》于阗里数
- `A05_xutongzhi_juan150.txt` — 《续通志》二十略目录
- `A06_jiahu_report.txt` — 《舞阳贾湖》著录
- `A07_bonpo_history.txt` — 《苯教史纲要》著录
- `C01_text_generation_clues.txt` — 疑似生成特征线索汇总
- `C02_wangdan_yangfuxue_citation.txt` — 王丹、杨富学论文著录对照
- `C03_65_texts_arithmetic.txt` — 65 件分项合计对照
- `C04_wilkens_bibliography.txt` — Wilkens 书目对照
- `C05_abstract_body_conflict.txt` — 摘要正文与方向词对照
- `C06_foreign_sources_comparison.txt` — 外文段语气与出处对照

## 上传 GitHub 的步骤（网页操作，无需编程）

1. 登录 GitHub，点右上角 **+ → New repository**。仓库名建议填英文，如 `citation-review-notes`；简介可写 `个人只读论文引注核对备忘，不接受投稿与评论`。选 **Public**，**不要**勾选 "Add a README file"，点 Create repository。
2. 在新仓库页面点 **uploading an existing file**（或 Add file → Upload files），把本文件夹里的 `index.html`、`case-medicine.html`、`README.md` 和整个 `evidence/` 目录一起拖进上传框，点 **Commit changes**。
3. 点 **Settings → Pages**，在 Build and deployment 的 Source 选 **Deploy from a branch**，Branch 选 `main`、目录选 `/ (root)`，点 Save。等 1—2 分钟，页面顶部会出现访问地址 `https://<用户名>.github.io/<仓库名>/`。
4. 点 **Settings → Features**，取消勾选 **Issues、Discussions、Wiki、Projects**（Sponsorships 可关），只保留 **Pages**。这样仓库只有上传者能提交文件，访客只能阅读，不构成论坛或用户发布平台。
5. 以后修改：在 GitHub 网页里点对应文件 → 铅笔图标编辑，或删除后重新上传覆盖；Pages 会自动更新。

## 措辞与风险边界

- 只写可逐字核对的表述差异与公开网址，用"疑""似""建议核对""欢迎补充说明"等善意提醒语气，不对论文或作者作任何定性，不推断写作过程或主观动机。
- 不转载论文全文，仅作核查所必需的适度短句引用；不设点赞点踩（纯静态无法真实统计，接入第三方互动会重新引入访客发布内容）。
- 公开讨论具体在世学者仍可能产生争议或收到平台投诉；最稳妥的防护是逐字可核、短句引用、附原始网址、不定性、留勘误更新机制。
