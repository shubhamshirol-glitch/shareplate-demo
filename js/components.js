/**
 * SharePlate — Reusable UI Components, Icons, Modals, Toasts & SVG Charts
 */

import { FALLBACK_FOOD_IMG, WORKFLOW_STAGES } from './data.js';
import { store } from './store.js';

const ICONS = {
  leaf: `<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>`,
  sun: `<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>`,
  moon: `<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>`,
  menu: `<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>`,
  refresh: `<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>`,
  clock: `<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>`,
  mapPin: `<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>`,
  sparkles: `<path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>`,
  check: `<polyline points="20 6 9 17 4 12"/>`,
  plus: `<path d="M5 12h14"/><path d="M12 5v14"/>`,
  edit: `<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>`,
  trash: `<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>`,
  truck: `<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>`,
  users: `<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>`,
  heart: `<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>`,
  shield: `<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>`,
  download: `<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>`,
  search: `<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>`,
  close: `<path d="M18 6 6 18"/><path d="m6 6 12 12"/>`,
  chevronDown: `<path d="m6 9 6 6 6-6"/>`,
  arrowRight: `<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>`,
  package: `<path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>`
};

export function icon(name, size = 18) {
  const paths = ICONS[name] || ICONS.leaf;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
}

export const BRAND_LOGO_SVG = `
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M12 21c4.97 0 9-4.03 9-9 0-4.97-4.03-9-9-9S3 7.03 3 12c0 4.97 4.03 9 9 9Z"/>
    <path d="M8.5 14.5c0-3 2.5-5.5 6.5-6-0.5 4-3 6-6.5 6Z"/>
    <path d="M8.5 14.5 7 16"/>
  </svg>
`;

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export function formatCountdown(expiresAt) {
  const diff = expiresAt - Date.now();
  if (diff <= 0) return { text: 'Window Passed', urgent: true, ms: 0 };
  const totalMin = Math.floor(diff / 60000);
  const hrs = Math.floor(totalMin / 60);
  const mins = totalMin % 60;
  if (hrs >= 24) {
    const days = Math.floor(hrs / 24);
    return { text: `${days}d ${hrs % 24}h left`, urgent: false, ms: diff };
  }
  return {
    text: hrs > 0 ? `${hrs}h ${mins}m left` : `${mins}m left`,
    urgent: hrs < 4,
    ms: diff
  };
}

export function formatRelativeTime(ts) {
  const mins = Math.max(1, Math.floor((Date.now() - ts) / 60000));
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

export function statusBadge(status) {
  const label = status.replace('_', ' ');
  return `<span class="badge badge-${status.toLowerCase()}">${escapeHtml(label)}</span>`;
}

export function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.innerHTML = `
    <span style="margin-top:2px;color:${type === 'warning' ? '#F2A65A' : '#BFE8D0'}">${icon(type === 'warning' ? 'sparkles' : 'check', 16)}</span>
    <div>${escapeHtml(message)}</div>
  `;
  container.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateX(16px)';
    el.style.transition = 'all 0.25s ease';
    setTimeout(() => el.remove(), 260);
  }, 3600);
}

export function closeModal() {
  const root = document.getElementById('modal-root');
  if (!root) return;
  root.hidden = true;
  root.innerHTML = '';
}

export function openModal({ title, subtitle = '', bodyHtml, onMount }) {
  const root = document.getElementById('modal-root');
  if (!root) return;
  root.hidden = false;
  root.innerHTML = `
    <div class="modal-card" role="dialog" aria-modal="true" aria-label="${escapeHtml(title)}">
      <div class="modal-head">
        <div>
          <h3 style="font-size:1.3rem">${escapeHtml(title)}</h3>
          ${subtitle ? `<p style="font-size:0.86rem;color:var(--text-muted);margin-top:4px">${escapeHtml(subtitle)}</p>` : ''}
        </div>
        <button class="icon-btn" id="modal-close-btn" type="button" aria-label="Close modal">
          ${icon('close', 18)}
        </button>
      </div>
      <div id="modal-body-slot">${bodyHtml}</div>
    </div>
  `;
  root.querySelector('#modal-close-btn')?.addEventListener('click', closeModal);
  root.onclick = (e) => {
    if (e.target === root) closeModal();
  };
  if (typeof onMount === 'function') onMount(root);
}

