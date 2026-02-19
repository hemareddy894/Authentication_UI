let isLoginMode = true;

const authForm = document.getElementById('authForm');
const authTitle = document.getElementById('authTitle');
const authSubtitle = document.getElementById('authSubtitle');
const toggleLink = document.getElementById('toggleLink');
const toggleText = document.getElementById('toggleText');
const submitBtn = document.getElementById('submitBtn');
const notification = document.getElementById('notification');
const emailGroup = document.getElementById('emailGroup');
const confirmPasswordGroup = document.getElementById('confirmPasswordGroup');

const usernameInput = document.getElementById('username');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirmPassword');

const usernameError = document.getElementById('usernameError');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const confirmPasswordError = document.getElementById('confirmPasswordError');

function checkAuthStatus() {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (isLoggedIn === 'true') {
        window.location.href = 'store.html';
    }
}

checkAuthStatus();

toggleLink.addEventListener('click', (e) => {
    e.preventDefault();
    isLoginMode = !isLoginMode;
    
    if (isLoginMode) {
        authTitle.textContent = 'Login';
        authSubtitle.textContent = 'Welcome back! Please login to your account.';
        submitBtn.textContent = 'Login';
        toggleText.innerHTML = 'Don\'t have an account? <a href="#" id="toggleLink">Register</a>';
        emailGroup.style.display = 'none';
        confirmPasswordGroup.style.display = 'none';
    } else {
        authTitle.textContent = 'Register';
        authSubtitle.textContent = 'Create a new account to get started.';
        submitBtn.textContent = 'Register';
        toggleText.innerHTML = 'Already have an account? <a href="#" id="toggleLink">Login</a>';
        emailGroup.style.display = 'flex';
        confirmPasswordGroup.style.display = 'flex';
    }
    
    document.getElementById('toggleLink').addEventListener('click', arguments.callee);
    clearForm();
});

function clearForm() {
    authForm.reset();
    clearErrors();
    notification.className = 'notification';
    notification.textContent = '';
}

function clearErrors() {
    usernameError.textContent = '';
    emailError.textContent = '';
    passwordError.textContent = '';
    confirmPasswordError.textContent = '';
    usernameInput.classList.remove('error');
    emailInput.classList.remove('error');
    passwordInput.classList.remove('error');
    confirmPasswordInput.classList.remove('error');
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePassword(password) {
    return password.length >= 6;
}

function validateRegister() {
    clearErrors();
    let isValid = true;
    
    const username = usernameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;
    
    if (!username) {
        usernameError.textContent = 'Username is required';
        usernameInput.classList.add('error');
        isValid = false;
    } else if (username.length < 3) {
        usernameError.textContent = 'Username must be at least 3 characters';
        usernameInput.classList.add('error');
        isValid = false;
    }
    
    if (!email) {
        emailError.textContent = 'Email is required';
        emailInput.classList.add('error');
        isValid = false;
    } else if (!validateEmail(email)) {
        emailError.textContent = 'Please enter a valid email';
        emailInput.classList.add('error');
        isValid = false;
    }
    
    if (!password) {
        passwordError.textContent = 'Password is required';
        passwordInput.classList.add('error');
        isValid = false;
    } else if (!validatePassword(password)) {
        passwordError.textContent = 'Password must be at least 6 characters';
        passwordInput.classList.add('error');
        isValid = false;
    }
    
    if (!confirmPassword) {
        confirmPasswordError.textContent = 'Please confirm your password';
        confirmPasswordInput.classList.add('error');
        isValid = false;
    } else if (password !== confirmPassword) {
        confirmPasswordError.textContent = 'Passwords do not match';
        confirmPasswordInput.classList.add('error');
        isValid = false;
    }
    
    return isValid;
}

function validateLogin() {
    clearErrors();
    let isValid = true;
    
    const username = usernameInput.value.trim();
    const password = passwordInput.value;
    
    if (!username) {
        usernameError.textContent = 'Username is required';
        usernameInput.classList.add('error');
        isValid = false;
    }
    
    if (!password) {
        passwordError.textContent = 'Password is required';
        passwordInput.classList.add('error');
        isValid = false;
    }
    
    return isValid;
}

function saveUser(username, email, password) {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    users.push({ username, email, password });
    localStorage.setItem('users', JSON.stringify(users));
}

function authenticateUser(username, password) {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    return users.find(user => user.username === username && user.password === password);
}

function showNotification(message, type) {
    notification.textContent = message;
    notification.className = `notification ${type}`;
}

authForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    if (isLoginMode) {
        if (validateLogin()) {
            const username = usernameInput.value.trim();
            const password = passwordInput.value;
            
            const user = authenticateUser(username, password);
            
            if (user) {
                localStorage.setItem('isLoggedIn', 'true');
                localStorage.setItem('currentUser', username);
                showNotification('Login successful! Redirecting...', 'success');
                setTimeout(() => {
                    window.location.href = 'store.html';
                }, 1000);
            } else {
                showNotification('Invalid username or password', 'error');
            }
        }
    } else {
        if (validateRegister()) {
            const username = usernameInput.value.trim();
            const email = emailInput.value.trim();
            const password = passwordInput.value;
            
            const users = JSON.parse(localStorage.getItem('users') || '[]');
            const userExists = users.find(user => user.username === username || user.email === email);
            
            if (userExists) {
                showNotification('Username or email already exists', 'error');
            } else {
                saveUser(username, email, password);
                showNotification('Registration successful! Please login.', 'success');
                setTimeout(() => {
                    toggleLink.click();
                }, 1500);
            }
        }
    }
});
