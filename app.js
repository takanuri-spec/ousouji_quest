// 末井家 大掃除スタンプカード - メインアプリケーション（ポイント＆ランキング版）

// ===== 状態管理 =====
let currentUser = null;         // ログイン中のユーザー名
let completedTasks = [];        // 全体の完了タスクID
let allUsers = {};              // 全ユーザーのデータ {name: {points, taskCount}}
let userHistory = [];           // 現在のユーザーの履歴
let currentStage = null;
let currentTask = null;

// ===== DOM要素 =====
const screens = {
    login: document.getElementById('login-screen'),
    main: document.getElementById('main-screen'),
    stageSelect: document.getElementById('stage-select-screen'),
    task: document.getElementById('task-screen'),
    history: document.getElementById('history-screen'),
    ending: document.getElementById('ending-screen')
};

const elements = {
    // ログイン
    playerNameInput: document.getElementById('player-name'),
    loginBtn: document.getElementById('login-btn'),
    quickLoginBtns: document.querySelectorAll('.btn-quick-login'),
    
    // メイン画面
    currentUserName: document.getElementById('current-user-name'),
    currentUserPoints: document.getElementById('current-user-points'),
    logoutBtn: document.getElementById('logout-btn'),
    leaderboard: document.getElementById('leaderboard'),
    gotoStagesBtn: document.getElementById('goto-stages-btn'),
    gotoHistoryBtn: document.getElementById('goto-history-btn'),
    
    // ステージ選択
    backToMainBtn: document.getElementById('back-to-main-btn'),
    stageGrid: document.querySelector('.stage-grid'),
    completedCount: document.getElementById('completed-count'),
    totalCount: document.getElementById('total-count'),
    
    // タスク
    backBtn: document.getElementById('back-btn'),
    taskList: document.querySelector('.task-list'),
    stageTitle: document.getElementById('stage-title'),
    
    // 履歴
    backToMainBtn2: document.getElementById('back-to-main-btn2'),
    historyTotalPoints: document.getElementById('history-total-points'),
    historyTaskCount: document.getElementById('history-task-count'),
    historyTableBody: document.getElementById('history-table-body'),
    
    // モーダル
    modal: document.getElementById('task-modal'),
    modalTitle: document.getElementById('modal-task-title'),
    modalDescription: document.getElementById('modal-task-description'),
    modalItems: document.getElementById('modal-task-items'),
    modalTime: document.getElementById('modal-task-time'),
    modalPoints: document.getElementById('modal-task-points'),
    modalCloseBtn: document.getElementById('modal-close-btn'),
    modalCompleteBtn: document.getElementById('modal-complete-btn'),
    
    // 完了演出
    completeOverlay: document.getElementById('complete-overlay'),
    earnedPointsValue: document.getElementById('earned-points-value'),
    completeOkBtn: document.getElementById('complete-ok-btn'),
    
    // エンディング
    restartBtn: document.getElementById('restart-btn'),
    
    // リセット
    resetBtn: document.getElementById('reset-btn'),
    resetModal: document.getElementById('reset-modal'),
    resetPassword: document.getElementById('reset-password'),
    resetCancelBtn: document.getElementById('reset-cancel-btn'),
    resetConfirmBtn: document.getElementById('reset-confirm-btn')
};

// ===== 画面切り替え =====
function showScreen(screenName) {
    Object.values(screens).forEach(screen => {
        screen.classList.remove('active');
    });
    screens[screenName].classList.add('active');
}

// ===== ログイン =====
function login(name) {
    if (!name || name.trim() === '') {
        alert('名前を入力してください！');
        return;
    }
    
    currentUser = name.trim();
    localStorage.setItem('currentUser', currentUser);
    
    // ユーザーをFirebaseに登録（存在しなければ）
    usersRef.child(currentUser).once('value', (snapshot) => {
        if (!snapshot.exists()) {
            usersRef.child(currentUser).set({
                points: 0,
                taskCount: 0,
                createdAt: Date.now()
            });
        }
    });
    
    updateUserDisplay();
    showScreen('main');
}

function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    showScreen('login');
}

function updateUserDisplay() {
    if (currentUser && allUsers[currentUser]) {
        elements.currentUserName.textContent = currentUser;
        elements.currentUserPoints.textContent = `${allUsers[currentUser].points || 0} pt`;
    } else if (currentUser) {
        elements.currentUserName.textContent = currentUser;
        elements.currentUserPoints.textContent = '0 pt';
    }
}

