const container = document.getElementById('container');
const userLoginBtn = document.getElementById('userLoginBtn');
const adminLoginBtn = document.getElementById('adminLoginBtn');
const userLoginForm = document.getElementById('userLoginForm');
const adminLoginForm = document.getElementById('adminLoginForm');
const registerForm = document.getElementById('registerForm');
const showRegisterBtn = document.getElementById('showRegister');
const backToLoginBtn = document.getElementById('backToLogin');

const defaultUser = { username: "user", password: "user" };
const defaultAdmin = { username: "admin", password: "admin" };

if (adminLoginBtn && userLoginBtn) {
  adminLoginBtn.addEventListener('click', () => { container.classList.remove('register-panel-active'); container.classList.add('right-panel-active'); });
  userLoginBtn.addEventListener('click', () => { container.classList.remove('register-panel-active'); container.classList.remove('right-panel-active'); });
}

if (showRegisterBtn) showRegisterBtn.addEventListener('click', () => { container.classList.add('register-panel-active'); });
if (backToLoginBtn) backToLoginBtn.addEventListener('click', () => { container.classList.remove('register-panel-active'); });

if (userLoginForm) {
  userLoginForm.addEventListener('submit', e => {
    e.preventDefault();
    const username = document.getElementById('userUsername').value.trim();
    const password = document.getElementById('userPassword').value.trim();
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const found = users.find(u => u.username === username && u.password === password);
    if ((username === defaultUser.username && password === defaultUser.password) || found) {
      localStorage.setItem('currentUser', username);
      window.location.href = "user-dashboard.html";
    } else {
      alert("Invalid user credentials!");
    }
  });
}

if (adminLoginForm) {
  adminLoginForm.addEventListener('submit', e => {
    e.preventDefault();
    const username = document.getElementById('adminUsername').value.trim();
    const password = document.getElementById('adminPassword').value.trim();
    if (username === defaultAdmin.username && password === defaultAdmin.password) {
      window.location.href = "admin-dashboard.html";
    } else {
      alert("Invalid admin credentials!");
    }
  });
}

if (registerForm) {
  registerForm.addEventListener('submit', e => {
    e.preventDefault();
    const username = document.getElementById('registerUsername').value.trim();
    const password = document.getElementById('registerPassword').value.trim();
    if (!username || !password) { alert("Please fill in all fields!"); return; }
    let users = JSON.parse(localStorage.getItem('users')) || [];
    if (users.some(u => u.username === username)) { alert("Username already exists!"); return; }
    users.push({ username, password });
    localStorage.setItem('users', JSON.stringify(users));
    registerForm.reset();
    container.classList.remove('register-panel-active');
    alert("Registered. You can now log in.");
  });
}
