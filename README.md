# ワークショップタイマーアプリケーション

## 概要

このリポジトリは、ワークショップやグループワーク、共同作業のために特別に設計されたタイマーアプリケーションです。実用的な時間管理と魅力的な音声・視覚フィードバックを組み合わせることで、楽しく効果的な時間管理を実現します。

### 主な機能

- **柔軟なタイマー設定**: プリセット時間（1分、3分、5分、10分、15分、20分）またはカスタム時間（分・秒）を設定可能
- **直感的な操作**: スタート、一時停止、リセット機能を備えたシンプルなコントロール
- **音声フィードバック**: タイマー完了時に楽しいサウンドを再生（音量調整・ミュート機能付き）
- **視覚的な演出**: タイマー完了時に紙吹雪エフェクトを表示し、達成感を演出
- **進捗表示**: 残り時間を大きく表示し、プログレスバーで進捗を視覚化
- **状態インジケーター**: タイマーの状態（実行中、完了など）をバッジで表示
- **カラーコーディング**: 残り時間に応じて表示色が変化（通常→警告→緊急）

## ローカル環境での利用方法

### 必要な環境

- Node.js (バージョン 18 以上を推奨)
- npm (Node.js に付属)

### セットアップ手順

1. **リポジトリのクローン**
   ```bash
   git clone https://github.com/MamoruKuroda/workshop-timer-app.git
   cd workshop-timer-app
   ```

2. **依存パッケージのインストール**
   ```bash
   npm install
   ```

3. **開発サーバーの起動**
   ```bash
   npm run dev
   ```
   
   ブラウザで `http://localhost:5173` (または表示されたURL) にアクセスすると、アプリケーションが表示されます。

4. **ビルド（本番環境用）**
   ```bash
   npm run build
   ```
   
   ビルドされたファイルは `dist` フォルダに出力されます。

5. **プレビュー（ビルド後の確認）**
   ```bash
   npm run preview
   ```

### その他のコマンド

- **コードの品質チェック**: `npm run lint`
- **最適化**: `npm run optimize`

## ファイル構成の説明

```
workshop-timer-app/
├── src/                          # アプリケーションのソースコード
│   ├── App.tsx                   # メインアプリケーションコンポーネント
│   ├── main.tsx                  # エントリーポイント
│   ├── components/               # Reactコンポーネント
│   │   ├── Timer.tsx             # タイマーメインコンポーネント
│   │   └── ui/                   # UIコンポーネントライブラリ
│   │       ├── button.tsx        # ボタンコンポーネント
│   │       ├── card.tsx          # カードコンポーネント
│   │       ├── input.tsx         # 入力フィールドコンポーネント
│   │       ├── slider.tsx        # スライダーコンポーネント
│   │       ├── badge.tsx         # バッジコンポーネント
│   │       └── ...               # その他のUIコンポーネント
│   ├── lib/                      # ユーティリティとヘルパー関数
│   │   ├── utils.ts              # 汎用ユーティリティ関数
│   │   ├── confetti.ts           # 紙吹雪エフェクト機能
│   │   └── sound.ts              # サウンド管理機能
│   ├── hooks/                    # カスタムReactフック
│   ├── styles/                   # スタイルファイル
│   │   └── theme.css             # テーマとCSSカスタムプロパティ
│   ├── main.css                  # メインスタイルシート
│   └── vite-end.d.ts             # TypeScript型定義ファイル
│
├── public/                       # 静的アセット（存在する場合）
│
├── index.html                    # HTMLエントリーポイント
├── package.json                  # プロジェクト設定と依存関係
├── package-lock.json             # 依存関係のロックファイル
├── vite.config.ts                # Vite設定ファイル
├── tsconfig.json                 # TypeScript設定ファイル
├── tailwind.config.js            # Tailwind CSS設定ファイル
├── components.json               # UIコンポーネント設定
├── theme.json                    # テーマカスタマイズ設定
├── PRD.md                        # プロダクト要件定義書
├── README.md                     # このファイル
├── LICENSE                       # ライセンス情報
└── SECURITY.md                   # セキュリティポリシー
```

### 主要ファイルの詳細

- **`src/components/Timer.tsx`**: タイマーのメインロジックとUIを含む中心的なコンポーネント
- **`src/lib/confetti.ts`**: タイマー完了時の紙吹雪アニメーション機能を実装
- **`src/lib/sound.ts`**: 音声再生を管理するSoundManagerクラス
- **`PRD.md`**: 製品の設計思想、機能要件、デザイン方針を詳細に記載
- **`vite.config.ts`**: ビルドツール（Vite）の設定、プラグインの設定を含む
- **`tailwind.config.js`**: Tailwind CSSのカスタマイズ設定（カラー、スペーシングなど）

## 技術スタック

- **フレームワーク**: React 19.0
- **言語**: TypeScript
- **ビルドツール**: Vite 6.x
- **スタイリング**: Tailwind CSS 4.x
- **UIコンポーネント**: Radix UI
- **アイコン**: Phosphor Icons、Lucide React
- **アニメーション**: Framer Motion

## ライセンス

このプロジェクトのSpark Templateリソースは、MIT License の下でライセンスされています。Copyright GitHub, Inc.

詳細は [LICENSE](./LICENSE) ファイルをご確認ください。
