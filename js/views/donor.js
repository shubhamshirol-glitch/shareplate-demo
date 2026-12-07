/**
 * SharePlate — Food Donor Dashboard
 */

import { FOOD_CATEGORIES, SAMPLE_FOOD_IMAGES, FALLBACK_FOOD_IMG } from '../data.js';
import { store } from '../store.js';
import {
  confirmAction,
  escapeHtml,
  formatCountdown,
  icon,
  openDonationDetailModal,
  openModal,
  closeModal,
  renderWorkflowStepper,
  showToast,
  statusBadge
} from '../components.js';

let donorFilterScope = 'mine'; // 'mine' | 'all'
let selectedSampleImg = SAMPLE_FOOD_IMAGES[0].url;

export function renderDonorDashboard(root) {
  const state = store.getState();
  const activeDonor =
    state.donors.find((d) => d.id === state.session.userId) || state.donors[0];

  const myDonations = state.donations.filter((d) => d.donorId === activeDonor.id);
  const displayList = donorFilterScope === 'mine' ? myDonations : state.donations;

  const totalCount = myDonations.length;
  const availableCount = myDonations.filter((d) => d.status === 'AVAILABLE').length;
  const claimedCount = myDonations.filter((d) =>
    ['CLAIMED', 'ASSIGNED', 'PICKED_UP'].includes(d.status)
  ).length;
  const deliveredCount = myDonations.filter((d) => d.status === 'DELIVERED').length;
  const totalServings = myDonations.reduce((acc, d) => acc + d.servings, 0);

  root.innerHTML = `
    <div class="dashboard-shell theme-donor">
      <div class="container">
        <!-- Hero Bar -->
        <div class="dashboard-hero-bar">
          <div>
            <span class="badge" style="background:rgba(255,255,255,0.16);color:#BFE8D0;margin-bottom:8px">
              FOOD DONOR PORTAL • DEMO MODE
            </span>
            <h1 style="color:#fff;font-size:1.85rem">${escapeHtml(activeDonor.name)}</h1>
            <p style="color:rgba(255,255,255,0.82);font-size:0.92rem;margin-top:4px">
              ${escapeHtml(activeDonor.type)} &bull; ${escapeHtml(activeDonor.address)}
            </p>
          </div>
          <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">
            <select id="donor-persona-switch" class="demo-select" aria-label="Switch sample donor">
              ${state.donors
                .map(
                  (d) =>
                    `<option value="${d.id}" ${d.id === activeDonor.id ? 'selected' : ''}>${escapeHtml(d.name)}</option>`
                )
                .join('')}
            </select>
          </div>
        </div>

        <!-- 5 KPIs -->
        <div class="kpi-grid">
          <div class="card kpi-card">
            <span class="kpi-label">Total Donations</span>
            <span class="kpi-val mono">${totalCount}</span>
            <span class="kpi-sub">Sample donor records</span>
          </div>
          <div class="card kpi-card">
            <span class="kpi-label">Available</span>
            <span class="kpi-val mono">${availableCount}</span>
            <span class="kpi-sub">Open for NGOs</span>
          </div>
          <div class="card kpi-card">
            <span class="kpi-label">Claimed / In Transit</span>
            <span class="kpi-val mono">${claimedCount}</span>
            <span class="kpi-sub">Active redistribution</span>
          </div>
          <div class="card kpi-card">
            <span class="kpi-label">Delivered</span>
            <span class="kpi-val mono">${deliveredCount}</span>
            <span class="kpi-sub">Completed handoffs</span>
          </div>
          <div class="card kpi-card">
            <span class="kpi-label">Servings Donated</span>
            <span class="kpi-val mono">${totalServings}</span>
            <span class="kpi-sub">Simulated meals</span>
          </div>
        </div>

        <div class="dashboard-split">
          <!-- Create Donation Form -->
          <section class="card panel">
            <div class="panel-header">
              <h2 style="font-size:1.2rem">Create Sample Donation</h2>
              <span class="badge badge-demo">Simulated</span>
            </div>
            <form id="create-donation-form" class="form-grid">
              <div class="form-group">
                <label class="form-label" for="don-title">Food Title *</label>
                <input id="don-title" class="form-control" type="text" required placeholder="e.g., Veg Biryani & Raita Trays" />
              </div>

              <div class="form-row-2">
                <div class="form-group">
                  <label class="form-label" for="don-category">Category</label>
                  <select id="don-category" class="form-control">
                    ${FOOD_CATEGORIES.map((c) => `<option value="${c}">${c}</option>`).join('')}
                  </select>
                </div>
                <div class="form-group">
                  <label class="form-label" for="don-expiry">Best Before (hrs)</label>
                  <input id="don-expiry" class="form-control" type="number" min="1" max="72" value="6" required />
                </div>
              </div>

              <div class="form-row-2">
                <div class="form-group">
                  <label class="form-label" for="don-qty">Quantity *</label>
                  <input id="don-qty" class="form-control" type="text" required placeholder="e.g., 15 kg" value="15 kg" />
                </div>
                <div class="form-group">
                  <label class="form-label" for="don-servings">Est. Servings *</label>
                  <input id="don-servings" class="form-control" type="number" min="5" max="1000" required value="50" />
                </div>
              </div>

              <div class="form-group">
                <label class="form-label" for="don-window">Pickup Window</label>
                <input id="don-window" class="form-control" type="text" value="Today, 7:00 PM – 9:00 PM" />
              </div>

              <div class="form-group">
                <label class="form-label" for="don-location">Bengaluru Pickup Location</label>
                <input id="don-location" class="form-control" type="text" value="${escapeHtml(activeDonor.area)}" />
              </div>

              <div class="form-group">
                <label class="form-label">Sample Food Photo (Pick Preset or Upload Preview)</label>
                <div class="sample-img-grid" id="sample-img-grid">
                  ${SAMPLE_FOOD_IMAGES.map(
                    (img) => `
                    <button type="button" class="sample-img-opt ${img.url === selectedSampleImg ? 'selected' : ''}" data-sample-img="${img.url}" title="${img.label}">
                      <img src="${img.url}" alt="${img.label}" onerror="this.src='${FALLBACK_FOOD_IMG}'" />
                    </button>
                  `
                  ).join('')}
                </div>
                <input id="don-file-input" type="file" accept="image/*" class="form-control" style="margin-top:8px;font-size:0.8rem" />
              </div>

              <div class="form-group">
                <label class="form-label" for="don-notes">Packaging &amp; Dietary Notes</label>
                <textarea id="don-notes" class="form-control" rows="2" placeholder="Sealed containers, vegetarian..."></textarea>
              </div>

              <button class="btn btn-primary" type="submit">
                ${icon('plus', 17)}
                <span>Publish Demo Donation</span>
              </button>
            </form>
          </section>

          <!-- Donation History & Status -->
          <section class="card panel">
            <div class="panel-header">
              <div>
                <h2 style="font-size:1.2rem">Donation Status &amp; History</h2>
                <p style="font-size:0.83rem;color:var(--text-muted)">Edit, delete, or inspect live workflow progress.</p>
              </div>
              <div class="filter-pills">
                <button class="filter-pill ${donorFilterScope === 'mine' ? 'active' : ''}" data-scope="mine" type="button">My Listings (${myDonations.length})</button>
                <button class="filter-pill ${donorFilterScope === 'all' ? 'active' : ''}" data-scope="all" type="button">All Demo (${state.donations.length})</button>
              </div>
            </div>

            ${
              displayList.length === 0
                ? `<div class="empty-state">
                    <p style="font-weight:600;margin-bottom:6px">No sample donations for this donor yet</p>
                    <p style="font-size:0.86rem;color:var(--text-muted)">Use the form on the left to publish a sample listing.</p>
                  </div>`
                : `<div style="display:grid;gap:16px">
                    ${displayList
                      .map((d) => {
                        const cd = formatCountdown(d.expiresAt);
                        return `
                          <article class="card" style="padding:18px;background:var(--bg-surface-alt)">
                            <div style="display:flex;gap:16px;align-items:flex-start;flex-wrap:wrap">
                              <img src="${escapeHtml(d.imageUrl)}" alt="${escapeHtml(d.title)}"
                                onerror="this.src='${FALLBACK_FOOD_IMG}'"
                                style="width:92px;height:92px;border-radius:12px;object-fit:cover;flex-shrink:0" />
                              <div style="flex:1;min-width:210px">
                                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px">
                                  <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
                                    <strong class="mono" style="font-size:0.8rem;color:var(--text-muted)">${d.id}</strong>
                                    ${statusBadge(d.status)}
                                    <span class="badge badge-demo">${escapeHtml(d.category)}</span>
                                  </div>
                                  <span class="mono" style="font-size:0.78rem;color:var(--text-muted)" data-expires="${d.expiresAt}">${escapeHtml(cd.text)}</span>
                                </div>
                                <h3 style="font-size:1.06rem;margin-bottom:4px">${escapeHtml(d.title)}</h3>
                                <p style="font-size:0.83rem;color:var(--text-secondary);margin-bottom:10px">
                                  ${escapeHtml(d.quantity)} &bull; <strong>${d.servings} servings</strong> &bull; ${escapeHtml(d.location)}
                                </p>
                                ${renderWorkflowStepper(d.status)}
                              </div>
                            </div>
                            <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:12px;flex-wrap:wrap">
                              <button class="btn btn-secondary btn-xs" data-donor-view="${d.id}" type="button">Details</button>
                              <button class="btn btn-secondary btn-xs" data-donor-edit="${d.id}" type="button">${icon('edit', 13)} Edit</button>
                              <button class="btn btn-danger btn-xs" data-donor-del="${d.id}" type="button">${icon('trash', 13)} Delete</button>
                            </div>
                          </article>
                        `;
                      })
                      .join('')}
                  </div>`
            }
          </section>
        </div>
      </div>
    </div>
  `;

  // Persona switch
  root.querySelector('#donor-persona-switch')?.addEventListener('change', (e) => {
    store.loginAs('donor', e.target.value);
    showToast(`Switched donor view to ${store.getState().session.userName}`, 'info');
  });

  // Scope filter
  root.querySelectorAll('[data-scope]').forEach((btn) => {
    btn.addEventListener('click', () => {
      donorFilterScope = btn.dataset.scope;
      renderDonorDashboard(root);
    });
  });

  // Sample image selection
  root.querySelectorAll('[data-sample-img]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedSampleImg = btn.dataset.sampleImg;
      root.querySelectorAll('[data-sample-img]').forEach((b) => b.classList.remove('selected'));
      btn.classList.add('selected');
    });
  });

  // File upload preview (client-side only)
  root.querySelector('#don-file-input')?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        selectedSampleImg = reader.result;
        showToast('Loaded local sample image preview (not uploaded to any server).', 'info');
      }
    };
    reader.readAsDataURL(file);
  });

  // Create donation
  root.querySelector('#create-donation-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const created = store.createDonation({
      donorId: activeDonor.id,
      title: root.querySelector('#don-title').value,
      category: root.querySelector('#don-category').value,
      expiryHours: root.querySelector('#don-expiry').value,
      quantity: root.querySelector('#don-qty').value,
      servings: root.querySelector('#don-servings').value,
      pickupWindow: root.querySelector('#don-window').value,
      location: root.querySelector('#don-location').value,
      notes: root.querySelector('#don-notes').value,
      imageUrl: selectedSampleImg
    });
    showToast(`Created sample donation ${created.id} (${created.servings} servings).`);
  });

  // View details
  root.querySelectorAll('[data-donor-view]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const d = store.getState().donations.find((x) => x.id === btn.dataset.donorView);
      if (d) openDonationDetailModal(d);
    });
  });

  // Edit donation modal
  root.querySelectorAll('[data-donor-edit]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const d = store.getState().donations.find((x) => x.id === btn.dataset.donorEdit);
      if (!d) return;
      openModal({
        title: `Edit ${d.id}`,
        subtitle: 'Modify sample donation details',
        bodyHtml: `
          <form id="edit-don-form" class="form-grid">
            <div class="form-group">
              <label class="form-label">Food Title</label>
              <input id="ed-title" class="form-control" value="${escapeHtml(d.title)}" required />
            </div>
            <div class="form-row-2">
              <div class="form-group">
                <label class="form-label">Quantity</label>
                <input id="ed-qty" class="form-control" value="${escapeHtml(d.quantity)}" required />
              </div>
              <div class="form-group">
                <label class="form-label">Servings</label>
                <input id="ed-servings" class="form-control" type="number" min="1" value="${d.servings}" required />
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">Pickup Window</label>
              <input id="ed-window" class="form-control" value="${escapeHtml(d.pickupWindow)}" />
            </div>
            <div style="display:flex;justify-content:flex-end;gap:10px;margin-top:8px">
              <button class="btn btn-secondary" type="button" id="ed-cancel">Cancel</button>
              <button class="btn btn-primary" type="submit">Save Changes</button>
            </div>
          </form>
        `,
        onMount: (mRoot) => {
          mRoot.querySelector('#ed-cancel')?.addEventListener('click', closeModal);
          mRoot.querySelector('#edit-don-form')?.addEventListener('submit', (ev) => {
            ev.preventDefault();
            store.updateDonation(d.id, {
              title: mRoot.querySelector('#ed-title').value,
              quantity: mRoot.querySelector('#ed-qty').value,
              servings: mRoot.querySelector('#ed-servings').value,
              pickupWindow: mRoot.querySelector('#ed-window').value
            });
            closeModal();
            showToast(`Updated sample donation ${d.id}.`);
          });
        }
      });
    });
  });

  // Delete donation
  root.querySelectorAll('[data-donor-del]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.donorDel;
      confirmAction({
        title: `Delete ${id}?`,
        message: 'This will remove the sample donation record from your local browser demo state.',
        confirmLabel: 'Delete Sample',
        danger: true,
        onConfirm: () => {
          store.deleteDonation(id);
          showToast(`Deleted sample donation ${id}.`, 'warning');
        }
      });
    });
  });
}
