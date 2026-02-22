# 🏠 末井家 年末大掃除クエスト

家族で競争しながら大掃除を楽しむレトロゲーム風Webアプリ

## 📑 プロジェクト文書
- [🛠️ 技術仕様書 (TECH_SPECS.md)](./TECH_SPECS.md)
- [🎮 機能概要説明書 (FUNCTIONAL_OVERVIEW.md)](./FUNCTIONAL_OVERVIEW.md)
- [⚙️ 運用手順書 (OPERATION_MANUAL.md)](./OPERATION_MANUAL.md)

---

## 📚 基本知識

### 🌐 HTML / CSS / JavaScript - アプリの本体

| ファイル | 役割 | 例え |
|----------|------|------|
| **HTML** | 画面の構造（何を表示するか） | 家の骨組み 🏗️ |
| **CSS** | 見た目（色、サイズ、配置） | 家の内装・外装 🎨 |
| **JavaScript** | 動き（ボタンを押したら何が起きるか） | 家の電気系統 💡 |

---

### 🔥 Firebase - データの保存場所（クラウド）

```
あなたのアプリ ←→ Firebase（インターネット上のデータベース）
     ↑                    ↑
   スマホA              スマホB
     ↓                    ↓
  「タスク完了！」→ Firebaseに保存 → スマホBにも反映！
```

**Firebaseがやってくれること：**
- 📦 **データ保存**: 誰が何ポイント獲得したか
- 🔄 **リアルタイム同期**: 家族全員の画面が自動更新
- 🌐 **インターネット公開**: Firebase Hostingでアプリを公開

**もしFirebaseがなかったら？**
- 各スマホのデータがバラバラ
- ランキングが共有できない
- インターネット公開が難しい

---

### 📦 Node.js - 開発ツールを動かす環境

```
Node.js = JavaScriptをPC上で動かすための土台
```

**例え：**
- JavaScript = 日本語
- ブラウザ = 日本にいる人（日本語がわかる）
- Node.js = 海外にいる通訳（PC上でJavaScriptを理解）

**Node.jsが必要な場面：**
- Firebase CLIツールを動かす
- npmコマンドでツールをインストール
- 本格的な開発環境を作る

**今回のアプリでは：**
- アプリ自体はNode.js不要で動く
- Firebase Hostingに公開する時だけ必要

---

## 📁 ファイル一覧と役割

```
cleaning-stamp-card/
├── index.html                    ← 画面の構造
├── style.css                     ← デザイン（レトロゲーム風）
├── app.js                        ← アプリの動作ロジック
├── data.js                       ← ステージ・タスクのデータ
├── firebase-config.js            ← Firebase接続設定 ※gitignore（各自で作成）
├── firebase-config.template.js   ← firebase-config.js の記入見本
├── stages.md                     ← タスク編集用（人間が読みやすい形式）
├── qrcode.html                   ← QRコード表示ページ
├── firebase.json                 ← Firebase Hosting設定
├── .firebaserc                   ← Firebaseプロジェクト設定
└── README.md                     ← このファイル
```

---

## 🚀 初回セットアップ（リポジトリをクローンした後）

### 1. リポジトリをクローン

```bash
git clone https://github.com/takanuri-spec/ousouji_quest.git
cd ousouji_quest
```

### 2. Firebase設定ファイルを作成

`firebase-config.js` はAPIキーを含むため git 管理外です。テンプレートからコピーして作成します:

```bash
cp firebase-config.template.js firebase-config.js
```

### 3. 実際の値を書き込む

`firebase-config.js` を開き、`YOUR_API_KEY` などのプレースホルダーを実際の値に書き換えます。

値の確認場所:
```
Firebase Console → oosouji-quest
→ ⚙️ プロジェクトの設定 → 全般タブ
→「マイアプリ」→「SDK の設定と構成」
```

