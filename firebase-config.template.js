// Firebase設定テンプレート
// ============================================================
// セットアップ手順:
//   1. このファイルをコピーして firebase-config.js を作成
//      cp firebase-config.template.js firebase-config.js
//   2. firebase-config.js の各値を実際の Firebase プロジェクトの値に書き換える
//   3. firebase-config.js は .gitignore に含まれているため git にはコミットされない
// ============================================================
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
    databaseURL: "https://YOUR_PROJECT_ID-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT_ID.firebasestorage.app",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID"
};

// Firebase初期化
let database;
let tasksRef;
let usersRef;
let historyRef;

try {
    firebase.initializeApp(firebaseConfig);
    database = firebase.database();

    // データベース参照
    tasksRef = database.ref('completedTasks');  // 全体の完了タスク
    usersRef = database.ref('users');            // ユーザー情報（名前、ポイント）
    historyRef = database.ref('history');        // 完了履歴（誰が、いつ、何を）

    console.log('Firebase初期化完了！');
} catch (error) {
    console.error('Firebase初期化エラー:', error);
}