export function confirmAction({ title, message, confirmLabel = 'Confirm', danger = false, onConfirm }) {
  openModal({
    title,
    subtitle: 'Demo Confirmation',
    bodyHtml: `
      <p style="color:var(--text-secondary);margin-bottom:22px">${escapeHtml(message)}</p>
      <div style="display:flex;justify-content:flex-end;gap:10px">
        <button class="btn btn-secondary" id="confirm-cancel-btn" type="button">Cancel</button>
        <button class="btn ${danger ? 'btn-danger' : 'btn-primary'}" id="confirm-ok-btn" type="button">${escapeHtml(confirmLabel)}</button>
      </div>
    `,
    onMount: (root) => {
      root.querySelector('#confirm-cancel-btn')?.addEventListener('click', closeModal);
      root.querySelector('#confirm-ok-btn')?.addEventListener('click', () => {
        closeModal();
        onConfirm?.();
      });
    }
  });
}

export function renderWorkflowStepper(status) {
  const activeIdx = WORKFLOW_STAGES.indexOf(status);
  return `
    <div class="workflow-stepper" aria-label="Donation workflow status">
      ${WORKFLOW_STAGES.map((stage, idx) => {
        const isDone = idx < activeIdx || status === 'DELIVERED';
        const isCurrent = idx === activeIdx && status !== 'DELIVERED';
        const cls = isDone ? 'done' : isCurrent ? 'current' : '';
        const line =
          idx < WORKFLOW_STAGES.length - 1
            ? `<div class="wf-line ${idx < activeIdx ? 'done' : ''}"></div>`
            : '';
        return `
          <div class="wf-node ${cls}">
            <span class="wf-dot">${isDone ? icon('check', 12) : idx + 1}</span>
            <span>${stage.replace('_', ' ')}</span>
          </div>
          ${line}
        `;
      }).join('')}
    </div>
  `;
}

export function openSmartMatchModal(donation, ngoId) {
  const state = store.getState();
  const targetNgoId = ngoId || state.ngos[0].id;
  const match = store.calculateSmartMatch(donation, targetNgoId);

  openModal({
    title: `Smart Match Analysis — ${donation.id}`,
    subtitle: `Simulated compatibility for ${match.ngoName}`,
    bodyHtml: `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:16px;padding:18px;border-radius:14px;background:var(--mint-soft);margin-bottom:18px;flex-wrap:wrap">
        <div>
          <span class="badge badge-available" style="margin-bottom:6px">${escapeHtml(match.tier)}</span>
          <div style="font-family:var(--font-display);font-size:2rem;font-weight:800;color:var(--primary)">
            ${match.total}% Match
          </div>
          <div style="font-size:0.84rem;color:var(--text-secondary)">${escapeHtml(donation.title)}</div>
        </div>
        <div style="text-align:right;font-size:0.82rem;color:var(--text-muted)">
          <div><strong>${donation.servings}</strong> Servings</div>
          <div>${escapeHtml(donation.location)}</div>
          <span class="badge badge-demo" style="margin-top:6px">Simulated Score</span>
        </div>
      </div>

      <div style="display:grid;gap:14px;margin-bottom:22px">
        ${match.breakdown
          .map(
            (b) => `
          <div>
            <div style="display:flex;justify-content:space-between;font-size:0.85rem;font-weight:600;margin-bottom:5px">
              <span>${escapeHtml(b.label)}</span>
              <span class="mono">${b.score}%</span>
            </div>
            <div class="match-bar-track">
              <div class="match-bar-fill" style="width:${b.score}%"></div>
            </div>
            <div style="font-size:0.78rem;color:var(--text-muted);margin-top:4px">${escapeHtml(b.detail)}</div>
          </div>
        `
          )
          .join('')}
      </div>

      <div style="display:flex;justify-content:flex-end;gap:10px">
        <button class="btn btn-secondary" id="sm-close-btn" type="button">Close</button>
        ${
          donation.status === 'AVAILABLE'
            ? `<button class="btn btn-primary" id="sm-claim-btn" type="button">Claim This Donation (Demo)</button>`
            : ''
        }
      </div>
    `,
    onMount: (root) => {
      root.querySelector('#sm-close-btn')?.addEventListener('click', closeModal);
      root.querySelector('#sm-claim-btn')?.addEventListener('click', () => {
        store.claimDonation(donation.id, targetNgoId);
        closeModal();
        showToast(`Claimed ${donation.id} for ${match.ngoName} (Demo).`);
      });
    }
  });
}

