/**
 * SharePlate — Volunteer Dispatch Dashboard
 * Assigned pickups, upcoming tasks, pickup/delivery confirmation simulation, and history.
 */

import { FALLBACK_FOOD_IMG } from '../data.js';
import { store } from '../store.js';
import {
  escapeHtml,
  icon,
  openDonationDetailModal,
  renderWorkflowStepper,
  showToast,
  statusBadge
} from '../components.js';

export function renderVolunteerDashboard(root) {
  const state = store.getState();
  const activeVol =
    state.volunteers.find((v) => v.id === state.session.userId) || state.volunteers[0];

  const myTasks = state.donations.filter((d) => d.assignedVolunteerId === activeVol.id);
  const activeAssignments = myTasks.filter(
    (d) => d.status === 'ASSIGNED' || d.status === 'PICKED_UP'
  );
  const completedHistory = myTasks.filter((d) => d.status === 'DELIVERED');
  const upcomingQueue = state.donations.filter((d) => d.status === 'CLAIMED');

  root.innerHTML = `
    <div class="dashboard-shell theme-volunteer">
      <div class="container">
        <!-- Hero Bar -->
        <div class="dashboard-hero-bar">
          <div>
            <span class="badge" style="background:rgba(255,255,255,0.16);color:#F7BC7D;margin-bottom:8px">
              VOLUNTEER DISPATCH • LAST-MILE DEMO
            </span>
            <h1 style="color:#fff;font-size:1.85rem">${escapeHtml(activeVol.name)}</h1>
            <p style="color:rgba(255,255,255,0.82);font-size:0.92rem;margin-top:4px">
              ${escapeHtml(activeVol.vehicle)} &bull; Zone: ${escapeHtml(activeVol.zone)} &bull; Rating: ${activeVol.rating} / 5.0
            </p>
          </div>
          <div>
            <select id="vol-persona-switch" class="demo-select" aria-label="Switch sample volunteer">
              ${state.volunteers
                .map(
                  (v) =>
                    `<option value="${v.id}" ${v.id === activeVol.id ? 'selected' : ''}>${escapeHtml(v.name)}</option>`
                )
                .join('')}
            </select>
          </div>
        </div>

        <!-- KPIs -->
        <div class="kpi-grid">
          <div class="card kpi-card">
            <span class="kpi-label">Active Pickups</span>
            <span class="kpi-val mono">${activeAssignments.length}</span>
            <span class="kpi-sub">Assigned / In Transit</span>
          </div>
          <div class="card kpi-card">
            <span class="kpi-label">Upcoming Queue</span>
            <span class="kpi-val mono">${upcomingQueue.length}</span>
            <span class="kpi-sub">Claimed, awaiting rider</span>
          </div>
          <div class="card kpi-card">
            <span class="kpi-label">Completed (Demo)</span>
            <span class="kpi-val mono">${activeVol.completedDeliveries}</span>
            <span class="kpi-sub">Total sample runs</span>
          </div>
          <div class="card kpi-card">
            <span class="kpi-label">Vehicle Mode</span>
            <span class="kpi-val" style="font-size:1.1rem">${escapeHtml(activeVol.vehicle)}</span>
            <span class="kpi-sub">${escapeHtml(activeVol.zone)}</span>
          </div>
        </div>

        <!-- Active Assigned Pickups -->
        <section class="card panel" style="margin-bottom:24px">
          <div class="panel-header">
            <div>
              <h2 style="font-size:1.25rem">Assigned Pickups &amp; Active Deliveries</h2>
              <p style="font-size:0.84rem;color:var(--text-muted)">Simulate pickup and delivery confirmations to advance the workflow.</p>
            </div>
            <span class="badge badge-assigned">${activeAssignments.length} Active</span>
          </div>

          ${
            activeAssignments.length === 0
              ? `<div class="empty-state">
                  <p style="font-weight:600;margin-bottom:6px">No active pickups assigned to ${escapeHtml(activeVol.name)}</p>
                  <p style="font-size:0.85rem;color:var(--text-muted)">You can self-assign an upcoming claimed task below or assign one from the Admin Dashboard.</p>
                </div>`
              : `<div style="display:grid;gap:18px">
                  ${activeAssignments
                    .map((d) => {
                      const donor = state.donors.find((x) => x.id === d.donorId);
                      const ngo = state.ngos.find((x) => x.id === d.claimedByNgoId);
                      return `
                        <article class="card" style="padding:20px;background:var(--bg-surface-alt)">
                          <div style="display:flex;gap:16px;align-items:flex-start;flex-wrap:wrap;margin-bottom:14px">
                            <img src="${escapeHtml(d.imageUrl)}" alt="${escapeHtml(d.title)}"
                              onerror="this.src='${FALLBACK_FOOD_IMG}'"
                              style="width:88px;height:88px;border-radius:12px;object-fit:cover;flex-shrink:0" />
                            <div style="flex:1;min-width:220px">
                              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px">
                                <strong class="mono" style="font-size:0.8rem;color:var(--text-muted)">${d.id}</strong>
                                ${statusBadge(d.status)}
                              </div>
                              <h3 style="font-size:1.12rem;margin-bottom:6px">${escapeHtml(d.title)}</h3>
                              <div class="form-row-2" style="font-size:0.84rem">
                                <div style="padding:10px;border-radius:10px;background:var(--bg-surface)">
                                  <span class="spec-label">Pickup From (Donor)</span>
                                  <div style="font-weight:600">${escapeHtml(d.donorName)}</div>
                                  <div style="color:var(--text-muted);font-size:0.8rem">${escapeHtml(donor ? donor.address : d.location)}</div>
                                  <div style="color:var(--primary);font-size:0.78rem;margin-top:3px">${escapeHtml(d.pickupWindow)}</div>
                                </div>
                                <div style="padding:10px;border-radius:10px;background:var(--bg-surface)">
                                  <span class="spec-label">Deliver To (NGO)</span>
                                  <div style="font-weight:600">${ngo ? escapeHtml(ngo.name) : 'NGO Partner'}</div>
                                  <div style="color:var(--text-muted);font-size:0.8rem">${ngo ? escapeHtml(ngo.address) : 'Bengaluru Hub'}</div>
                                  <div style="color:var(--text-secondary);font-size:0.78rem;margin-top:3px">${escapeHtml(d.quantity)} &bull; ${d.servings} servings</div>
                                </div>
                              </div>
                            </div>
                          </div>

                          ${renderWorkflowStepper(d.status)}

                          <div style="display:flex;justify-content:flex-end;gap:10px;margin-top:14px;flex-wrap:wrap">
                            <button class="btn btn-secondary btn-sm" data-vol-detail="${d.id}" type="button">View Details</button>
                            ${
                              d.status === 'ASSIGNED'
                                ? `<button class="btn btn-accent btn-sm" data-vol-pickup="${d.id}" type="button">${icon('package', 15)} Confirm Pickup (Demo)</button>`
                                : `<button class="btn btn-primary btn-sm" data-vol-deliver="${d.id}" type="button">${icon('check', 15)} Confirm Delivery (Demo)</button>`
                            }
                          </div>
                        </article>
                      `;
                    })
                    .join('')}
                </div>`
          }
        </section>

        <div class="benefits-grid">
          <!-- Upcoming Tasks (Claimed, waiting for volunteer) -->
          <section class="card panel">
            <div class="panel-header">
              <div>
                <h2 style="font-size:1.15rem">Upcoming Claimed Tasks</h2>
                <p style="font-size:0.82rem;color:var(--text-muted)">NGO-claimed donations ready for rider pickup.</p>
              </div>
              <span class="badge badge-claimed">${upcomingQueue.length} Waiting</span>
            </div>
            ${
              upcomingQueue.length === 0
                ? `<div class="empty-state" style="padding:28px"><p style="font-size:0.9rem;color:var(--text-muted)">No unassigned claimed donations right now.</p></div>`
                : `<div style="display:grid;gap:12px">
                    ${upcomingQueue
                      .map((d) => {
                        const ngo = state.ngos.find((n) => n.id === d.claimedByNgoId);
                        return `
                          <div style="padding:14px;border-radius:12px;background:var(--bg-surface-alt);display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
                            <div>
                              <strong class="mono" style="font-size:0.78rem">${d.id}</strong>
                              <div style="font-weight:600;font-size:0.95rem">${escapeHtml(d.title)}</div>
                              <div style="font-size:0.8rem;color:var(--text-muted)">
                                ${escapeHtml(d.location)} &rarr; ${ngo ? escapeHtml(ngo.area) : 'NGO'} (${d.servings} servings)
                              </div>
                            </div>
                            <button class="btn btn-primary btn-xs" data-vol-take="${d.id}" type="button">Accept Task (Demo)</button>
                          </div>
                        `;
                      })
                      .join('')}
                  </div>`
            }
          </section>

          <!-- Completed Assignment History -->
          <section class="card panel">
            <div class="panel-header">
              <div>
                <h2 style="font-size:1.15rem">Completed Assignment History</h2>
                <p style="font-size:0.82rem;color:var(--text-muted)">Recent sample deliveries completed by ${escapeHtml(activeVol.name)}.</p>
              </div>
              <span class="badge badge-delivered">${completedHistory.length} Delivered</span>
            </div>
            ${
              completedHistory.length === 0
                ? `<div class="empty-state" style="padding:28px"><p style="font-size:0.9rem;color:var(--text-muted)">Complete an active delivery to see it logged here.</p></div>`
                : `<div style="display:grid;gap:10px">
                    ${completedHistory
                      .map((d) => {
                        const ngo = state.ngos.find((n) => n.id === d.claimedByNgoId);
                        return `
                          <div style="padding:12px 14px;border-radius:12px;background:var(--bg-surface-alt);display:flex;justify-content:space-between;align-items:center;gap:10px">
                            <div>
                              <strong style="font-size:0.92rem">${escapeHtml(d.title)}</strong>
                              <div style="font-size:0.79rem;color:var(--text-muted)">
                                ${d.id} &bull; Delivered to ${ngo ? escapeHtml(ngo.name) : 'NGO'} &bull; ${d.servings} servings
                              </div>
                            </div>
                            ${statusBadge('DELIVERED')}
                          </div>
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

  root.querySelector('#vol-persona-switch')?.addEventListener('change', (e) => {
    store.loginAs('volunteer', e.target.value);
    showToast(`Switched volunteer view to ${store.getState().session.userName}`, 'info');
  });

  root.querySelectorAll('[data-vol-detail]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const d = store.getState().donations.find((x) => x.id === btn.dataset.volDetail);
      if (d) openDonationDetailModal(d);
    });
  });

  root.querySelectorAll('[data-vol-pickup]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.volPickup;
      store.confirmPickup(id);
      showToast(`Pickup confirmed for ${id}! Status: PICKED UP.`);
    });
  });

  root.querySelectorAll('[data-vol-deliver]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.volDeliver;
      store.confirmDelivery(id);
      showToast(`Delivery confirmed for ${id}! Status: DELIVERED.`);
    });
  });

  root.querySelectorAll('[data-vol-take]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.volTake;
      store.assignVolunteer(id, activeVol.id);
      showToast(`Assigned ${id} to ${activeVol.name}. Status: ASSIGNED.`);
    });
  });
}
