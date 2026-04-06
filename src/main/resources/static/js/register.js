/**
 * AI学伴考试系统 - 注册页交互逻辑
 *
 * @description 处理用户注册、表单验证、密码强度检查、注册并登录等功能
 * @author exam_helper
 * @since 1.0.0
 */

// ========================================
// DOM 元素引用
// ========================================
const registerForm = document.getElementById('registerForm');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirmPassword');
const togglePasswordBtn = document.getElementById('togglePassword');
const toggleConfirmPasswordBtn = document.getElementById('toggleConfirmPassword');
const registerBtn = document.getElementById('registerBtn');
const errorMessage = document.getElementById('errorMessage');
const successMessage = document.getElementById('successMessage');
const toast = document.getElementById('toast');
const passwordStrength = document.getElementById('passwordStrength');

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
 * 显示成功消息
 * @param {string} message - 成功消息
 */
function showSuccess(message) {
    successMessage.textContent = message;
    successMessage.classList.remove('hidden');
}

/**
 * 隐藏成功消息
 */
function hideSuccess() {
    successMessage.classList.add('hidden');
}

/**
 * 设置按钮加载状态
 * @param {boolean} isLoading - 是否处于加载状态
 */
function setLoading(isLoading) {
    const btnText = registerBtn.querySelector('.btn-text');
    const btnLoading = registerBtn.querySelector('.btn-loading');

    if (isLoading) {
        btnText.classList.add('hidden');
        btnLoading.classList.remove('hidden');
        registerBtn.disabled = true;
    } else {
        btnText.classList.remove('hidden');
        btnLoading.classList.add('hidden');
        registerBtn.disabled = false;
    }
}

/**
 * 检查密码强度
 * @param {string} password - 密码
 * @returns {number} 强度等级 1-3
 */
function checkPasswordStrength(password) {
    let score = 0;

    if (!password) return 0;

    // 长度评分
    if (password.length >= 6) score++;
    if (password.length >= 10) score++;

    // 包含字母
    if (/[a-zA-Z]/.test(password)) score++;

    // 包含数字
    if (/\d/.test(password)) score++;

    // 包含特殊字符
    if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) score++;

    return Math.min(score, 3);
}

/**
 * 显示密码强度
 * @param {string} password - 密码
 */
