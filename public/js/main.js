// Theme Setup
function initTheme() {
  const toggleSwitch = document.querySelector('.theme-switch input[type="checkbox"]');
  const currentTheme = localStorage.getItem('theme') || 'light';

  if (currentTheme) {
    document.documentElement.setAttribute('data-theme', currentTheme);
    if (toggleSwitch && currentTheme === 'dark') {
      toggleSwitch.checked = true;
    }
  }

  if (toggleSwitch) {
    toggleSwitch.addEventListener('change', function(e) {
      if (e.target.checked) {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
      } else {
        document.documentElement.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
      }
    });
  }
}

// Toast Notifications
function showToast(message, type = 'info') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  
  if (type === 'error') {
    toast.style.borderLeftColor = '#ff3333';
  } else if (type === 'success') {
    toast.style.borderLeftColor = '#33cc33';
  }

  container.appendChild(toast);
  
  // Trigger animation
  setTimeout(() => {
    toast.classList.add('show');
  }, 10);

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 3000);
}

// Setup Header Navigation
function setupNavigation() {
  const token = localStorage.getItem('token');
  const navLinks = document.getElementById('nav-links');
  
  if (!navLinks) return;
  
  if (token) {
    navLinks.innerHTML = `
      <a href="/index.html">Catalog</a>
      <a href="/profile.html">Profile</a>
      <a href="/chat.html">Chat</a>
      <a href="#" id="logout-btn">Logout</a>
    `;
    
    document.getElementById('logout-btn').addEventListener('click', (e) => {
      e.preventDefault();
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login.html';
    });
  } else {
    navLinks.innerHTML = `
      <a href="/index.html">Catalog</a>
      <a href="/login.html">Login</a>
      <a href="/register.html">Register</a>
    `;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  setupNavigation();
});
