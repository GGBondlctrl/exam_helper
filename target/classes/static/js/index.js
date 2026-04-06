/**
 * AI学伴考试系统 - 首页逻辑 v2
 *
 * @description 处理首页功能：仪表盘、卡片导航、模态框、考试生成等
 * @author exam_helper
 * @since 2.0.0
 */

// ========================================
// DOM 元素引用
// ========================================
const profileBtn = document.getElementById('profileBtn');
const openSelectBtn = document.getElementById('openSelectBtn');
const viewReportsBtn = document.getElementById('viewReportsBtn');
const viewWrongBookBtn = document.getElementById('viewWrongBookBtn');
const openAITutorBtn = document.getElementById('openAITutor');
const aiTutorBtn = document.getElementById('aiTutorBtn');
const selectModal = document.getElementById('selectModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const gradeSelect = document.getElementById('gradeSelect');
const subjectSelect = document.getElementById('subjectSelect');
const generateExamBtn = document.getElementById('generateExamBtn');
const toast = document.getElementById('toast');
const recentList = document.getElementById('recentList');
const confirmModal = document.getElementById('confirmModal');
const confirmMessage = document.getElementById('confirmMessage');
const cancelConfirmBtn = document.getElementById('cancelConfirmBtn');
const confirmOkBtn = document.getElementById('confirmOkBtn');

// 统计元素
const examCountEl = document.getElementById('examCount');
const reportCountEl = document.getElementById('reportCount');
const wrongCountEl = document.getElementById('wrongCount');

// ========================================
// 状态管理
// ========================================
let examData = null;
let selectedGrade = null;
let selectedSubject = null;

// ========================================
// 工具函数
// ========================================

/**
 * 显示 Toast 提示消息
 * @param {string} message - 提示消息
 * @param {string} type - 类型 ('success' | 'error' | 'info')
 * @param {number} duration - 时长（毫秒）
 */
function showToast(message, type = 'info', duration = 3000) {
    toast.textContent = message;
    toast.className = `toast ${type}`;

    toast.classList.remove('hidden');

    setTimeout(() => {
        toast.classList.add('show');
    }, 10);

    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            toast.classList.add('hidden');
        }, 200);
    }, duration);
}

/**
 * 显示模态框
 * @param {string} modalId - 模态框ID
 */
function showModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('show');
    }
}

/**
 * 隐藏模态框
 * @param {string} modalId - 模态框ID
 */
function hideModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('show');
    }
}

/**
 * 设置加载状态
 * @param {HTMLElement} btn - 按钮
 * @param {boolean} isLoading - 是否加载
 */
function setButtonLoading(btn, isLoading) {
    const btnText = btn.querySelector('.btn-text');
    const btnLoading = btn.querySelector('.btn-loading');

    if (isLoading) {
        btnText.classList.add('hidden');
        btnLoading.classList.remove('hidden');
        btn.disabled = true;
    } else {
        btnText.classList.remove('hidden');
        btnLoading.classList.add('hidden');
        btn.disabled = false;
    }
}

/**
 * 显示确认对话框
 * @param {string} message - 确认消息
 * @param {Function} onConfirm - 确认回调
 */
function showConfirm(message, onConfirm) {
    confirmMessage.textContent = message;
    showModal('confirmModal');

    const newConfirmOkBtn = confirmOkBtn.cloneNode(true);
    confirmOkBtn.parentNode.replaceChild(newConfirmOkBtn, confirmOkBtn);
    const newCancelConfirmBtn = cancelConfirmBtn.cloneNode(true);
    cancelConfirmBtn.parentNode.replaceChild(newCancelConfirmBtn, cancelConfirmBtn);

    const newConfirmOk = document.getElementById('confirmOkBtn');
    const newCancelConfirm = document.getElementById('cancelConfirmBtn');

    newConfirmOk.onclick = () => {
        hideModal('confirmModal');
        if (onConfirm) onConfirm();
    };

    newCancelConfirm.onclick = () => {
        hideModal('confirmModal');
    };
}

/**
 * 获取当前用户信息
 * @returns {Object|null}
 */
