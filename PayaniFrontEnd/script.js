const busImg = document.querySelector('.bus-image');
const buslogo = document.querySelector('.bus-logo');
const registerDiv = document.getElementById('register');
const loginDiv = document.getElementById('login');
const loginLink = document.getElementById('loginLink');
const registerLink = document.getElementById('registerLink');

if (busImg) {
  setTimeout(() => busImg.style.transform = "scale(1.05)", 1000);
}
if (buslogo) {
  setTimeout(() => buslogo.style.transform = "scale(1.05)", 1000);
}
if (registerDiv) {
  setTimeout(() => registerDiv.classList.add('show-register'), 2200);
}

if (loginLink && registerDiv && loginDiv) {
  loginLink.addEventListener('click', (e) => {
    e.preventDefault();
    registerDiv.classList.add('hidden');
    registerDiv.classList.remove('show-register');
    loginDiv.classList.remove('hidden');
    loginDiv.classList.add('show-login');
  });
}

if (registerLink && registerDiv && loginDiv) {
  registerLink.addEventListener('click', (e) => {
    e.preventDefault();
    loginDiv.classList.add('hidden');
    loginDiv.classList.remove('show-login');
    registerDiv.classList.remove('hidden');
    registerDiv.classList.add('show-register');
  });
}

const toggleRegisterPass = document.getElementById('toggleRegisterPass') || document.querySelector('#register .toggle-password');
const toggleLoginPass = document.getElementById('toggleLoginPass') || document.querySelector('#login .toggle-password');
const registerPassword = document.getElementById('password') || document.querySelector('#register input[type="password"]');
const loginPassword = document.getElementById('loginPassword') || document.querySelector('#login input[type="password"]');

function setToggleBehaviour(toggleEl, inputEl) {
  if (!toggleEl || !inputEl) return;
  toggleEl.addEventListener('click', () => {
    const type = inputEl.type === 'password' ? 'text' : 'password';
    inputEl.type = type;
    toggleEl.textContent = type === 'password' ? '👁️' : '👁️';
  });
}
setToggleBehaviour(toggleRegisterPass, registerPassword);
setToggleBehaviour(toggleLoginPass, loginPassword);

function clearInputs() {
  document.querySelectorAll("input").forEach(input => {
    if (input.type !== 'hidden') input.value = "";
  });
}

const registerBtn = document.getElementById("registerBtn");
if (registerBtn) {
  registerBtn.addEventListener("click", async (e) => {
    e.preventDefault();
    const username = document.getElementById("username") ? document.getElementById("username").value.trim() : "";
    const email = document.getElementById("email") ? document.getElementById("email").value.trim() : "";
    const password = document.getElementById("password") ? document.getElementById("password").value.trim() : "";
    const contact = document.getElementById("contact") ? document.getElementById("contact").value.trim() : "";

    if (!username) { 
      alert("Please enter your full name."); 
      return; 
    }
    if (!/^[a-zA-Z0-9_@-]{2,50}$/.test(username)) { 
      alert("User Name can only contain letters, numbers, underscores, @ or hyphens (2–50 chars)."); 
      return; 
    }

    if (!email) { 
      alert("Please enter your email."); 
      return; 
    }
    const emailRegex = /^[^\s@]+@gmail\.com$/i;
    if (!emailRegex.test(email)) { 
      alert("Please enter a valid Gmail address (must end with @gmail.com)."); 
      return; 
    }

    if (!password) { 
      alert("Please enter a password."); 
      return; 
    }
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d!@#$%^&*]{6,}$/;
    if (!passwordRegex.test(password)) { 
      alert("Password must be at least 6 characters and contain at least one letter and one number."); 
      return; 
    }

    if (!contact) { 
      alert("Please enter your phone number."); 
      return; 
    }
    if (!/^\d{10}$/.test(contact)) { 
      alert("Contact number must be exactly 10 digits."); 
      return; 
    }

    const data = { username, useremail: email, password, contact_no: contact };

    try {
      const response = await fetch("http://localhost:8080/ebook/payani/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      const result = await response.json().catch(() => ({}));
      const msg = (result.Message || result.message || "").toLowerCase();
      if (response.ok && msg.includes("success")) {
        clearInputs();
        if (busImg) busImg.classList.add("bus-leave");
        setTimeout(() => {
          window.location.href = msg.includes("admin") ? "admin-dashboard.html" : "user-dashboard.html";
        }, 1200);
      } 
      else {
        alert(result.Message || result.message || "Registration failed. See console/network for details.");
        console.warn("Register failed:", response.status, result);
      }
    } 
    catch (error) {
      console.error("Register error:", error);
      alert("Something went wrong while registering. Please try again.");
    }
  });
}

const loginBtn = document.getElementById("loginBtn");
if (loginBtn) {
  loginBtn.addEventListener("click", async (e) => {
    e.preventDefault();
    const loginUsernameEl = document.getElementById("loginUsername");
    const loginPasswordEl = document.getElementById("loginPassword");
    const data = {
      username: loginUsernameEl ? loginUsernameEl.value.trim() : "",
      password: loginPasswordEl ? loginPasswordEl.value.trim() : ""
    };

    try {
      const response = await fetch("http://localhost:8080/ebook/payani/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      const result = await response.json().catch(() => ({}));
      const msg = (result.Message || result.message || "").toLowerCase();
      if (response.ok && msg.includes("success")) {
        clearInputs();
        if (busImg) busImg.classList.add("bus-leave");
        setTimeout(() => {
          window.location.href = msg.includes("admin") ? "admin-dashboard.html" : "user-dashboard.html";
        }, 1200);
      } 
      else {
        alert(result.Message || result.message || "Login failed. Check credentials/server.");
        console.warn("Login failed:", response.status, result);
      }
    } 
    catch (error) {
      console.error("Login error:", error);
      alert("Something went wrong while logging in. Please try again.");
    }
  });
}

document.querySelectorAll('.password-wrapper').forEach(wrap => {
  const eye = wrap.querySelector('.toggle-password');
  const input = wrap.querySelector('input');
  if (eye && input) {
    const h = parseFloat(window.getComputedStyle(input).height) || 28;
    eye.style.top = '50%';
    eye.style.transform = 'translateY(-50%)';
    eye.style.height = Math.max(28, h * 0.6) + 'px';
    eye.style.cursor = 'pointer';
  }
});
