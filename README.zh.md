# REGULA

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · **中文**

版本: 0.2.1 · 最后更新: 2026-11-22

🌐 https://regula.chiuta.ro

> 用一个 JSON 文件描述任何传统棋盘游戏或纸牌游戏并游玩——所有游戏共用一个规则引擎。

Trade-free: 无跟踪、无广告、无账户，可离线使用。

## 状态

Alpha 阶段，可以使用：五款经典的双人游戏可以在单个 `index.html` 中游玩（离线打开，无需服务器），对手可以是电脑或另一个人；每款游戏的规则都由引擎所用的同一份数据生成，并以八种语言写出，你也可以粘贴自己的游戏文件。限制列在下面。

## 功能

- 通过数据文件游玩五款经典游戏：Nine Men's Morris、Alquerque、Fanorona、Mū tōrere、Hnefatafl（哥本哈根规则 11 × 11，简化版）。每款游戏都有起源、对规则可靠程度的说明、关于所做选择的注释以及来源。
- 每一方都可以是真人、随机玩家或两个级别的电脑；可用鼠标、触摸或键盘走子；支持撤销、重做、提示，以及可复制的走子记录。
- 以八种语言写出所选游戏的规则，这些规则由引擎所用的同一份数据生成，因此文字与游戏不会互相矛盾。
- 你自己的游戏：以 JSON 粘贴游戏，用指出错误字段的消息进行验证，然后游玩并下载。不会上传任何内容。
- 八种语言的界面，深色与浅色主题，每个点位都有带标签的按钮（屏幕阅读器、键盘），从 360 px 宽度起即可使用；无需网络，无跟踪。
- 可作为应用安装；通过 HTTPS 提供时，首次访问后即可离线使用（service worker 保存页面；不存储或发送其他任何内容）。从下载的文件中打开时，同样可用，无需安装。

## 工作原理

- 每款游戏对应 `data/games/` 中的一个 JSON 文件，由 `schema.json` 检查；格式在 `docs/moves.md` 中说明，教程是 `docs/tutorial.md`（英文和罗马尼亚文）。
- `src/engine.mjs` 是规则引擎（无屏幕、无网络）：它编译游戏、列出合法走法、应用走法，并为电脑对手使用极小化极大算法和 alpha–beta 剪枝进行搜索。
- `src/ui.js`、`src/i18n.mjs` 和 `src/app.css` 构成界面；`node scripts/build.mjs` 构建单个 `index.html`（`--check` 验证两者是否一致）。
- `npm test` 运行引擎（手工算出的走法数量）、数据文件和文档的测试；`python scripts/validate.py` 检查 JSON 文件。开发需要 Node.js 24 或更高版本；页面本身只需要支持 ES2017 的浏览器。
- `manifest.webmanifest`、`sw.js` 和图标由 `node scripts/build.mjs` 通过共享套件（`src/app.json` 中的 `pwa`）生成；`--check` 也会验证它们，`npm test` 会检查清单、service worker 版本和 CSP 是否与页面一致。

## 限制，坦率说明

- 历史游戏是复原之作：资料不完整，每款游戏都标注了现代的取舍。这些不是比赛规则。
- Hnefatafl 经过简化：缺少盾墙吃子、边缘堡垒获胜以及包围所有防守者获胜。
- 电脑对手是一种简短的极小化极大搜索（简单：深度 2；中等：深度 5，并限制节点数）；它下得合理，但并不完美。随机级别随意走子。
- 因重复或无吃子回合而成的和棋是应用的约定，每款游戏都有标注。纸牌游戏暂时还不能玩。
- 引擎只处理网格或图形棋盘上的双人游戏；骰子、隐藏牌或更多玩家的规则还没有。
- 除 Moara (Țintar) 外，传统的罗马尼亚游戏尚缺：它们的规则没有对照资料核实。请参见未完成的任务。

## 5 分钟参与贡献

1. Fork 本仓库。
2. 将 `data/games/example.json` 复制到 `data/games/` 并编辑。
3. 运行 `python scripts/validate.py`。
4. 打开 pull request——数据贡献无需编写代码。
5. 要修改引擎或界面，请编辑 `src/`，然后运行 `npm test` 和 `node scripts/build.mjs`（参见 `CONTRIBUTING.md`）。

## 适合新手的任务

现成的任务请见 `ISSUES_GOOD_FIRST.md`。

## 许可证

代码：Apache-2.0。贡献的数据：请注明来源；除非文件另有说明，否则以相同许可证发布。

## 支持

如果这个项目对你有用，可以[请我喝杯咖啡](https://buymeacoffee.com/echo.of.the.strings)。

## 贡献者

<!-- ALL-CONTRIBUTORS-LIST:START -->
<!-- ALL-CONTRIBUTORS-LIST:END -->

在你的 pull request 中写下 `@all-contributors please add @you for data`，即可把自己加入。