function getCurrentUser() {
    const userInfo = localStorage.getItem('userInfo');
    return userInfo ? JSON.parse(userInfo) : null;
}

/**
 * 更新头像和用户名
 */
function updateProfile() {
    const user = getCurrentUser();
    const profileBtn = document.getElementById('profileBtn');
    const dropdownHeader = document.querySelector('.dropdown-header .username');

    if (user) {
        // 更新头像
        if (profileBtn) {
            const initialSpan = profileBtn.querySelector('.profile-initial');
            if (initialSpan && user.username) {
                initialSpan.textContent = user.username.charAt(0).toUpperCase();
            }
        }

        // 更新用户名
        if (dropdownHeader && user.username) {
            dropdownHeader.textContent = user.username;
        }
    }
}

/**
 * 更新统计数据
 */
function updateStats() {
    const recentActivities = JSON.parse(localStorage.getItem('recentActivities') || '[]');

    // 统计考试次数
    const examCount = recentActivities.filter(a => a.type === 'exam').length;

    // 统计报告次数（假设报告也是 exam 类型）
    const reportCount = recentActivities.filter(a => a.type === 'exam' || a.type === 'report').length;

    // 统计错题数量（假设有存储）
    const wrongCount = parseInt(localStorage.getItem('wrongCount') || '0');

    // 动画计数
    animateCount(examCountEl, examCount);
    animateCount(reportCountEl, reportCount);
    animateCount(wrongCountEl, wrongCount);
}

/**
 * 数字动画
 * @param {HTMLElement} element - 元素
 * @param {number} target - 目标值
 */
function animateCount(element, target) {
    let current = 0;
    const duration = 1000;
    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // 缓动函数
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);

        const value = Math.floor(current + (target - current) * easeOutQuart);
        element.textContent = value;

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }

    requestAnimationFrame(update);
}

/**
 * 获取活动图标
 * @param {string} type - 类型
 * @returns {string} SVG图标
 */
function getActivityIcon(type) {
    const icons = {
        exam: `
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <line x1="16" y1="13" x2="8" y2="13"></line>
                <line x1="16" y1="17" x2="8" y2="17"></line>
            </svg>
        `,
        report: `
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <line x1="16" y1="13" x2="8" y2="13"></line>
                <line x1="16" y1="17" x2="8" y2="17"></line>
            </svg>
        `,
        wrong: `
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <line x1="16" y1="13" x2="8" y2="13"></line>
                <line x1="16" y1="17" x2="8" y2="17"></line>
            </svg>
        `
    };
    return icons[type] || icons.exam;
}

// ========================================
// 事件处理
// ========================================

/**
 * 处理个人中心点击
 */
function handleProfileClick() {
    window.location.href = 'profile.html';
}

/**
 * 打开年级科目选择模态框
 */
function openGradeSubjectSelect() {
    selectedGrade = null;
    selectedSubject = null;
    gradeSelect.value = '';
    subjectSelect.value = '';
    gradeSelect.disabled = false;
    subjectSelect.disabled = false;
    showModal('selectModal');
    gradeSelect.focus();
}

/**
 * 关闭年级科目选择模态框
 */
function closeGradeSubjectSelect() {
    hideModal('selectModal');
}

/**
 * 生成试卷
 */
async function generateExam() {
    const grade = gradeSelect.value;
    const subject = subjectSelect.value;

    if (!grade) {
        showToast('请选择年级', 'error');
        gradeSelect.focus();
        return;
    }

    if (!subject) {
        showToast('请选择科目', 'error');
        subjectSelect.focus();
        return;
    }

    const subjectOptions = subjectSelect.options;
    const subjectText = subjectOptions[subjectSelect.selectedIndex].text;

    setButtonLoading(generateExamBtn, true);

    try {
        const response = await fetch('/api/exam/generate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                grade: grade,
                subject: subject
            })
        });

        const result = await response.json();

        if (result.code === 200) {
            examData = result.data;
            selectedGrade = grade;
            selectedSubject = subject;

            localStorage.setItem('currentExam', JSON.stringify(examData));

            updateRecentActivity('exam', subjectText, grade);
            updateStats();

            showToast('试卷生成成功', 'success');

            setTimeout(() => {
                window.location.href = 'exam.html';
            }, 1000);
        } else {
            showToast(result.message || '试卷生成失败', 'error');
        }
    } catch (error) {
        console.error('生成试卷失败:', error);
        showToast('网络错误，请稍后重试', 'error');
    } finally {
        setButtonLoading(generateExamBtn, false);
    }
}