// ===== Firebase データ同期 =====
function setupFirebaseSync() {
    // 完了タスクの同期
    tasksRef.on('value', (snapshot) => {
        const data = snapshot.val();
        completedTasks = data ? Object.keys(data) : [];
        
        if (screens.stageSelect.classList.contains('active')) {
            renderStages();
        }
        if (screens.task.classList.contains('active') && currentStage) {
            renderTasks(currentStage);
        }
    });
    
    // ユーザーデータの同期
    usersRef.on('value', (snapshot) => {
        allUsers = snapshot.val() || {};
        updateUserDisplay();
        renderLeaderboard();
    });
    
    // 履歴の同期
    historyRef.on('value', (snapshot) => {
        const data = snapshot.val() || {};
        // 現在のユーザーの履歴をフィルタリング
        userHistory = Object.values(data)
            .filter(h => h.user === currentUser)
            .sort((a, b) => b.timestamp - a.timestamp);
        
        if (screens.history.classList.contains('active')) {
            renderHistory();
        }
    });
}

// ===== リーダーボード =====
function renderLeaderboard() {
    elements.leaderboard.innerHTML = '';
    
    // ユーザーをポイント順にソート
    const sortedUsers = Object.entries(allUsers)
        .map(([name, data]) => ({ name, points: data.points || 0, taskCount: data.taskCount || 0 }))
        .sort((a, b) => b.points - a.points);
    
    sortedUsers.forEach((user, index) => {
        const rank = index + 1;
        const item = document.createElement('div');
        item.className = `leaderboard-item ${rank <= 3 ? `rank-${rank}` : ''} ${user.name === currentUser ? 'current-user' : ''}`;
        
        let rankEmoji = rank;
        if (rank === 1) rankEmoji = '🥇';
        else if (rank === 2) rankEmoji = '🥈';
        else if (rank === 3) rankEmoji = '🥉';
        
        item.innerHTML = `
            <div class="rank-badge">${rankEmoji}</div>
            <span class="player-name">${user.name}</span>
            <span class="player-points">${user.points} pt</span>
        `;
        elements.leaderboard.appendChild(item);
    });
    
    if (sortedUsers.length === 0) {
        elements.leaderboard.innerHTML = '<p style="text-align:center;color:#888;">まだ誰もいません</p>';
    }
}

// ===== 履歴画面 =====
function renderHistory() {
    // 合計を計算
    const totalPoints = userHistory.reduce((sum, h) => sum + (h.points || 0), 0);
    const taskCount = userHistory.length;
    
    elements.historyTotalPoints.textContent = `${totalPoints} pt`;
    elements.historyTaskCount.textContent = `${taskCount} 個`;
    
    // テーブルを生成
    elements.historyTableBody.innerHTML = '';
    
    userHistory.forEach(record => {
        const row = document.createElement('tr');
        const date = new Date(record.timestamp);
        const dateStr = `${date.getMonth() + 1}/${date.getDate()} ${date.getHours()}:${String(date.getMinutes()).padStart(2, '0')}`;
        
        row.innerHTML = `
            <td>${record.taskName}</td>
            <td>${dateStr}</td>
            <td class="points-cell">+${record.points} pt</td>
        `;
        elements.historyTableBody.appendChild(row);
    });
    
    if (userHistory.length === 0) {
        elements.historyTableBody.innerHTML = '<tr><td colspan="3" style="text-align:center;color:#888;">まだ掃除していません</td></tr>';
    }
}

// ===== 効果音 =====
function playSound(type) {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        if (type === 'complete') {
            oscillator.frequency.setValueAtTime(523.25, audioContext.currentTime);
            oscillator.frequency.setValueAtTime(659.25, audioContext.currentTime + 0.15);
            oscillator.frequency.setValueAtTime(783.99, audioContext.currentTime + 0.30);
            oscillator.frequency.setValueAtTime(1046.50, audioContext.currentTime + 0.45);
            gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
            gainNode.gain.setValueAtTime(0.01, audioContext.currentTime + 0.8);
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.8);
        } else if (type === 'fanfare') {
            const notes = [523.25, 659.25, 783.99, 1046.50, 783.99, 1046.50];
            notes.forEach((freq, i) => {
                oscillator.frequency.setValueAtTime(freq, audioContext.currentTime + i * 0.2);
            });
            gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
            gainNode.gain.setValueAtTime(0.01, audioContext.currentTime + 1.5);
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 1.5);
        }
    } catch (e) {
        console.log('効果音エラー:', e);
    }
}

