# CLAUDE.md

ソフトウェアエンジニア kokoichi206 のポートフォリオサイト。Bento Grid のシングルページ構成。

## 非自明な前提

- コンテンツは `data/*.json` に集約する。表示する文言・プロジェクト・経歴の追加や修正は、コンポーネントではなくこの JSON を編集する。
- Astro の static output に依存する。`astro.config.mjs` に `output` 指定が無く既定の static で動いているため、SSR・API ルート・実行時のサーバー処理を持ち込まない。
- React はインタラクションを持つものだけ island 化する。現在 `client:load` を付けているのは `Header` のみで、`ThemeToggle` はその内側にある。
- JSON データの型は `src/types/data.ts` に定義する。`as` キャストは `src/pages/[...locale].astro` の JSON 読み込み箇所だけ許容する（lint では禁止していない）。
- カスタム CSS は `src/styles/global.css` にまとめる。コンポーネント側は Tailwind ユーティリティで書く。

## 外部サービス

- デプロイは Vercel。`main` への push が本番、PR がプレビューになる。リポジトリ内に Vercel の設定ファイルは無く、挙動はダッシュボード側の設定で決まる。
- 独自ドメインの DNS は Cloudflare で管理しており、リポジトリからは変更できない。

## 参照先

- コンポーネント設計: [.claude/rules/component-patterns.md](.claude/rules/component-patterns.md)
- テーマシステム（ダークモード既定、CSS 変数を `html.light` で上書きしてライト対応）: [.claude/rules/theme-system.md](.claude/rules/theme-system.md)
- 開発コマンド: `package.json` の scripts