export function openDonationDetailModal(donation) {
  const state = store.getState();
  const ngo = state.ngos.find((n) => n.id === donation.claimedByNgoId);
  const vol = state.volunteers.find((v) => v.id === donation.assignedVolunteerId);
  const cd = formatCountdown(donation.expiresAt);

  openModal({
    title: donation.title,
    subtitle: `${donation.id} • Sample Bengaluru Listing`,
    bodyHtml: `
      <div style="border-radius:14px;overflow:hidden;height:210px;margin-bottom:16px;background:var(--bg-surface-alt)">
        <img src="${escapeHtml(donation.imageUrl)}" alt="${escapeHtml(donation.title)}"
          onerror="this.src='${FALLBACK_FOOD_IMG}'"
          style="width:100%;height:100%;object-fit:cover" />
      </div>

      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px">
        ${statusBadge(donation.status)}
        <span class="badge badge-demo">${escapeHtml(donation.category)}</span>
        <span class="badge badge-demo">${escapeHtml(cd.text)}</span>
      </div>

      ${renderWorkflowStepper(donation.status)}

      <div class="donation-specs" style="margin:16px 0">
        <div class="spec-item"><span class="spec-label">Quantity</span><span class="spec-val">${escapeHtml(donation.quantity)} (${donation.servings} servings)</span></div>
        <div class="spec-item"><span class="spec-label">Donor</span><span class="spec-val">${escapeHtml(donation.donorName)}</span></div>
        <div class="spec-item"><span class="spec-label">Pickup Location</span><span class="spec-val">${escapeHtml(donation.location)}</span></div>
        <div class="spec-item"><span class="spec-label">Pickup Window</span><span class="spec-val">${escapeHtml(donation.pickupWindow)}</span></div>
        <div class="spec-item"><span class="spec-label">Claimed By NGO</span><span class="spec-val">${ngo ? escapeHtml(ngo.name) : 'Not yet claimed'}</span></div>
        <div class="spec-item"><span class="spec-label">Assigned Volunteer</span><span class="spec-val">${vol ? escapeHtml(vol.name) : 'Pending assignment'}</span></div>
      </div>

      <p style="font-size:0.88rem;color:var(--text-secondary);margin-bottom:18px">${escapeHtml(donation.notes)}</p>

      <div style="display:flex;justify-content:flex-end">
        <button class="btn btn-secondary" id="detail-close-btn" type="button">Close</button>
      </div>
    `,
    onMount: (root) => {
      root.querySelector('#detail-close-btn')?.addEventListener('click', closeModal);
    }
  });
}

