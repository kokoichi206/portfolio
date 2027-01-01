---
name: update-data
description: ポートフォリオのプロフィール、技術スキル、資格、職歴、作品、執筆統計などの掲載内容を data/*.json で更新する。表示レイアウトやエージェント用スキルの変更には使わない。
---

# ポートフォリオの掲載内容の更新

依頼の対象と変更する値を確認する。対象が曖昧なら編集前に確認する。

## 更新先

| 対象       | ファイル                   | 編集時の注意                                                                                               |
| ---------- | -------------------------- | ---------------------------------------------------------------------------------------------------------- |
| profile    | `data/profile.json`        | 紹介文は `en` と `ja`、リンクは共通の `links` に置く。                                                     |
| skill      | `data/skills.json`         | `languages` は `name`、`years`（0.5 年刻み）、`level`（`main` または `sub`）。ほかの分類は文字列の配列。   |
| cert       | `data/certifications.json` | `date` は `YYYY-MM`。資格名は `name.en` と `name.ja`、略称は `abbr`。新しい順に並べる。                    |
| experience | `data/experience.json`     | `period` は `2024/05 – 2025/03`、現職は `2025/04 –` の形式。会社名、役割、説明は言語別。新しい順に並べる。 |
| project    | `data/projects.json`       | `description` は言語別。名前、技術、GitHub URL、`tier`（1 または 2）は共通。カードのリンク先は `github`。  |
| writing    | `data/writing.json`        | `stats` の該当件数だけを更新し、表示用の `+` は数値に含めない。                                            |

## 手順

1. 対象の JSON と読み込み元の Astro ページを読む。トップページでは `src/pages/[...locale].astro` が言語別の値を取り出すため、`src/types/data.ts` の表示用の型と保存形式を区別する。
2. 既存の並びとインデントを保ち、依頼の範囲を編集する。日英共通の値は両ページに反映される。経歴や実績の数値を推測で補わない。
3. `pnpm check` と `pnpm build` を実行し、変更した値が対象言語の生成結果に表示されることを確認する。トップページの出力は `dist/index.html` と `dist/ja/index.html`。
4. 変更前後の値と確認したページ、検証結果を報告する。
