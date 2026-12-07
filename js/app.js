/**
 * SharePlate — Main Application Router & Shell Controller
 */

import { store } from './store.js';
import {
  BRAND_LOGO_SVG,
  confirmAction,
  escapeHtml,
  formatCountdown,
  icon,
  showToast
} from './components.js';
import { renderHomeView } from './views/home.js';
import { renderLoginView } from './views/login.js';
import { renderDonorDashboard } from './views/donor.js';
import { renderNgoDashboard } from './views/ngo.js';
import { renderVolunteerDashboard } from './views/volunteer.js';
import { renderAdminDashboard } from './views/admin.js';

const appRoot = document.getElementById('app-root');
const themeToggleBtn = document.getElementById('theme-toggle-btn');
const themeIconSlot = document.getElementById('theme-icon-slot');
const authHeaderSlot = document.getElementById('auth-header-slot');
const demoResetBtn = document.getElementById('demo-reset-btn');
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileNavDrawer = document.getElementById('mobile-nav-drawer');

let currentRoute = 'home';

function initStaticIcons() {
  const logoSlot = document.getElementById('brand-logo-mark');
  if (logoSlot) logoSlot.innerHTML = BRAND_LOGO_SVG;

  document.querySelectorAll('.icon-slot[data-icon]').forEach((el) => {
    el.innerHTML = icon(el.dataset.icon, 16);
  });
}

function syncThemeUI() {
  const { theme } = store.getState();
  document.documentElement.setAttribute('data-theme', theme);
  if (themeIconSlot) {
    themeIconSlot.innerHTML = icon(theme === 'dark' ? 'sun' : 'moon', 18);
  }
}

function syncHeaderControls() {
  const { session } = store.getState();

  document.querySelectorAll('.nav-link[data-nav]').forEach((link) => {
    link.classList.toggle('active', link.dataset.nav === currentRoute);
  });

  if (authHeaderSlot) {
    if (session.role === 'public') {
      authHeaderSlot.innerHTML = `
        <button class="btn btn-primary btn-sm" id="header-demo-login-btn" type="button">
          Demo Login
        </button>
      `;
      authHeaderSlot.querySelector('#header-demo-login-btn')?.addEventListener('click', () => {
        navigate('login');
      });
    } else {
      const roleLabels = {
        donor: 'Donor',
        ngo: 'NGO',
        volunteer: 'Volunteer',
        admin: 'Admin'
      };
      authHeaderSlot.innerHTML = `
        <button class="role-chip" id="header-role-chip" type="button" title="Go to dashboard">
          <span class="pulse-dot" style="background:var(--primary)"></span>
          <span>${escapeHtml(roleLabels[session.role] || 'Demo')}</span>
        </button>
        <button class="btn btn-ghost btn-sm" id="header-logout-btn" type="button">Exit Role</button>
      `;
      authHeaderSlot.querySelector('#header-role-chip')?.addEventListener('click', () => {
        navigate(session.role);
      });
      authHeaderSlot.querySelector('#header-logout-btn')?.addEventListener('click', () => {
        store.loginAs('public');
        showToast('Returned to Public Homepage view.', 'info');
        navigate('home');
      });
    }
  }
}

export function navigate(route, scrollTargetId = null) {
  const valid = ['home', 'login', 'donor', 'ngo', 'volunteer', 'admin'];
  const target = valid.includes(route) ? route : 'home';
  currentRoute = target;

  if (['donor', 'ngo', 'volunteer', 'admin'].includes(target)) {
    if (store.getState().session.role !== target) {
      store.loginAs(target);
    }
  }

  if (window.location.hash !== `#${target}`) {
    history.replaceState(null, '', `#${target}`);
  }

  renderCurrentView();
  if (mobileNavDrawer) mobileNavDrawer.hidden = true;
  mobileMenuBtn?.setAttribute('aria-expanded', 'false');

  if (scrollTargetId) {
    setTimeout(() => {
      document.getElementById(scrollTargetId)?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

function renderCurrentView() {
  syncThemeUI();
  syncHeaderControls();

  if (currentRoute === 'home') {
    renderHomeView(appRoot, navigate);
  } else if (currentRoute === 'login') {
    renderLoginView(appRoot, navigate);
  } else if (currentRoute === 'donor') {
    renderDonorDashboard(appRoot);
  } else if (currentRoute === 'ngo') {
    renderNgoDashboard(appRoot);
  } else if (currentRoute === 'volunteer') {
    renderVolunteerDashboard(appRoot);
  } else if (currentRoute === 'admin') {
    renderAdminDashboard(appRoot);
  }
}

// Event Bindings
themeToggleBtn?.addEventListener('click', () => {
  store.toggleTheme();
});

demoResetBtn?.addEventListener('click', () => {
  confirmAction({
    title: 'Reset All Demo Data?',
    message:
      'This will restore the original 10 Bengaluru sample donations, 5 NGOs, 5 donors, and 5 volunteers in localStorage.',
    confirmLabel: 'Reset Demo Data',
    danger: true,
    onConfirm: () => {
      store.resetDemo();
      showToast('Demo data reset to initial sample state.', 'info');
      navigate('home');
    }
  });
});

mobileMenuBtn?.addEventListener('click', () => {
  const next = !mobileNavDrawer.hidden;
  mobileNavDrawer.hidden = next;
  mobileMenuBtn.setAttribute('aria-expanded', String(!next));
});

document.querySelectorAll('[data-nav]').forEach((el) => {
  el.addEventListener('click', (e) => {
    e.preventDefault();
    navigate(el.dataset.nav);
  });
});

document.querySelectorAll('[data-scroll]').forEach((el) => {
  el.addEventListener('click', (e) => {
    e.preventDefault();
    navigate('home', el.dataset.scroll);
  });
});

// React to store changes
store.subscribe(() => {
  renderCurrentView();
});

// Live expiry countdown updater every 30s
setInterval(() => {
  document.querySelectorAll('[data-expires]').forEach((el) => {
    const ts = Number(el.dataset.expires);
    if (!ts) return;
    const cd = formatCountdown(ts);
    el.textContent = cd.text;
  });
}, 30000);

// Initial Boot
initStaticIcons();
const initialHash = window.location.hash.replace('#', '');
if (['home', 'login', 'donor', 'ngo', 'volunteer', 'admin'].includes(initialHash)) {
  currentRoute = initialHash;
  if (['donor', 'ngo', 'volunteer', 'admin'].includes(initialHash)) {
    store.loginAs(initialHash);
  }
}
renderCurrentView();
