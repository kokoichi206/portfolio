---
paths:
  - src/components/**
  - src/pages/**
---

# コンポーネント設計パターン

## Astro と React の使い分け

- Astro ページでデータを組み立て、レイアウトと React コンポーネントから静的 HTML を生成する。
- ブラウザで操作する部分だけを hydrate する。現在は `Header` の `client:load` で子の `ThemeToggle` も有効になる。

## React コンポーネントの規約

- Props は interface で定義し、コンポーネントと同じファイルに置く
- データは Astro 側で JSON から読み込み、props として React に渡す
- 表示用の React コンポーネント内で JSON を直接 import しない

## スタイリング

- Tailwind ユーティリティクラスを直接使用
- ダーク/ライト対応: CSS 変数 (`--color-bg-dark` 等) が `html.light` で上書きされるため、同じクラス名で両モード対応済み
- `text-neutral-*` や `bg-surface-dark` はモード切替で自動的に色が変わる