// ===== ステージ関連 =====
function isStageCompleted(stage) {
    return stage.tasks.every(task => completedTasks.includes(task.id));
}

function getCompletedStagesCount() {
    return STAGES.filter(stage => isStageCompleted(stage)).length;
}

function renderStages() {
    elements.stageGrid.innerHTML = '';
    
    STAGES.forEach(stage => {
        const isCompleted = isStageCompleted(stage);
        const completedTaskCount = stage.tasks.filter(t => completedTasks.includes(t.id)).length;
        
        const card = document.createElement('div');
        card.className = `stage-card ${isCompleted ? 'completed' : ''}`;
        card.innerHTML = `
            <div class="stage-icon">${stage.icon}</div>
            <div class="stage-name">${stage.name}</div>
            <div class="stage-floor">${stage.floor}</div>
            <div class="stage-progress">${completedTaskCount}/${stage.tasks.length}</div>
        `;
        card.addEventListener('click', () => openStage(stage));
        elements.stageGrid.appendChild(card);
    });
    
    elements.completedCount.textContent = getCompletedStagesCount();
    elements.totalCount.textContent = STAGES.length;
}

function openStage(stage) {
    currentStage = stage;
    elements.stageTitle.textContent = `${stage.icon} ${stage.name}`;
    renderTasks(stage);
    showScreen('task');
}

// ===== タスク関連 =====
function renderTasks(stage) {
    elements.taskList.innerHTML = '';
    
    stage.tasks.forEach(task => {
        const isCompleted = completedTasks.includes(task.id);
        const isBoss = task.isBoss === true;
        const isMidBoss = task.isMidBoss === true;
        
        const item = document.createElement('div');
        item.className = `task-item ${isCompleted ? 'completed' : ''} ${isBoss ? 'boss' : ''} ${isMidBoss ? 'mid-boss' : ''}`;
        
        const stampIcon = isCompleted ? '✓' : (isBoss ? '👹' : (isMidBoss ? '💀' : '○'));
        
        item.innerHTML = `
            <div class="task-stamp">${stampIcon}</div>
            <div class="task-info">
                <div class="task-name">${task.name}</div>
                <div class="task-time">⏱️ ${task.time}</div>
            </div>
            <div class="task-points">${task.points} pt</div>
        `;
        item.addEventListener('click', () => openTaskModal(task));
        elements.taskList.appendChild(item);
    });
}

function openTaskModal(task) {
    currentTask = task;
    elements.modalTitle.textContent = task.name;
    elements.modalDescription.textContent = task.description;
    elements.modalItems.textContent = task.items;
    elements.modalTime.textContent = task.time;
    elements.modalPoints.textContent = `${task.points} pt`;
    
    const modalContent = document.querySelector('.modal-content');
    if (task.isBoss) {
        modalContent.classList.add('boss');
        modalContent.classList.remove('mid-boss');
    } else if (task.isMidBoss) {
        modalContent.classList.add('mid-boss');
        modalContent.classList.remove('boss');
    } else {
        modalContent.classList.remove('boss');
        modalContent.classList.remove('mid-boss');
    }
    
    if (completedTasks.includes(task.id)) {
        elements.modalCompleteBtn.textContent = '完了済み ✓';
        elements.modalCompleteBtn.disabled = true;
        elements.modalCompleteBtn.style.opacity = '0.5';
    } else {
        elements.modalCompleteBtn.textContent = (task.isBoss || task.isMidBoss) ? '討伐する！' : '完了！';
        elements.modalCompleteBtn.disabled = false;
        elements.modalCompleteBtn.style.opacity = '1';
    }
    
    elements.modal.classList.add('active');
}

