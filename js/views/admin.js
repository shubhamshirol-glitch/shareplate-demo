/**
 * SharePlate — Administrator Analytics & Operations Dashboard
 */

import { store } from '../store.js';
import {
  escapeHtml,
  formatRelativeTime,
  icon,
  openDonationDetailModal,
  renderActivityBarChart,
  renderCategoryDonutChart,
  showToast,
  statusBadge
} from '../components.js';

export function renderAdminDashboard(root) {
  const state = store.getState();
  const totalUsers = state.donors.length + state.ngos.length + state.volunteers.length;
  const totalDonations = state.donations.length;
  const completedDonations = state.donations.filter((d) => d.status === 'DELIVERED').length;
  const availableDonations = state.donations.filter((d) => d.status === 'AVAILABLE').length;
  const totalServings = state.donations.reduce((acc, d) => acc + d.servings, 0);
  const claimedPendingAssign = state.donations.filter((d) => d.status === 'CLAIMED');

  root.innerHTML = `
    <div class="dashboard-shell theme-admin">
      <div class="container">
        <!-- Hero Bar -->
        <div class="dashboard-hero-bar">
          <div>
            <span class="badge" style="background:rgba(255,255,255,0.16);color:#BFE8D0;margin-bottom:8px">
              ADMINISTRATOR COMMAND CENTER • DEMO ANALYTICS
            </span>
            <h1 style="color:#fff;font-size:1.85rem">Platform Operations &amp; Analytics</h1>
            <p style="color:rgba(255,255,255,0.82);font-size:0.92rem;margin-top:4px">
              Simulated Bengaluru network overview, volunteer dispatch, user directory, and sample CSV export.
            </p>
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap">
            <button class="btn btn-accent btn-sm" id="admin-export-csv" type="button">
              ${icon('download', 16)}
              <span>Export Sample CSV</span>
            </button>
          </div>
        </div>

        <!-- 8 KPIs -->
        <div class="kpi-grid">
          <div class="card kpi-card"><span class="kpi-label">Total Users</span><span class="kpi-val mono">${totalUsers}</span><span class="kpi-sub">Sample accounts</span></div>
          <div class="card kpi-card"><span class="kpi-label">Total Donors</span><span class="kpi-val mono">${state.donors.length}</span><span class="kpi-sub">Bengaluru kitchens</span></div>
          <div class="card kpi-card"><span class="kpi-label">Total NGOs</span><span class="kpi-val mono">${state.ngos.length}</span><span class="kpi-sub">Partner charities</span></div>
          <div class="card kpi-card"><span class="kpi-label">Total Volunteers</span><span class="kpi-val mono">${state.volunteers.length}</span><span class="kpi-sub">Active demo riders</span></div>
          <div class="card kpi-card"><span class="kpi-label">Total Donations</span><span class="kpi-val mono">${totalDonations}</span><span class="kpi-sub">All sample records</span></div>
          <div class="card kpi-card"><span class="kpi-label">Completed</span><span class="kpi-val mono">${completedDonations}</span><span class="kpi-sub">Delivered status</span></div>
          <div class="card kpi-card"><span class="kpi-label">Available</span><span class="kpi-val mono">${availableDonations}</span><span class="kpi-sub">Ready to claim</span></div>
          <div class="card kpi-card"><span class="kpi-label">Servings Redistributed</span><span class="kpi-val mono">${totalServings}</span><span class="kpi-sub">Simulated meals</span></div>
        </div>

        <!-- Charts -->
        <div class="charts-grid">
          <section class="card panel">
            <div class="panel-header">
              <div>
                <h2 style="font-size:1.15rem">Donation Activity by Workflow Stage</h2>
                <p style="font-size:0.82rem;color:var(--text-muted)">Live distribution across the 5-stage demo pipeline</p>
              </div>
              <span class="badge badge-demo">Sample Data</span>
            </div>
            ${renderActivityBarChart(state.donations)}
          </section>

          <section class="card panel">
            <div class="panel-header">
              <div>
                <h2 style="font-size:1.15rem">Category Breakdown</h2>
                <p style="font-size:0.82rem;color:var(--text-muted)">Share by food type</p>
              </div>
            </div>
            ${renderCategoryDonutChart(state.donations)}
          </section>
        </div>

        <!-- Volunteer Assignment Simulation & Activity Feed -->
        <div class="benefits-grid" style="margin-bottom:28px">
          <section class="card panel">
            <div class="panel-header">
              <div>
                <h2 style="font-size:1.15rem">Volunteer Assignment Simulation</h2>
                <p style="font-size:0.82rem;color:var(--text-muted)">Assign a rider to NGO-claimed donations (CLAIMED &rarr; ASSIGNED).</p>
              </div>
              <span class="badge badge-claimed">${claimedPendingAssign.length} Pending</span>
            </div>
            ${
              claimedPendingAssign.length === 0
                ? `<div class="empty-state" style="padding:26px"><p style="font-size:0.88rem;color:var(--text-muted)">All claimed donations currently have assigned volunteers.</p></div>`
                : `<div style="display:grid;gap:12px">
                    ${claimedPendingAssign
                      .map((d) => {
                        const ngo = state.ngos.find((n) => n.id === d.claimedByNgoId);
                        return `
                          <div style="padding:14px;border-radius:12px;background:var(--bg-surface-alt);display:grid;gap:10px">
                            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
                              <div>
                                <strong class="mono" style="font-size:0.78rem">${d.id}</strong>
                                <div style="font-weight:600">${escapeHtml(d.title)}</div>
                                <div style="font-size:0.8rem;color:var(--text-muted)">${escapeHtml(d.location)} &rarr; ${ngo ? escapeHtml(ngo.name) : 'NGO'}</div>
                              </div>
                              ${statusBadge(d.status)}
                            </div>
                            <div style="display:flex;gap:8px;align-items:center">
                              <select class="form-control" id="assign-sel-${d.id}" style="padding:7px 10px;font-size:0.84rem">
                                ${state.volunteers
                                  .map(
                                    (v) =>
                                      `<option value="${v.id}">${escapeHtml(v.name)} (${escapeHtml(v.zone)})</option>`
                                  )
                                  .join('')}
                              </select>
                              <button class="btn btn-primary btn-sm" data-admin-assign="${d.id}" type="button">Assign</button>
                            </div>
                          </div>
                        `;
                      })
                      .join('')}
                  </div>`
            }
          </section>

          <section class="card panel">
            <div class="panel-header">
              <div>
                <h2 style="font-size:1.15rem">Live Demo Activity Log</h2>
                <p style="font-size:0.82rem;color:var(--text-muted)">Recent simulated actions across all portals</p>
              </div>
              <span class="badge badge-demo">Real-time</span>
            </div>
            <div style="display:grid;gap:10px;max-height:300px;overflow-y:auto">
              ${state.activities
                .slice(0, 8)
                .map(
                  (a) => `
                <div style="padding:10px 12px;border-radius:10px;background:var(--bg-surface-alt);font-size:0.84rem;display:flex;justify-content:space-between;gap:10px">
                  <span>${escapeHtml(a.text)}</span>
                  <span class="mono" style="font-size:0.75rem;color:var(--text-muted);white-space:nowrap">${formatRelativeTime(a.timestamp)}</span>
                </div>
              `
                )
                .join('')}
            </div>
          </section>
        </div>

        <!-- Recent Donation Records & Interactive Workflow Simulator -->
        <section class="card panel" style="margin-bottom:28px">
          <div class="panel-header">
            <div>
              <h2 style="font-size:1.2rem">Recent Donation Records &amp; Workflow Simulator</h2>
              <p style="font-size:0.82rem;color:var(--text-muted)">Inspect or advance any sample record through AVAILABLE &rarr; CLAIMED &rarr; ASSIGNED &rarr; PICKED UP &rarr; DELIVERED.</p>
            </div>
          </div>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Food Item (Sample)</th>
                  <th>Donor &amp; Area</th>
                  <th>Servings</th>
                  <th>Status</th>
                  <th>Demo Action</th>
                </tr>
              </thead>
              <tbody>
                ${state.donations
                  .map((d) => {
                    let nextBtn = `<span style="font-size:0.78rem;color:var(--text-muted)">Completed</span>`;
                    if (d.status === 'AVAILABLE') {
                      nextBtn = `<button class="btn btn-secondary btn-xs" data-sim-step="${d.id}" data-next="claim" type="button">Simulate Claim</button>`;
                    } else if (d.status === 'CLAIMED') {
                      nextBtn = `<button class="btn btn-secondary btn-xs" data-sim-step="${d.id}" data-next="assign" type="button">Assign Rider</button>`;
                    } else if (d.status === 'ASSIGNED') {
                      nextBtn = `<button class="btn btn-accent btn-xs" data-sim-step="${d.id}" data-next="pickup" type="button">Confirm Pickup</button>`;
                    } else if (d.status === 'PICKED_UP') {
                      nextBtn = `<button class="btn btn-primary btn-xs" data-sim-step="${d.id}" data-next="deliver" type="button">Confirm Delivery</button>`;
                    }
                    return `
                      <tr>
                        <td class="mono" style="font-weight:600">${d.id}</td>
                        <td>
                          <div style="font-weight:600">${escapeHtml(d.title)}</div>
                          <div style="font-size:0.77rem;color:var(--text-muted)">${escapeHtml(d.category)}</div>
                        </td>
                        <td>
                          <div>${escapeHtml(d.donorName)}</div>
                          <div style="font-size:0.77rem;color:var(--text-muted)">${escapeHtml(d.location)}</div>
                        </td>
                        <td class="mono">${d.servings}</td>
                        <td>${statusBadge(d.status)}</td>
                        <td>
                          <div style="display:flex;gap:6px;align-items:center">
                            ${nextBtn}
                            <button class="btn btn-ghost btn-xs" data-admin-view="${d.id}" type="button">View</button>
                          </div>
                        </td>
                      </tr>
                    `;
                  })
                  .join('')}
              </tbody>
            </table>
          </div>
        </section>

        <!-- User Management Mockup -->
        <section class="card panel">
          <div class="panel-header">
            <div>
              <h2 style="font-size:1.2rem">Demo User Management Mockup</h2>
              <p style="font-size:0.82rem;color:var(--text-muted)">Sample Donors, NGOs, and Volunteers in Bengaluru (toggle active state).</p>
            </div>
            <span class="badge badge-demo">${totalUsers} Sample Accounts</span>
          </div>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Role</th>
                  <th>Bengaluru Area / Zone</th>
                  <th>Status</th>
                  <th>Toggle</th>
                </tr>
              </thead>
              <tbody>
                ${[
                  ...state.donors.map((x) => ({ ...x, roleLabel: 'Food Donor', kind: 'donor', areaText: x.area })),
                  ...state.ngos.map((x) => ({ ...x, roleLabel: 'NGO / Charity', kind: 'ngo', areaText: x.area })),
                  ...state.volunteers.map((x) => ({ ...x, roleLabel: 'Volunteer', kind: 'volunteer', areaText: x.zone }))
                ]
                  .map(
                    (u) => `
                  <tr>
                    <td style="font-weight:600">${escapeHtml(u.name)}</td>
                    <td><span class="badge badge-demo">${u.roleLabel}</span></td>
                    <td>${escapeHtml(u.areaText)}</td>
                    <td>
                      <span class="badge ${u.active ? 'badge-available' : 'badge-claimed'}">
                        ${u.active ? 'Active' : 'Paused'}
                      </span>
                    </td>
                    <td>
                      <button class="btn btn-secondary btn-xs" data-toggle-user="${u.id}" data-kind="${u.kind}" type="button">
                        ${u.active ? 'Pause' : 'Activate'}
                      </button>
                    </td>
                  </tr>
                `
                  )
                  .join('')}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  `;

  root.querySelector('#admin-export-csv')?.addEventListener('click', () => {
    store.exportDonationsCSV();
    showToast('Exported sample donations CSV file.');
  });

  root.querySelectorAll('[data-admin-assign]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.adminAssign;
      const volId = root.querySelector(`#assign-sel-${id}`)?.value;
      store.assignVolunteer(id, volId);
      showToast(`Assigned volunteer to ${id}. Status: ASSIGNED.`);
    });
  });

  root.querySelectorAll('[data-sim-step]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.simStep;
      const next = btn.dataset.next;
      if (next === 'claim') {
        store.claimDonation(id, state.ngos[0].id);
        showToast(`${id} marked CLAIMED (Demo).`);
      } else if (next === 'assign') {
        store.assignVolunteer(id, state.volunteers[0].id);
        showToast(`${id} marked ASSIGNED (Demo).`);
      } else if (next === 'pickup') {
        store.confirmPickup(id);
        showToast(`${id} marked PICKED UP (Demo).`);
      } else if (next === 'deliver') {
        store.confirmDelivery(id);
        showToast(`${id} marked DELIVERED (Demo).`);
      }
    });
  });

  root.querySelectorAll('[data-admin-view]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const d = store.getState().donations.find((x) => x.id === btn.dataset.adminView);
      if (d) openDonationDetailModal(d);
    });
  });

  root.querySelectorAll('[data-toggle-user]').forEach((btn) => {
    btn.addEventListener('click', () => {
      store.toggleEntityVerified(btn.dataset.kind, btn.dataset.toggleUser);
      showToast('Updated sample account status (Demo).', 'info');
    });
  });
}