function updatePasswordStrength(password) {
    const strength = checkPasswordStrength(password);
    const strengthText = ['弱', '中', '强'];

    if (password.length === 0) {
        passwordStrength.classList.add('hidden');
        return;
    }

    passwordStrength.classList.remove('hidden');
    passwordStrength.className = 'password-strength';

    if (strength <= 1) {
        passwordStrength.classList.add('strength-weak');
    } else if (strength === 2) {
        passwordStrength.classList.add('strength-medium');
    } else {
        passwordStrength.classList.add('strength-strong');
    }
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
    targetX += (mouseX - targetX) * 0.08;
    targetY += (mouseY - targetY) * 0.08;

    if (mainOrb && interactiveArea) {
        const rect = interactiveArea.getBoundingClientRect();
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const moveX = (targetX - rect.left - centerX) * 0.1;
        const moveY = (targetY - rect.top - centerY) * 0.1;

        mainOrb.style.transform = `translate(${moveX}px, ${moveY}px)`;
    }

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

    if (customCursor) {
        customCursor.style.left = `${mouseX}px`;
        customCursor.style.top = `${mouseY}px`;
    }

    if (interactiveArea) {
        const rect = interactiveArea.getBoundingClientRect();
        if (
            mouseX >= rect.left &&
            mouseX <= rect.right &&
            mouseY >= rect.top &&
            mouseY <= rect.bottom
        ) {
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
 * 切换确认密码显示/隐藏
 */
function toggleConfirmPasswordVisibility() {
    const eyeIcon = toggleConfirmPasswordBtn.querySelector('.eye-icon');
    const eyeOffIcon = toggleConfirmPasswordBtn.querySelector('.eye-off-icon');

    if (confirmPasswordInput.type === 'password') {
        confirmPasswordInput.type = 'text';
        eyeIcon.classList.add('hidden');
        eyeOffIcon.classList.remove('hidden');
    } else {
        confirmPasswordInput.type = 'password';
        eyeIcon.classList.remove('hidden');
        eyeOffIcon.classList.add('hidden');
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
    const confirmPassword = confirmPasswordInput.value;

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

    // 检查确认密码
    if (!confirmPassword) {
        if (isSubmit) {
            showError('请确认密码');
            confirmPasswordInput.focus();
        }
        return false;
    }

    if (password !== confirmPassword) {
        if (isSubmit) {
            showError('两次输入的密码不一致');
            confirmPasswordInput.focus();
        }
        return false;
    }

    // 验证通过，隐藏错误消息
    if (isSubmit) {
        hideError();
    }
    return true;
}

/**
 * 处理注册表单提交
 * @param {Event} event - 提交事件
 */
async function handleRegister(event) {
    event.preventDefault();

    // 只隐藏成功消息，保留错误消息直到验证通过
    hideSuccess();

    // 验证表单（提交时验证）
    if (!validateForm(true)) {
        return;
    }

    // 获取表单数据
    const formData = {
        username: usernameInput.value.trim(),
        password: passwordInput.value
    };

    // 显示加载状态
    setLoading(true);

    try {
        // 发送注册请求
        const response = await fetch('/api/user/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });

        const result = await response.json();

        if (result.code === 200) {
            // 注册成功，自动登录
            showToast('注册成功，正在登录...', 'success');

            // 保存登录状态
            localStorage.setItem('token', result.data.token);
            localStorage.setItem('userInfo', JSON.stringify(result.data.userInfo));

            // 跳转到首页
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1000);
        } else {
            // 注册失败
            showError(result.message || '注册失败，请重试');
        }
    } catch (error) {
        console.error('注册请求失败:', error);
        showError('网络连接失败，请检查网络');
    } finally {
        setLoading(false);
    }
}

/**
 * 处理输入框焦点效果
 */
function handleInputFocus() {
    hideSuccess();
}

/**
 * 显示实时验证错误
 * @param {string} message - 错误消息
 */
function showRealtimeError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.remove('hidden');
}

/**
 * 处理用户名输入 - 实时验证长度
 */
function handleUsernameInput() {
    const username = usernameInput.value.trim();

    if (!username) {
        hideError();
        return;
    }

    if (username.length < 3) {
        showRealtimeError(`账户名过短，还需 ${3 - username.length} 个字符`);
    } else if (username.length > 20) {
        showRealtimeError(`账户名过长，超出 ${username.length - 20} 个字符`);
    } else {
        hideError();
    }
}

/**
 * 处理密码输入 - 实时验证长度
 */
function handlePasswordInputRealtime() {
    const password = passwordInput.value;

    if (!password) {
        hideError();
        return;
    }

    if (password.length < 6) {
        showRealtimeError(`密码过短，还需 ${6 - password.length} 个字符`);
    } else if (password.length > 20) {
        showRealtimeError(`密码过长，超出 ${password.length - 20} 个字符`);
    } else {
        // 密码长度正常，但可能需要检查确认密码的一致性
        const confirmPassword = confirmPasswordInput.value;
        if (confirmPassword && password !== confirmPassword) {
            showRealtimeError('两次输入的密码不一致');
        } else {
            hideError();
        }
    }
}

/**
 * 处理确认密码失去焦点 - 检查一致性
 */
function handleConfirmPasswordBlur() {
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;

    if (confirmPassword) {
        if (password.length < 6 || password.length > 20) {
            showRealtimeError('请先确保密码长度为6-20个字符');
        } else if (password !== confirmPassword) {
            showRealtimeError('两次输入的密码不一致');
        }
    }
}

/**
 * 处理密码输入 - 实时检查强度
 */
function handlePasswordInput() {
    updatePasswordStrength(passwordInput.value);
}

/**
 * 处理确认密码输入 - 检查一致性
 */
function handleConfirmPasswordInput() {
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;

    if (confirmPassword && password !== confirmPassword) {
        showError('两次输入的密码不一致');
    } else if (confirmPassword && password === confirmPassword) {
        hideError();
    }
}

// ========================================
// 事件绑定
// ========================================

// 密码显示切换
togglePasswordBtn.addEventListener('click', togglePasswordVisibility);
toggleConfirmPasswordBtn.addEventListener('click', toggleConfirmPasswordVisibility);

// 表单提交
registerForm.addEventListener('submit', handleRegister);

// 输入框焦点事件
usernameInput.addEventListener('focus', handleInputFocus);
passwordInput.addEventListener('focus', handleInputFocus);
confirmPasswordInput.addEventListener('focus', handleInputFocus);

// 实时验证事件
usernameInput.addEventListener('input', handleUsernameInput);
confirmPasswordInput.addEventListener('blur', handleConfirmPasswordBlur);

// 密码输入事件
passwordInput.addEventListener('input', handlePasswordInput);
passwordInput.addEventListener('input', handlePasswordInputRealtime);
confirmPasswordInput.addEventListener('input', handleConfirmPasswordInput);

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
