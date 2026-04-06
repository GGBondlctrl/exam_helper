/**
 * AI学伴考试系统 - 登录页交互逻辑
 *
 * @description 处理用户登录、表单验证、密码显示切换、鼠标交互动画等功能
 * @author exam_helper
 * @since 1.0.0
 */

// ========================================
// DOM 元素引用
// ========================================
const loginForm = document.getElementById('loginForm');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const togglePasswordBtn = document.getElementById('togglePassword');
const loginBtn = document.getElementById('loginBtn');
const errorMessage = document.getElementById('errorMessage');
const toast = document.getElementById('toast');

// 动画区域元素
const interactiveArea = document.getElementById('interactiveArea');
const mainOrb = document.getElementById('mainOrb');
const particlesContainer = document.getElementById('particlesContainer');

// ========================================
// 鼠标交互变量
// ========================================
let mouseX = 0;
let mouseY = 0;
let targetX = 0;
let targetY = 0;
let particles = [];
let customCursor = null;

// ========================================
// 工具函数
// ========================================

/**
 * 显示 Toast 提示消息
 * @param {string} message - 提示消息内容
 * @param {string} type - 提示类型 ('success' | 'error')
 * @param {number} duration - 显示时长（毫秒）
 */
function showToast(message, type = 'success', duration = 3000) {
    toast.textContent = message;
    toast.className = `toast ${type}`;

    // 移除 hidden 类并添加 show 类
    toast.classList.remove('hidden');

    // 延迟添加 show 类以触发动画
    setTimeout(() => {
        toast.classList.add('show');
    }, 10);

    // 自动隐藏
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            toast.classList.add('hidden');
        }, 200);
    }, duration);
}

/**
 * 显示错误消息
 * @param {string} message - 错误消息
 */
function showError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.remove('hidden');
}

/**
 * 隐藏错误消息
 */
function hideError() {
    errorMessage.classList.add('hidden');
}

/**
 * 设置按钮加载状态
 * @param {boolean} isLoading - 是否处于加载状态
 */
function setLoading(isLoading) {
    const btnText = loginBtn.querySelector('.btn-text');
    const btnLoading = loginBtn.querySelector('.btn-loading');

    if (isLoading) {
        btnText.classList.add('hidden');
        btnLoading.classList.remove('hidden');
        loginBtn.disabled = true;
    } else {
        btnText.classList.remove('hidden');
        btnLoading.classList.add('hidden');
        loginBtn.disabled = false;
    }
}

/**
 * 验证表单输入
 * @param {boolean} isSubmit - 是否是提交时的验证
 * @returns {boolean} 验证是否通过
 */
function validateForm(isSubmit = false) {
    const username = usernameInput.value.trim();
    const password = passwordInput.value;

    // 检查用户名
    if (!username) {
        if (isSubmit) {
            showError('请输入账户名');
            usernameInput.focus();
        }
        return false;
    }

    if (username.length < 3 || username.length > 20) {
        if (isSubmit) {
            showError('账户名长度需在3-20个字符之间');
            usernameInput.focus();
        }
        return false;
    }

    // 检查密码
    if (!password) {
        if (isSubmit) {
            showError('请输入密码');
            passwordInput.focus();
        }
        return false;
    }

    if (password.length < 6 || password.length > 20) {
        if (isSubmit) {
            showError('密码长度需在6-20个字符之间');
            passwordInput.focus();
        }
        return false;
    }

    return true;
}

// ========================================
// 鼠标交互动画
// ========================================

/**
 * 创建自定义光标
 */
function createCustomCursor() {
    customCursor = document.createElement('div');
    customCursor.className = 'custom-cursor';
    document.body.appendChild(customCursor);
}

/**
 * 更新自定义光标位置
 * @param {number} x - 鼠标X坐标
 * @param {number} y - 鼠标Y坐标
 */
function updateCustomCursor(x, y) {
    if (customCursor) {
        customCursor.style.left = `${x}px`;
        customCursor.style.top = `${y}px`;
    }
}

/**
 * 创建粒子
 * @param {number} x - 粒子X坐标
 * @param {number} y - 粒子Y坐标
 */
function createParticle(x, y) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = `${x}px`;
    particle.style.top = `${y}px`;

    // 随机速度和方向
    const angle = Math.random() * Math.PI * 2;
    const speed = 1 + Math.random() * 2;
    const vx = Math.cos(angle) * speed;
    const vy = Math.sin(angle) * speed;

    particlesContainer.appendChild(particle);

    particles.push({
        element: particle,
        x: x,
        y: y,
        vx: vx,
        vy: vy,
        life: 1
    });
}

/**
 * 更新粒子
 */
function updateParticles() {
    for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.02;

        p.element.style.left = `${p.x}px`;
        p.element.style.top = `${p.y}px`;
        p.element.style.opacity = p.life;

        if (p.life <= 0) {
            p.element.remove();
            particles.splice(i, 1);
        }
    }
}

/**
 * 动画循环
 */
