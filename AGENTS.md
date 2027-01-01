# ポートフォリオの開発

ソフトウェアエンジニア kokoichi206 のポートフォリオサイト。トップページは英語版 `/` と日本語版 `/ja/` を同じ Astro ページから生成する。

## 非自明な前提

- コンテンツは `data/*.json` に集約する。表示する文言・プロジェクト・経歴の追加や修正は、該当する JSON を編集する。
- Astro の static output に依存する。`astro.config.mjs` に `output` 指定が無く既定の static で動いているため、SSR・API ルート・実行時のサーバー処理を持ち込まない。
- React はインタラクションを持つものだけ island 化する。現在 `client:load` を付けているのは `Header` のみで、`ThemeToggle` はその内側にある。
- 表示用の型は `src/types/data.ts` に定義する。`as` キャストは `src/pages/[...locale].astro` の JSON 読み込み箇所だけ許容する（lint では禁止していない）。
- カスタム CSS は `src/styles/global.css` にまとめる。コンポーネント側は Tailwind ユーティリティで書く。

## 外部サービス

- デプロイは Vercel。`main` への push が本番、PR がプレビューになる。リポジトリ内に Vercel の設定ファイルは無く、挙動はダッシュボード側の設定で決まる。
- 独自ドメインの DNS は Cloudflare で管理しており、リポジトリからは変更できない。

## 変更対象ごとの参照先

- `src/components/` と `src/pages/` の変更前に [コンポーネント設計](.agents/rules/component-patterns.md) を読む。
- `src/styles/` と `src/components/ThemeToggle/` の変更前に [テーマの仕組み](.agents/rules/theme-system.md) を読む。
- 掲載内容を更新するときは [update-data](.agents/skills/update-data/SKILL.md) を使う。

## 検証

`pnpm install --frozen-lockfile` で依存を用意する。CI と同じ検証は `pnpm test`、`pnpm lint`、`pnpm fmt:check`、`pnpm check`、`pnpm build`。表示を変更したら `pnpm preview` で対象ページを確認する。日英版がある場合は両方を開き、テーマ切り替えがある場合はダークとライトを往復する。