export function animateCounters(container) {
  const els = container.querySelectorAll('[data-count-to]');
  els.forEach((el) => {
    const target = Number(el.getAttribute('data-count-to')) || 0;
    const suffix = el.getAttribute('data-count-suffix') || '';
    const duration = 900;
    const start = performance.now();
    const step = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = Math.round(target * eased);
      el.textContent = val.toLocaleString('en-IN') + suffix;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}

/**
 * Pure SVG Bar Chart for Admin Dashboard (Donation Activity by Status)
 */
export function renderActivityBarChart(donations) {
  const counts = WORKFLOW_STAGES.map((stage) => ({
    label: stage.replace('_', ' '),
    count: donations.filter((d) => d.status === stage).length
  }));
  const maxVal = Math.max(1, ...counts.map((c) => c.count));
  const width = 520;
  const height = 210;
  const barW = 56;
  const gap = 36;
  const startX = 42;
  const baseY = 172;
  const colors = ['#23865B', '#F2A65A', '#3B82F6', '#8B5CF6', '#123D32'];

  const bars = counts
    .map((item, i) => {
      const h = Math.max(8, Math.round((item.count / maxVal) * 125));
      const x = startX + i * (barW + gap);
      const y = baseY - h;
      return `
        <g>
          <rect x="${x}" y="${y}" width="${barW}" height="${h}" rx="8" fill="${colors[i]}">
            <title>${item.label}: ${item.count} sample donations</title>
          </rect>
          <text x="${x + barW / 2}" y="${y - 8}" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">${item.count}</text>
          <text x="${x + barW / 2}" y="${baseY + 20}" text-anchor="middle" font-size="10" font-weight="600" fill="var(--text-muted)">${item.label}</text>
        </g>
      `;
    })
    .join('');

  return `
    <svg viewBox="0 0 ${width} ${height}" class="chart-box" role="img" aria-label="Sample donation activity by workflow status">
      <line x1="24" y1="${baseY}" x2="${width - 20}" y2="${baseY}" stroke="var(--border-strong)" stroke-width="1.5"/>
      ${bars}
    </svg>
  `;
}

/**
 * Pure SVG Donut Chart for Admin Dashboard (Category Distribution)
 */
export function renderCategoryDonutChart(donations) {
  const map = new Map();
  donations.forEach((d) => map.set(d.category, (map.get(d.category) || 0) + 1));
  const entries = [...map.entries()];
  const total = Math.max(1, donations.length);
  const palette = ['#23865B', '#F2A65A', '#123D32', '#3B82F6', '#8B5CF6'];

  let cumulative = 0;
  const r = 56;
  const cx = 80;
  const cy = 85;
  const circ = 2 * Math.PI * r;

  const slices = entries
    .map(([cat, count], idx) => {
      const pct = count / total;
      const dash = pct * circ;
      const offset = -cumulative * circ;
      cumulative += pct;
      return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="transparent" stroke="${palette[idx % palette.length]}" stroke-width="22" stroke-dasharray="${dash} ${circ}" stroke-dashoffset="${offset}" transform="rotate(-90 ${cx} ${cy})"><title>${cat}: ${count}</title></circle>`;
    })
    .join('');

  const legend = entries
    .map(
      ([cat, count], idx) => `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:0.8rem">
        <span style="display:inline-flex;align-items:center;gap:7px">
          <span style="width:10px;height:10px;border-radius:3px;background:${palette[idx % palette.length]}"></span>
          <span>${escapeHtml(cat)}</span>
        </span>
        <strong class="mono">${count}</strong>
      </div>
    `
    )
    .join('');

  return `
    <div style="display:flex;align-items:center;gap:18px;flex-wrap:wrap">
      <svg width="160" height="170" viewBox="0 0 160 170" role="img" aria-label="Sample donations by category">
        ${slices}
        <text x="${cx}" y="${cy + 4}" text-anchor="middle" font-size="20" font-weight="800" fill="currentColor">${donations.length}</text>
        <text x="${cx}" y="${cy + 20}" text-anchor="middle" font-size="10" fill="var(--text-muted)">TOTAL</text>
      </svg>
      <div style="flex:1;min-width:150px;display:grid;gap:8px">${legend}</div>
    </div>
  `;
}
