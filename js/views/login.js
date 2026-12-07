/**
 * SharePlate — Demo Login & Role Switcher View
 * Mock authentication only. Provides quick-access demo login for all 4 roles.
 */

import { store } from '../store.js';
import { icon, escapeHtml, showToast } from '../components.js';

export function renderLoginView(root, navigate) {
  const state = store.getState();

  root.innerHTML = `
    <section class="login-page">
      <div class="container">
        <div class="section-head" style="margin-bottom:28px">
          <span class="demo-pill" style="margin-bottom:12px">
            <span class="pulse-dot"></span>
            MOCK AUTHENTICATION • NO PASSWORD REQUIRED
          </span>
          <h1 class="section-title">Choose a Demo Role to Explore</h1>
          <p class="section-desc">
            Select any sample persona below or use quick-access demo login to test the full donation lifecycle in your browser.
          </p>
        </div>

        <div class="role-login-grid">
          <!-- 1. Food Donor -->
          <article class="card role-card" style="--role-color:#23865B">
            <div style="display:flex;justify-content:space-between;align-items:flex-start">
              <div class="role-icon-box">${icon('heart', 24)}</div>
              <span class="badge badge-available">Role 01</span>
            </div>
            <div>
              <h2 style="font-size:1.35rem">Food Donor</h2>
              <p style="font-size:0.9rem;color:var(--text-secondary);margin-top:6px">
                Post surplus food, upload sample meal photos, edit or delete listings, and track pickup status.
              </p>
            </div>
            <div class="form-group">
              <label class="form-label" for="login-donor-select">Select Sample Donor</label>
              <select id="login-donor-select" class="role-persona-select">
                ${state.donors
                  .map(
                    (d) =>
                      `<option value="${d.id}">${escapeHtml(d.name)} — ${escapeHtml(d.area)}</option>`
                  )
                  .join('')}
              </select>
            </div>
            <button class="btn btn-primary" id="btn-login-donor" type="button">
              <span>Quick Demo Login as Donor</span>
              ${icon('arrowRight', 16)}
            </button>
          </article>

          <!-- 2. NGO / Charity -->
          <article class="card role-card" style="--role-color:#1F8A70">
            <div style="display:flex;justify-content:space-between;align-items:flex-start">
              <div class="role-icon-box">${icon('sparkles', 24)}</div>
              <span class="badge badge-available">Role 02</span>
            </div>
            <div>
              <h2 style="font-size:1.35rem">NGO / Charity</h2>
              <p style="font-size:0.9rem;color:var(--text-secondary);margin-top:6px">
                Browse available food, inspect Smart Match scores, filter by category/expiry, and simulate claiming.
              </p>
            </div>
            <div class="form-group">
              <label class="form-label" for="login-ngo-select">Select Sample NGO</label>
              <select id="login-ngo-select" class="role-persona-select">
                ${state.ngos
                  .map(
                    (n) =>
                      `<option value="${n.id}">${escapeHtml(n.name)} — ${escapeHtml(n.area)}</option>`
                  )
                  .join('')}
              </select>
            </div>
            <button class="btn btn-primary" id="btn-login-ngo" type="button">
              <span>Quick Demo Login as NGO</span>
              ${icon('arrowRight', 16)}
            </button>
          </article>

          <!-- 3. Volunteer -->
          <article class="card role-card" style="--role-color:#D98332">
            <div style="display:flex;justify-content:space-between;align-items:flex-start">
              <div class="role-icon-box" style="background:rgba(242,166,90,0.18);color:#D98332">${icon('truck', 24)}</div>
              <span class="badge badge-claimed">Role 03</span>
            </div>
            <div>
              <h2 style="font-size:1.35rem">Volunteer Rider</h2>
              <p style="font-size:0.9rem;color:var(--text-secondary);margin-top:6px">
                View assigned pickups, route details, simulate pickup &amp; delivery confirmations, and check history.
              </p>
            </div>
            <div class="form-group">
              <label class="form-label" for="login-vol-select">Select Sample Volunteer</label>
              <select id="login-vol-select" class="role-persona-select">
                ${state.volunteers
                  .map(
                    (v) =>
                      `<option value="${v.id}">${escapeHtml(v.name)} — ${escapeHtml(v.zone)}</option>`
                  )
                  .join('')}
              </select>
            </div>
            <button class="btn btn-accent" id="btn-login-volunteer" type="button">
              <span>Quick Demo Login as Volunteer</span>
              ${icon('arrowRight', 16)}
            </button>
          </article>

          <!-- 4. Administrator -->
          <article class="card role-card" style="--role-color:#123D32">
            <div style="display:flex;justify-content:space-between;align-items:flex-start">
              <div class="role-icon-box">${icon('shield', 24)}</div>
              <span class="badge badge-delivered">Role 04</span>
            </div>
            <div>
              <h2 style="font-size:1.35rem">Administrator</h2>
              <p style="font-size:0.9rem;color:var(--text-secondary);margin-top:6px">
                Monitor platform-wide analytics charts, assign volunteers to claimed food, manage demo users, and export CSV.
              </p>
            </div>
            <div style="padding:10px 12px;border-radius:8px;background:var(--bg-surface-alt);font-size:0.84rem;color:var(--text-muted)">
              Demo Account: <strong>Platform Administrator (Demo)</strong>
            </div>
            <button class="btn btn-secondary" id="btn-login-admin" type="button" style="border-color:var(--primary)">
              <span>Quick Demo Login as Admin</span>
              ${icon('arrowRight', 16)}
            </button>
          </article>
        </div>
      </div>
    </section>
  `;

  root.querySelector('#btn-login-donor')?.addEventListener('click', () => {
    const id = root.querySelector('#login-donor-select').value;
    store.loginAs('donor', id);
    showToast(`Signed in to Demo Mode as ${store.getState().session.userName}`);
    navigate('donor');
  });

  root.querySelector('#btn-login-ngo')?.addEventListener('click', () => {
    const id = root.querySelector('#login-ngo-select').value;
    store.loginAs('ngo', id);
    showToast(`Signed in to Demo Mode as ${store.getState().session.userName}`);
    navigate('ngo');
  });

  root.querySelector('#btn-login-volunteer')?.addEventListener('click', () => {
    const id = root.querySelector('#login-vol-select').value;
    store.loginAs('volunteer', id);
    showToast(`Signed in to Demo Mode as ${store.getState().session.userName}`);
    navigate('volunteer');
  });

  root.querySelector('#btn-login-admin')?.addEventListener('click', () => {
    store.loginAs('admin');
    showToast('Signed in to Demo Mode as Platform Administrator');
    navigate('admin');
  });
}
