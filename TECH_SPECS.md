# 🛠️ 技術仕様書 (TECH_SPECS)

「末井家 大掃除クエスト」の技術的な詳細をまとめたドキュメントです。

## 1. システム構成 (Architecture)

本アプリは、フロントエンドのみで動作するサーバーレスなモダンWebアプリケーションです。

- **フロントエンド**: HTML5, CSS3, JavaScript (Vanilla JS)
- **バックエンド**: Firebase Realtime Database
- **ホスティング**: Firebase Hosting
- **状態管理**: 
  - ローカル状態は JavaScript 変数で管理。
  - セッション情報の保持に `localStorage` を使用。
  - Firebase SDK を通じたリアルタイムデータ同期。

## 2. 実装詳細 (Implementation)

### 2.1 技術スタック
- **JavaScript**: ES6+ (モジュール分割なし、`index.html` から各 JS ファイルを読み込み)
- **CSS**: Vanilla CSS (レトロゲーム風のドット絵スタイル・グリッドレイアウト)
- **Firebase SDK**: Realtime Database API を使用したリアルタイム同期

### 2.2 主要ファイル構成
- `app.js`: アプリケーションのメインロジック、DOM操作、Firebaseとの通信を担当。
- `data.js`: ステージ、タスク、ポイント設定などのマスターデータを保持。
- `firebase-config.js`: Firebase プロジェクトへの接続設定。
- `style.css`: 「レトロRPG風」を再現するための全デザイン定義。

## 3. データモデル (Data Model)

### 3.1 マスターデータ (STAGES)
`data.js` 内で定義されている定数。
```javascript
{
    id: string,      // ステージID
    name: string,    // ステージ名
    icon: string,    // アイコン (絵文字)
    floor: string,   // 階層情報
    tasks: [         // タスク配列
        {
            id: string,          // タスクID
            name: string,        // タスク名
            description: string, // 詳細説明
            items: string,       // 必要な道具
            time: string,        // 目安時間
            points: number,      // 獲得ポイント
            isBoss: boolean,     // (任意) 大ボスフラグ
            isMidBoss: boolean   // (任意) 中ボスフラグ
        }
    ]
}
```

### 3.2 Firebase スキーマ
- `/tasks`: 完了したタスクのIDをキーに、完了者とタイムスタンプを保存。
- `/users`: ユーザー名をキーに、累計ポイントと完了タスク数を保存。
- `/history`: 全ての完了履歴をシリアルに保存。

## 4. セキュリティと制限

- **データリセット**: 誤操作防止のため、特定のパスワード (`5374`) を入力した場合のみ Firebase のデータを全削除可能。
- **認証**: 簡易的な名前入力によるログイン。厳格な認証は未実装（家庭内利用を想定）。
