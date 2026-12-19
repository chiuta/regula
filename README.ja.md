# REGULA

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md) · **日本語** · [한국어](README.ko.md) · [中文](README.zh.md)

バージョン: 0.2.1 · 最終更新: 2026-11-22

🌐 https://regula.chiuta.ro

> 伝統的なボードゲームやカードゲームを JSON ファイルに記述して遊べます — すべてのゲームに共通するひとつのルールエンジン。

Trade-free: トラッキングなし、広告なし、アカウント不要、オフラインで動作します。

## ステータス

アルファ版ですが、実用になります。2 人用の古典的なゲーム 5 種が、単一の `index.html`（オフラインで、サーバーなしで開けます）の中で、コンピューターまたは別の人を相手に遊べます。各ゲームのルールは、エンジンが実際に遊ぶのと同じデータから 8 言語で書き出され、自分のゲームファイルを貼り付けることもできます。制限事項は以下に挙げています。

## できること

- データファイルから 5 つの古典的なゲームを遊べます: Nine Men's Morris、Alquerque、Fanorona、Mū tōrere、Hnefatafl（コペンハーゲン 11 × 11、簡略版）。それぞれに、起源、ルールの確かさについての記述、行った選択についての注記、出典があります。
- 各陣営は、人間、ランダムなプレイヤー、または 2 段階のコンピューターにできます。マウス、タッチ、キーボードで指せます。元に戻す、やり直す、ヒント、コピーできる棋譜も使えます。
- 選んだゲームのルールを 8 言語で書き出します。エンジンが遊ぶのと同じデータから生成されるため、文章とゲームが食い違うことはありません。
- 自分のゲーム: ゲームを JSON として貼り付け、誤りのあるフィールドを示すメッセージで検証し、遊んで、ダウンロードできます。何もアップロードされません。
- 8 言語のインターフェース、ダークテーマとライトテーマ、すべての点にラベル付きボタン（スクリーンリーダー、キーボード）、幅 360 px から動作します。ネットワークなし、トラッキングなし。
- アプリとしてインストールでき、HTTPS で配信されている場合は初回訪問後にオフラインで使えます（service worker がページを保持し、それ以外は何も保存も送信もされません）。ダウンロードしたファイルから開いても、インストールなしで同じように動作します。

## 仕組み

- ゲームごとに 1 つの JSON ファイルが `data/games/` にあり、`schema.json` で検査されます。形式は `docs/moves.md` に記載されており、チュートリアルは `docs/tutorial.md` です（英語とルーマニア語）。
- `src/engine.mjs` はルールエンジンです（画面なし、ネットワークなし）。ゲームをコンパイルし、合法手を列挙し、適用し、コンピューターの対戦相手のためにミニマックス法とアルファ・ベータ枝刈りで探索します。
- `src/ui.js`、`src/i18n.mjs`、`src/app.css` がインターフェースです。`node scripts/build.mjs` が単一の `index.html` をビルドします（`--check` は一致していることを検証します）。
- `npm test` はエンジン（手作業で算出した着手数）、データファイル、ドキュメントのテストを実行し、`python scripts/validate.py` は JSON ファイルを検査します。開発には Node.js 24 以降が必要で、ページ自体に必要なのは ES2017 に対応したブラウザーだけです。
- `manifest.webmanifest`、`sw.js`、アイコンは、共有キット（`src/app.json` の `pwa`）を通じて `node scripts/build.mjs` が生成します。`--check` はこれらも検証し、`npm test` はマニフェスト、service worker のバージョン、CSP がページと一致していることを確認します。

## 制限事項、率直に

- 歴史的なゲームは復元です。史料は不完全で、現代的な選択はゲームごとに注記されています。これは大会用のルールではありません。
- Hnefatafl は簡略化されています。盾の壁による捕獲、辺の砦による勝利、すべての守備側を包囲しての勝利はありません。
- コンピューターの対戦相手は短いミニマックス探索です（易しい: 深さ 2、普通: 深さ 5 でノード数に上限あり）。そこそこ賢く指しますが、完璧ではありません。ランダムのレベルは無作為に指します。
- 繰り返しや捕獲のない手番による引き分けはアプリの取り決めで、ゲームごとに注記されています。カードゲームはまだ遊べません。
- エンジンが扱えるのは、格子状またはグラフ状の盤での 2 人用ゲームだけです。サイコロ、伏せたカード、3 人以上のためのルールはまだありません。
- Moara (Țintar) 以外のルーマニアの伝統的なゲームはありません。ルールが史料で確認されていないためです。未解決のタスクをご覧ください。

## 5 分でできる貢献

1. このリポジトリーをフォークします。
2. `data/games/example.json` を `data/games/` にコピーして編集します。
3. `python scripts/validate.py` を実行します。
4. プルリクエストを開きます — データの貢献にコーディングは不要です。
5. エンジンやインターフェースを変更するには、`src/` を編集し、`npm test` と `node scripts/build.mjs` を実行します（`CONTRIBUTING.md` を参照）。

## 最初に取り組みやすい課題

すぐに取り組めるタスクは `ISSUES_GOOD_FIRST.md` を参照してください。

## ライセンス

コード: Apache-2.0。提供されたデータ: 出典を明記してください。ファイルに別段の記載がない限り、同じライセンスで公開されます。

## サポート

このプロジェクトが役に立ったら、[コーヒーをおごる](https://buymeacoffee.com/echo.of.the.strings)ことができます。

## コントリビューター

<!-- ALL-CONTRIBUTORS-LIST:START -->
<!-- ALL-CONTRIBUTORS-LIST:END -->

プルリクエストに `@all-contributors please add @you for data` と書いて、自分を追加してください。
