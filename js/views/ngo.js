/**
 * SharePlate — NGO / Charity Dashboard
 * Browse, search, filter, sort by expiry, inspect Smart Match, claim & monitor delivery.
 */

import { FOOD_CATEGORIES, FALLBACK_FOOD_IMG } from '../data.js';
import { store } from '../store.js';
import {
  confirmAction,
  escapeHtml,
  formatCountdown,
  icon,
  openDonationDetailModal,
  openSmartMatchModal,
  renderWorkflowStepper,
  showToast,
  statusBadge
} from '../components.js';

let ngoSearch = '';
let ngoCategory = 'All';
let ngoSort = 'match'; // 'match' | 'expiry' | 'servings'

export function renderNgoDashboard(root) {
  const state = store.getState();
  const activeNgo = state.ngos.find((n) => n.id === state.session.userId) || state.ngos[0];

  const availableDonations = state.donations
    .filter((d) => d.status === 'AVAILABLE')
    .filter((d) => ngoCategory === 'All' || d.category === ngoCategory)
    .filter((d) => {
      if (!ngoSearch.trim()) return true;
      const q = ngoSearch.toLowerCase();
      return (
        d.title.toLowerCase().includes(q) ||
        d.location.toLowerCase().includes(q) ||
        d.donorName.toLowerCase().includes(q) ||
        d.category.toLowerCase().includes(q)
      );
    })
    .map((d) => ({
      ...d,
      match: store.calculateSmartMatch(d, activeNgo.id)
    }))
    .sort((a, b) => {
      if (ngoSort === 'expiry') return a.expiresAt - b.expiresAt;
      if (ngoSort === 'servings') return b.servings - a.servings;
      return b.match.total - a.match.total;
    });

  const claimedByMe = state.donations.filter((d) => d.claimedByNgoId === activeNgo.id);

  root.innerHTML = `
    <div class="dashboard-shell theme-ngo">
      <div class="container">
        <!-- Hero Bar -->
        <div class="dashboard-hero-bar">
          <div>
            <span class="badge" style="background:rgba(255,255,255,0.16);color:#BFE8D0;margin-bottom:8px">
              NGO / CHARITY PORTAL • SMART MATCH DEMO
            </span>
            <h1 style="color:#fff;font-size:1.85rem">${escapeHtml(activeNgo.name)}</h1>
            <p style="color:rgba(255,255,255,0.82);font-size:0.92rem;margin-top:4px">
              ${escapeHtml(activeNgo.beneficiaries)} &bull; ${escapeHtml(activeNgo.area)}
            </p>
          </div>
          <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">
            <select id="ngo-persona-switch" class="demo-select" aria-label="Switch sample NGO">
              ${state.ngos
                .map(
                  (n) =>
                    `<option value="${n.id}" ${n.id === activeNgo.id ? 'selected' : ''}>${escapeHtml(n.name)}</option>`
                )
                .join('')}
            </select>
          </div>
        </div>

        <!-- KPIs -->
        <div class="kpi-grid">
          <div class="card kpi-card">
            <span class="kpi-label">Available Now</span>
            <span class="kpi-val mono">${availableDonations.length}</span>
            <span class="kpi-sub">Matching current filters</span>
          </div>
          <div class="card kpi-card">
            <span class="kpi-label">Claimed by NGO</span>
            <span class="kpi-val mono">${claimedByMe.length}</span>
            <span class="kpi-sub">Active &amp; completed</span>
          </div>
          <div class="card kpi-card">
            <span class="kpi-label">Preferred Focus</span>
            <span class="kpi-val" style="font-size:1.15rem">${escapeHtml(activeNgo.preferredCategories[0])}</span>
            <span class="kpi-sub">Boosts Smart Match score</span>
          </div>
          <div class="card kpi-card">
            <span class="kpi-label">Pickup Capacity</span>
            <span class="kpi-val mono">${activeNgo.maxServingsPerPickup}</span>
            <span class="kpi-sub">Max servings / run</span>
          </div>
        </div>

        <!-- Filter & Search Toolbar -->
        <div class="toolbar">
          <div style="display:flex;gap:10px;align-items:center;flex:1;min-width:240px">
            <span style="color:var(--text-muted)">${icon('search', 18)}</span>
            <input id="ngo-search-input" class="form-control" type="search" placeholder="Search food, area (Indiranagar, Whitefield...), donor..." value="${escapeHtml(ngoSearch)}" />
          </div>
          <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">
            <label for="ngo-sort-select" style="font-size:0.82rem;font-weight:600;color:var(--text-muted)">Sort by:</label>
            <select id="ngo-sort-select" class="form-control" style="width:auto">
              <option value="match" ${ngoSort === 'match' ? 'selected' : ''}>Highest Smart Match</option>
              <option value="expiry" ${ngoSort === 'expiry' ? 'selected' : ''}>Expiring Soonest</option>
              <option value="servings" ${ngoSort === 'servings' ? 'selected' : ''}>Most Servings</option>
            </select>
          </div>
        </div>

        <!-- Category Pills -->
        <div class="filter-pills" style="margin-bottom:24px">
          ${['All', ...FOOD_CATEGORIES]
            .map(
              (cat) =>
                `<button class="filter-pill ${ngoCategory === cat ? 'active' : ''}" data-ngo-cat="${cat}" type="button">${cat}</button>`
            )
            .join('')}
        </div>

        <!-- Available Food Cards -->
        <section style="margin-bottom:44px">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px">
            <h2 style="font-size:1.35rem">Available Surplus Food</h2>
            <span class="badge badge-demo">Click Match % for AI Explanation</span>
          </div>

          ${
            availableDonations.length === 0
              ? `<div class="empty-state">
                  <p style="font-weight:600;margin-bottom:6px">No available listings match your filters</p>
                  <p style="font-size:0.86rem;color:var(--text-muted)">Try clearing the search query or selecting "All" categories.</p>
                </div>`
              : `<div class="donations-grid">
                  ${availableDonations
                    .map((d) => {
                      const cd = formatCountdown(d.expiresAt);
                      return `
                        <article class="card card-hover donation-card">
                          <div class="donation-img-box">
                            <img src="${escapeHtml(d.imageUrl)}" alt="${escapeHtml(d.title)}" onerror="this.src='${FALLBACK_FOOD_IMG}'" />
                            <div class="donation-img-top">
                              ${statusBadge(d.status)}
                              <button class="match-pill ${d.match.total >= 85 ? 'high' : 'medium'}" data-ngo-match="${d.id}" type="button">
                                ${icon('sparkles', 13)}
                                <span>${d.match.total}% Match</span>
                              </button>
                            </div>
                            <div class="donation-img-bottom">
                              <span class="countdown-pill ${cd.urgent ? 'urgent' : ''}">
                                ${icon('clock', 13)}
                                <span class="mono" data-expires="${d.expiresAt}">${escapeHtml(cd.text)}</span>
                              </span>
                              <span class="badge badge-demo">${escapeHtml(d.match.tier)}</span>
                            </div>
                          </div>
                          <div class="donation-body">
                            <div class="donation-meta-row">
                              <span>${escapeHtml(d.category)}</span>
                              <span>${escapeHtml(d.location)}</span>
                            </div>
                            <h3 class="donation-title">${escapeHtml(d.title)}</h3>
                            <p style="font-size:0.82rem;color:var(--text-muted)">${escapeHtml(d.donorName)}</p>
                            <div class="donation-specs">
                              <div class="spec-item"><span class="spec-label">Quantity</span><span class="spec-val">${escapeHtml(d.quantity)}</span></div>
                              <div class="spec-item"><span class="spec-label">Servings</span><span class="spec-val">${d.servings} meals</span></div>
                            </div>
                            <div class="donation-actions">
                              <button class="btn btn-secondary btn-sm" data-ngo-detail="${d.id}" type="button">Details</button>
                              <button class="btn btn-primary btn-sm" data-ngo-claim="${d.id}" type="button">Claim Donation</button>
                            </div>
                          </div>
                        </article>
                      `;
                    })
                    .join('')}
                </div>`
          }
        </section>

        <!-- Claimed Donations & Delivery Monitor -->
        <section class="card panel">
          <div class="panel-header">
            <div>
              <h2 style="font-size:1.25rem">Claimed Donations &amp; Delivery Monitor</h2>
              <p style="font-size:0.84rem;color:var(--text-muted)">Track claimed items as Admin assigns volunteers and riders deliver.</p>
            </div>
            <span class="badge badge-claimed">${claimedByMe.length} Claimed</span>
          </div>

          ${
            claimedByMe.length === 0
              ? `<div class="empty-state">
                  <p style="font-weight:600">No donations claimed by ${escapeHtml(activeNgo.name)} yet</p>
                  <p style="font-size:0.85rem;color:var(--text-muted)">Click "Claim Donation" on any available card above to simulate claiming.</p>
                </div>`
              : `<div style="display:grid;gap:14px">
                  ${claimedByMe
                    .map((d) => {
                      const vol = state.volunteers.find((v) => v.id === d.assignedVolunteerId);
                      return `
                        <div class="card" style="padding:16px;background:var(--bg-surface-alt)">
                          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px">
                            <div>
                              <strong class="mono" style="font-size:0.8rem;color:var(--text-muted)">${d.id}</strong>
                              <h4 style="font-size:1.05rem">${escapeHtml(d.title)}</h4>
                              <span style="font-size:0.82rem;color:var(--text-secondary)">
                                ${d.servings} servings &bull; Pickup: ${escapeHtml(d.location)} &bull; Rider: ${vol ? escapeHtml(vol.name) : 'Awaiting Admin assignment'}
                              </span>
                            </div>
                            ${statusBadge(d.status)}
                          </div>
                          ${renderWorkflowStepper(d.status)}
                        </div>
                      `;
                    })
                    .join('')}
                </div>`
          }
        </section>
      </div>
    </div>
  `;

  root.querySelector('#ngo-persona-switch')?.addEventListener('change', (e) => {
    store.loginAs('ngo', e.target.value);
    showToast(`Switched NGO view to ${store.getState().session.userName}`, 'info');
  });

  root.querySelector('#ngo-search-input')?.addEventListener('input', (e) => {
    ngoSearch = e.target.value;
    renderNgoDashboard(root);
    const inp = root.querySelector('#ngo-search-input');
    inp?.focus();
    inp?.setSelectionRange(ngoSearch.length, ngoSearch.length);
  });

  root.querySelector('#ngo-sort-select')?.addEventListener('change', (e) => {
    ngoSort = e.target.value;
    renderNgoDashboard(root);
  });

  root.querySelectorAll('[data-ngo-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ngoCategory = btn.dataset.ngoCat;
      renderNgoDashboard(root);
    });
  });

  root.querySelectorAll('[data-ngo-match]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const d = store.getState().donations.find((x) => x.id === btn.dataset.ngoMatch);
      if (d) openSmartMatchModal(d, activeNgo.id);
    });
  });

  root.querySelectorAll('[data-ngo-detail]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const d = store.getState().donations.find((x) => x.id === btn.dataset.ngoDetail);
      if (d) openDonationDetailModal(d);
    });
  });

  root.querySelectorAll('[data-ngo-claim]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.ngoClaim;
      confirmAction({
        title: `Claim ${id}?`,
        message: `Simulate claiming this surplus food for ${activeNgo.name}. Next step: Admin assigns a Volunteer.`,
        confirmLabel: 'Confirm Claim (Demo)',
        onConfirm: () => {
          store.claimDonation(id, activeNgo.id);
          showToast(`Claimed ${id}! Status updated to CLAIMED.`);
        }
      });
    });
  });
}