function animate() {
    // 平滑跟随
    targetX += (mouseX - targetX) * 0.08;
    targetY += (mouseY - targetY) * 0.08;

    // 更新主球体位置
    if (mainOrb && interactiveArea) {
        const rect = interactiveArea.getBoundingClientRect();
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const moveX = (targetX - rect.left - centerX) * 0.1;
        const moveY = (targetY - rect.top - centerY) * 0.1;

        mainOrb.style.transform = `translate(${moveX}px, ${moveY}px)`;
    }

    // 更新浮动元素
    const floatItems = document.querySelectorAll('.float-item');
    floatItems.forEach((item, index) => {
        const rect = interactiveArea.getBoundingClientRect();
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const factor = 0.02 + index * 0.01;
        const moveX = (targetX - rect.left - centerX) * factor;
        const moveY = (targetY - rect.top - centerY) * factor;

        item.style.transform = `translate(${moveX}px, ${moveY}px)`;
    });

    // 更新粒子
    updateParticles();

    requestAnimationFrame(animate);
}

/**
 * 处理鼠标移动
 * @param {MouseEvent} event - 鼠标事件
 */
function handleMouseMove(event) {
    mouseX = event.clientX;
    mouseY = event.clientY;

    // 更新自定义光标
    updateCustomCursor(mouseX, mouseY);

    // 在动画区域内创建粒子
    if (interactiveArea) {
        const rect = interactiveArea.getBoundingClientRect();
        if (
            mouseX >= rect.left &&
            mouseX <= rect.right &&
            mouseY >= rect.top &&
            mouseY <= rect.bottom
        ) {
            // 降低粒子生成频率
            if (Math.random() > 0.7) {
                createParticle(mouseX - rect.left, mouseY - rect.top);
            }
        }
    }
}

/**
 * 处理鼠标进入动画区域
 */
function handleMouseEnter() {
    if (customCursor) {
        customCursor.classList.add('hover');
    }
}

/**
 * 处理鼠标离开动画区域
 */
function handleMouseLeave() {
    if (customCursor) {
        customCursor.classList.remove('hover');
    }
}

// ========================================
// 事件处理
// ========================================

/**
 * 切换密码显示/隐藏
 */
function togglePasswordVisibility() {
    const eyeIcon = togglePasswordBtn.querySelector('.eye-icon');
    const eyeOffIcon = togglePasswordBtn.querySelector('.eye-off-icon');

    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        eyeIcon.classList.add('hidden');
        eyeOffIcon.classList.remove('hidden');
    } else {
        passwordInput.type = 'password';
        eyeIcon.classList.remove('hidden');
        eyeOffIcon.classList.add('hidden');
    }
}

/**
 * 处理登录表单提交
 * @param {Event} event - 提交事件
 */
async function handleLogin(event) {
    event.preventDefault();

    // 验证表单（提交时验证，失败会显示错误）
    if (!validateForm(true)) {
        return;
    }

    // 表单验证通过，隐藏之前的错误消息
    hideError();

    // 获取表单数据
    const formData = {
        username: usernameInput.value.trim(),
        password: passwordInput.value
    };

    // 显示加载状态
    setLoading(true);

    try {
        // 发送登录请求
        const response = await fetch('/api/user/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });

        const result = await response.json();

        if (result.code === 200) {
            // 登录成功
            showToast('登录成功，正在跳转...', 'success');

            // 保存登录状态
            localStorage.setItem('token', result.data.token);
            localStorage.setItem('userInfo', JSON.stringify(result.data.userInfo));

            // 跳转到首页
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1000);
        } else {
            // 登录失败
            showError(result.message || '登录失败，请重试');
        }
    } catch (error) {
        console.error('登录请求失败:', error);
        showError('网络连接失败，请检查网络');
    } finally {
        setLoading(false);
    }
}

/**
 * 处理输入框焦点效果 - 只有在输入内容变化时才隐藏错误
 */
function handleInputFocus() {
    // 不在焦点时立即隐藏错误，让用户能看到错误提示
    // 错误会在用户开始输入新内容时隐藏
}

/**
 * 处理输入事件 - 隐藏错误消息
 */
function handleInputChange() {
    hideError();
}

// ========================================
// 事件绑定
// ========================================

// 密码显示切换
togglePasswordBtn.addEventListener('click', togglePasswordVisibility);

// 表单提交
loginForm.addEventListener('submit', handleLogin);

// 输入框焦点和输入事件
usernameInput.addEventListener('focus', handleInputFocus);
usernameInput.addEventListener('input', handleInputChange);
passwordInput.addEventListener('focus', handleInputFocus);
passwordInput.addEventListener('input', handleInputChange);

// 输入框回车提交
usernameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        passwordInput.focus();
    }
});

// 鼠标交互事件
document.addEventListener('mousemove', handleMouseMove);

if (interactiveArea) {
    interactiveArea.addEventListener('mouseenter', handleMouseEnter);
    interactiveArea.addEventListener('mouseleave', handleMouseLeave);
}

// ========================================
// 初始化
// ========================================

/**
 * 页面加载完成后执行
 */
document.addEventListener('DOMContentLoaded', () => {
    // 检查是否已登录
    const token = localStorage.getItem('token');
    if (token) {
        // 已登录，跳转到首页
        window.location.href = 'index.html';
        return;
    }

    // 创建自定义光标
    createCustomCursor();

    // 启动动画循环
    animate();

    // 聚焦到用户名输入框
    usernameInput.focus();
});