// ===== タスク完了 =====
function completeTask() {
    if (!currentTask || completedTasks.includes(currentTask.id)) return;
    
    const isBoss = currentTask.isBoss === true;
    const points = currentTask.points || 0;
    
    // Firebaseに保存
    // 1. 完了タスクに追加
    tasksRef.child(currentTask.id).set({
        completedBy: currentUser,
        timestamp: Date.now()
    });
    
    // 2. ユーザーのポイントを更新
    const currentPoints = allUsers[currentUser]?.points || 0;
    const currentTaskCount = allUsers[currentUser]?.taskCount || 0;
    usersRef.child(currentUser).update({
        points: currentPoints + points,
        taskCount: currentTaskCount + 1
    });
    
    // 3. 履歴に追加
    historyRef.push({
        user: currentUser,
        taskId: currentTask.id,
        taskName: currentTask.name,
        points: points,
        timestamp: Date.now()
    });
    
    // モーダルを閉じる
    elements.modal.classList.remove('active');
    
    // 完了演出
    elements.earnedPointsValue.textContent = points;
    
    if (isBoss) {
        elements.completeOverlay.classList.remove('mid-boss-defeat');
        elements.completeOverlay.classList.add('boss-defeat');
        document.querySelector('.complete-content h2').textContent = '大ボス討伐！！';
        document.querySelector('.complete-stamp').textContent = '🏆';
        playSound('fanfare');
    } else if (currentTask.isMidBoss) {
        elements.completeOverlay.classList.remove('boss-defeat');
        elements.completeOverlay.classList.add('mid-boss-defeat');
        document.querySelector('.complete-content h2').textContent = '中ボス撃破！';
        document.querySelector('.complete-stamp').textContent = '⚔️';
        playSound('fanfare');
    } else {
        elements.completeOverlay.classList.remove('boss-defeat');
        elements.completeOverlay.classList.remove('mid-boss-defeat');
        document.querySelector('.complete-content h2').textContent = 'Good Job!';
        document.querySelector('.complete-stamp').textContent = '✅';
        playSound('complete');
    }
    
    elements.completeOverlay.classList.add('active');
}

function closeCompleteOverlay() {
    elements.completeOverlay.classList.remove('active');
    
    if (currentStage) {
        renderTasks(currentStage);
    }
    
    // 全クリアチェック
    if (getCompletedStagesCount() === STAGES.length) {
        setTimeout(() => {
            playSound('fanfare');
            showScreen('ending');
        }, 500);
    }
}

// ===== イベントリスナー =====
// ログイン
elements.loginBtn.addEventListener('click', () => {
    login(elements.playerNameInput.value);
});

elements.playerNameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        login(elements.playerNameInput.value);
    }
});

elements.quickLoginBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        login(btn.dataset.name);
    });
});

// ログアウト
elements.logoutBtn.addEventListener('click', logout);

// ナビゲーション
elements.gotoStagesBtn.addEventListener('click', () => {
    renderStages();
    showScreen('stageSelect');
});

elements.gotoHistoryBtn.addEventListener('click', () => {
    renderHistory();
    showScreen('history');
});

elements.backToMainBtn.addEventListener('click', () => {
    showScreen('main');
});

elements.backToMainBtn2.addEventListener('click', () => {
    showScreen('main');
});

elements.backBtn.addEventListener('click', () => {
    renderStages();
    showScreen('stageSelect');
});

// モーダル
elements.modalCloseBtn.addEventListener('click', () => {
    elements.modal.classList.remove('active');
});

elements.modalCompleteBtn.addEventListener('click', completeTask);

elements.completeOkBtn.addEventListener('click', closeCompleteOverlay);

elements.modal.addEventListener('click', (e) => {
    if (e.target === elements.modal) {
        elements.modal.classList.remove('active');
    }
});

// エンディング
elements.restartBtn.addEventListener('click', () => {
    showScreen('main');
});

// リセット機能
elements.resetBtn.addEventListener('click', () => {
    elements.resetPassword.value = '';
    elements.resetModal.classList.add('active');
});

elements.resetCancelBtn.addEventListener('click', () => {
    elements.resetModal.classList.remove('active');
});

elements.resetConfirmBtn.addEventListener('click', () => {
    const password = elements.resetPassword.value;
    if (password === '5374') {
        // 全データをリセット
        resetAllData();
        elements.resetModal.classList.remove('active');
        alert('データをリセットしました！');
    } else {
        alert('パスワードが ちがいます！');
        elements.resetPassword.value = '';
    }
});

// リセットモーダル外クリックで閉じる
elements.resetModal.addEventListener('click', (e) => {
    if (e.target === elements.resetModal) {
        elements.resetModal.classList.remove('active');
    }
});

// 全データリセット関数
function resetAllData() {
    // Firebaseのデータを削除
    tasksRef.remove();
    usersRef.remove();
    historyRef.remove();
    
    // ローカル状態をクリア
    completedTasks = [];
    allUsers = {};
    userHistory = [];
    
    // 画面を更新
    renderLeaderboard();
    updateUserDisplay();
}

// ===== 初期化 =====
function init() {
    setupFirebaseSync();
    
    // 前回のログイン情報を復元
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = savedUser;
        updateUserDisplay();
        showScreen('main');
    }
    
    console.log('🏠 末井家 大掃除スタンプカード 起動！');
}

init();