/**
 * 更新最近活动列表
 * @param {string} type - 类型
 * @param {string} title - 标题
 * @param {string} value - 数值
 */
function updateRecentActivity(type, title, value) {
    const activities = JSON.parse(localStorage.getItem('recentActivities') || '[]');

    const activity = {
        type: type,
        title: title,
        value: value,
        time: new Date().toLocaleString('zh-CN', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit'
        }),
        id: Date.now()
    };

    activities.unshift(activity);
    if (activities.length > 5) {
        activities.pop();
    }

    localStorage.setItem('recentActivities', JSON.stringify(activities));
    renderRecentActivities();
}

/**
 * 渲染最近活动列表
 */
function renderRecentActivities() {
    const activities = JSON.parse(localStorage.getItem('recentActivities') || '[]');

    if (activities.length === 0) {
        recentList.innerHTML = `
            <div class="recent-item empty">
                <div class="empty-content">
                    <div class="empty-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                            <circle cx="12" cy="12" r="10"></circle>
                            <line x1="12" y1="8" x2="12" y2="12"></line>
                            <line x1="12" y1="16" x2="12.01" y2="16"></line>
                        </svg>
                    </div>
                    <span class="empty-text">暂无活动记录</span>
                </div>
            </div>
        `;
        return;
    }

    recentList.innerHTML = activities.map(activity => {
        const icon = getActivityIcon(activity.type);
        return `
            <div class="recent-item">
                <div class="recent-icon">
                    ${icon}
                </div>
                <div class="recent-info">
                    <div class="recent-title-text">${activity.title} ${activity.value ? '(' + activity.value + ')' : ''}</div>
                    <div class="recent-time">${activity.time}</div>
                </div>
            </div>
        `;
    }).join('');
}

/**
 * 打开AI辅导
 */
function openAITutor() {
    showToast('AI 辅导功能开发中', 'info');
}

// ========================================
// 事件绑定
// ========================================

// 个人中心
profileBtn.addEventListener('click', handleProfileClick);

// 开始自测
openSelectBtn.addEventListener('click', openGradeSubjectSelect);

// 查看报告
viewReportsBtn.addEventListener('click', () => {
    showToast('功能开发中', 'info');
});

// 我的错题本
viewWrongBookBtn.addEventListener('click', () => {
    showToast('功能开发中', 'info');
});

// AI辅导
openAITutorBtn.addEventListener('click', openAITutor);
aiTutorBtn.addEventListener('click', openAITutor);

// 模态框操作
closeModalBtn.addEventListener('click', closeGradeSubjectSelect);

selectModal.addEventListener('click', (e) => {
    if (e.target === selectModal) {
        closeGradeSubjectSelect();
    }
});

// 生成试卷
generateExamBtn.addEventListener('click', generateExam);

// ESC 键关闭模态框
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeGradeSubjectSelect();
    }
});

// ========================================
// 初始化
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    // 检查登录状态（开发时已注释）
    /*
    const token = localStorage.getItem('token');
    if (!token) {
        window.location.href = 'login.html';
        return;
    }
    */

    // 更新个人信息
    updateProfile();

    // 渲染最近活动
    renderRecentActivities();

    // 更新统计数据
    updateStats();

    // 检查是否有未完成的考试
    const pendingExam = localStorage.getItem('pendingExam');
    if (pendingExam) {
        const exam = JSON.parse(pendingExam);
        showConfirm(
            `检测到未完成的考试：${exam.subject} - 年级${exam.grade}。是否继续考试？`,
            () => {
                localStorage.setItem('currentExam', pendingExam);
                localStorage.removeItem('pendingExam');
                window.location.href = 'exam.html';
            }
        );
    }
});
