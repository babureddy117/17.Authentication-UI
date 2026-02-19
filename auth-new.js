// DOM Elements
const loginFormContainer = document.getElementById('loginForm');
const registerFormContainer = document.getElementById('registerForm');
const showRegisterBtn = document.getElementById('showRegister');
const showLoginBtn = document.getElementById('showLogin');
const loginFormElement = document.getElementById('loginFormElement');
const registerFormElement = document.getElementById('registerFormElement');

// Toggle password visibility
document.querySelectorAll('.toggle-password').forEach(btn => {
    btn.addEventListener('click', function() {
        const targetId = this.getAttribute('data-target');
        const input = document.getElementById(targetId);
        input.type = input.type === 'password' ? 'text' : 'password';
        this.textContent = input.type === 'password' ? '👁️' : '🙈';
    });
});

// Switch forms
showRegisterBtn.addEventListener('click', (e) => {
    e.preventDefault();
    loginFormContainer.classList.remove('active');
    registerFormContainer.classList.add('active');
});

showLoginBtn.addEventListener('click', (e) => {
    e.preventDefault();
    registerFormContainer.classList.remove('active');
    loginFormContainer.classList.add('active');
});

// Login
loginFormElement.addEventListener('submit', (e) => {
    e.preventDefault();
    clearErrors();
    
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    
    if (!validateEmail(email)) {
        showError('loginEmailError', 'Invalid email format');
        return;
    }
    
    if (password.length < 6) {
        showError('loginPasswordError', 'Password must be at least 6 characters');
        return;
    }
    
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        showMessage('✓ Valid credentials! Redirecting...', 'success');
        setTimeout(() => {
            localStorage.setItem('currentUser', JSON.stringify(user));
            window.location.href = 'products.html';
        }, 1500);
    } else {
        showMessage('✗ Invalid credentials. Please try again.', 'error');
        showError('loginPasswordError', 'Invalid email or password');
    }
});

// Register
registerFormElement.addEventListener('submit', (e) => {
    e.preventDefault();
    clearErrors();
    
    const name = document.getElementById('registerName').value.trim();
    const email = document.getElementById('registerEmail').value.trim();
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('registerConfirmPassword').value;
    
    let valid = true;
    
    if (name.length < 2) {
        showError('registerNameError', 'Name must be at least 2 characters');
        valid = false;
    }
    
    if (!validateEmail(email)) {
        showError('registerEmailError', 'Invalid email format');
        valid = false;
    }
    
    if (password.length < 6) {
        showError('registerPasswordError', 'Password must be at least 6 characters');
        valid = false;
    }
    
    if (password !== confirmPassword) {
        showError('registerConfirmPasswordError', 'Passwords do not match');
        valid = false;
    }
    
    if (!valid) return;
    
    const users = JSON.parse(localStorage.getItem('users')) || [];
    
    if (users.find(u => u.email === email)) {
        showError('registerEmailError', 'Email already registered');
        return;
    }
    
    users.push({ name, email, password });
    localStorage.setItem('users', JSON.stringify(users));
    
    alert('Registration successful! Please login.');
    registerFormContainer.classList.remove('active');
    loginFormContainer.classList.add('active');
    registerFormElement.reset();
});

function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showError(id, message) {
    document.getElementById(id).textContent = message;
}

function clearErrors() {
    document.querySelectorAll('.error').forEach(el => el.textContent = '');
}

function showMessage(message, type) {
    const existing = document.querySelector('.auth-message');
    if (existing) existing.remove();
    
    const msg = document.createElement('div');
    msg.className = `auth-message ${type}`;
    msg.textContent = message;
    document.querySelector('.auth-container').prepend(msg);
    
    setTimeout(() => msg.remove(), 3000);
}