書き換え後のイメージ:
```javascript
const firebaseConfig = {
    apiKey: "（Firebase Consoleから取得）",
    authDomain: "oosouji-quest.firebaseapp.com",
    databaseURL: "https://oosouji-quest-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "oosouji-quest",
    // ...
};
```

> **注意**: `firebase-config.js` は `.gitignore` に含まれているため、誤って git にコミットされることはありません。

---

## 📋 今後の更新手順

### 1️⃣ タスクを追加・変更したい場合

```
stages.md を編集 → Cursorで「反映して」と伝える → data.js が更新される
```

**ポイント変更の例（stages.md内）：**
```markdown
### 換気扇掃除
- やること: フィルターとファンを掃除
- 必要なもの: 洗剤、ブラシ
- 時間: 60分
- ポイント: 200  ← この数字を変えるだけ！
- ボス: はい     ← 大ボスにする場合
```

---

### 2️⃣ ファイルを直接編集した場合

ブラウザをリロード（F5）するだけでOK！

---

### 3️⃣ ローカルでテストする場合

1. **Live Serverを起動**
   - Cursorで `index.html` を開く
   - 右下の「Go Live」をクリック
   - または拡張機能「Live Server」をインストール

2. **スマホからアクセス**
   - `qrcode.html` を開いてQRコードを読み取る
   - または `http://[PCのIPアドレス]:5500` にアクセス

3. **IPアドレスの確認方法**
   ```bash
   ipconfig | findstr /i "IPv4"
   ```

---

### 4️⃣ インターネットに公開する場合（Firebase Hosting）

**初回セットアップ：**
```bash
# Node.jsをインストール後
npm install -g firebase-tools
firebase login
firebase init hosting
```

**更新時：**
```bash
cd "C:\Users\takan\OneDrive\Documents\Cursor\exercise1\cleaning-stamp-card"
firebase deploy --only hosting
```

公開URL: `https://oosouji-quest.web.app`（設定による）

---

## 🎯 よくある操作まとめ

| やりたいこと | 方法 |
|-------------|------|
| タスクを追加 | `stages.md` を編集 → 「反映して」 |
| ポイントを変更 | `stages.md` を編集 → 「反映して」 |
| デザインを変更 | `style.css` を編集 |
| 文言を変更 | `index.html` を編集 |
| データをリセット | アプリで「データリセット」→ パスワード `5374` |
| スマホでテスト | Live Server起動 → QRコードを読み取り |
| インターネット公開 | `firebase deploy --only hosting` |

---

## 🔐 パスワード

| 用途 | パスワード |
|------|-----------|
| データリセット | `5374`（ゴミなし） |

---

## 💡 困ったときは

| 問題 | 解決方法 |
|------|---------|
| 画面が更新されない | ブラウザをリロード（F5） |
| スマホからアクセスできない | 同じWi-Fiか確認 |
| データが消えた | Firebaseコンソールで確認 |
| エラーが出た | F12でコンソールを確認 |

---

## 🔥 Firebase設定情報

```javascript
// firebase-config.js に記載（git管理外）
projectId: "oosouji-quest"
databaseURL: "https://oosouji-quest-default-rtdb.asia-southeast1.firebasedatabase.app"
```

**Firebaseコンソール:**
https://console.firebase.google.com/project/oosouji-quest

> APIキーなどの認証情報は Firebase Console のプロジェクト設定から確認してください。

---

## 📱 家族用クイックアクセス

1. `qrcode.html` を開く
2. QRコードをスマホで読み取る
3. 名前を選んでゲーム開始！

---

## 🎮 機能一覧

- ✅ 16ステージの大掃除タスク
- ✅ ポイント制（タスクごとに設定可能）
- ✅ リーダーボード（ランキング）
- ✅ 個人の掃除履歴
- ✅ 大ボス演出（換気扇 = 200pt）
- ✅ 全クリアでエンディング
- ✅ レトロゲーム風UI
- ✅ 家族でリアルタイム同期
- ✅ データリセット機能（パスワード保護）

---

作成日: 2025年11月

