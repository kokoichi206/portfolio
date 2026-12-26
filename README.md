# kokoichi206 Portfolio

[![CI](https://github.com/kokoichi206/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/kokoichi206/portfolio/actions/workflows/ci.yml)

Software Engineer のポートフォリオサイト。

**https://kokoichi206.com/**

## Tech Stack

- [Astro](https://astro.build/) 6 (Static)
- [React](https://react.dev/) 19 (Islands Architecture)
- [Tailwind CSS](https://tailwindcss.com/) 4
- [TypeScript](https://www.typescriptlang.org/)
- [Vitest](https://vitest.dev/) + Testing Library
- [oxlint](https://oxc.rs/docs/guide/usage/linter) / [oxfmt](https://oxc.rs/docs/guide/usage/formatter)

## Getting Started

```bash
pnpm install
pnpm dev        # http://localhost:4321
```

## Commands

| Command                | Description                                    |
| :--------------------- | :--------------------------------------------- |
| `pnpm dev`             | 開発サーバー起動                               |
| `pnpm build`           | 本番ビルド (`./dist/`)                         |
| `pnpm preview`         | ビルド結果のプレビュー                         |
| `pnpm lint`            | oxlint                                         |
| `pnpm fmt`             | oxfmt (自動修正)                               |
| `pnpm fmt:check`       | oxfmt (チェックのみ)                           |
| `pnpm check`           | Astro type check                               |
| `pnpm test`            | Vitest                                         |
| `pnpm storybook`       | Storybook の起動 (http://localhost:6006)       |
| `pnpm storybook:build` | Storybook の静的ビルド (`./storybook-static/`) |

## Project Structure

```
data/                   # コンテンツ JSON
  ui.json               #   見出し・ラベル・ページ情報
  profile.json          #   プロフィール・タグライン・リンク
  skills.json           #   スキル・技術スタック
  certifications.json   #   資格一覧
  experience.json       #   職務経歴
  projects.json         #   OSS / 個人プロジェクト
  writing.json          #   ブログ・執筆統計
src/
  components/           # React コンポーネントごとのディレクトリ
  layouts/              # Astro レイアウト
  pages/                # Astro ページ
  styles/               # global.css (Tailwind + テーマ変数)
  types/                # TypeScript 型定義
```

コンポーネントの実装、テスト（`*.test.tsx`）、Storybook の表示例（`*.stories.tsx`）は `src/components/<コンポーネント名>/` にまとめます。

## Updating Content

英語版は [`/`](https://kokoichi206.com/)、日本語版は [`/ja/`](https://kokoichi206.com/ja/) です。どちらも `src/pages/[...locale].astro` から静的に生成します。

文言を更新するときは `data/*.json` の `en` と `ja` を編集します。プロジェクトの URL や使用技術、執筆数は両言語で共有します。言語を追加するときは `src/i18n.ts` に言語コードと表示名を登録し、各 JSON に訳文を追加します。

| 更新内容         | 編集ファイル               |
| :--------------- | :------------------------- |
| 見出し・ラベル   | `data/ui.json`             |
| プロフィール     | `data/profile.json`        |
| スキル追加       | `data/skills.json`         |
| 資格取得         | `data/certifications.json` |
| 転職・案件追加   | `data/experience.json`     |
| プロジェクト追加 | `data/projects.json`       |
| ゲーム紹介       | `data/games.json`          |
| プライバシー     | `data/privacy.json`        |
| ブログ統計更新   | `data/writing.json`        |

## Deploy

Vercel で自動デプロイ。`main` ブランチへの push でプロダクション反映。

- 公開ドメインは `kokoichi206.com` です。DNS は Cloudflare で管理し、`kokoichi0206.work` と `www.kokoichi0206.work` からの転送は Vercel の Domains で設定します。
- Preview: PR ごとにプレビューデプロイ

## License

- サイトのコードは [MIT](./LICENSE) です。
- [Inter](https://fontsource.org/fonts/inter) は [SIL Open Font License 1.1](./public/fonts/inter-OFL.txt) です。`@fontsource-variable/inter@5.3.2` の `files/inter-latin-wght-normal.woff2` を変更せずに `src/assets/fonts/` に配置しています。
