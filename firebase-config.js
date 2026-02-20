// Firebase設定
const firebaseConfig = {
    apiKey: "AIzaSyDyijqNpf1mrMV0GOWBiMNhqKYg36bLgwg",
    authDomain: "oosouji-quest.firebaseapp.com",
    databaseURL: "https://oosouji-quest-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "oosouji-quest",
    storageBucket: "oosouji-quest.firebasestorage.app",
    messagingSenderId: "662473650584",
    appId: "1:662473650584:web:cc0749f3e5e655c24b3bed"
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
    
    console.log('🔥 Firebase初期化完了！');
} catch (error) {
    console.error('❌ Firebase初期化エラー:', error);
}
