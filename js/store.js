/**
 * SharePlate — Client-Side Demo State Store (localStorage)
 * Manages mock authentication, CRUD operations, workflow state transitions,
 * Smart Match scoring, and CSV export. No backend or real database.
 */

import {
  DEMO_DONORS,
  DEMO_NGOS,
  DEMO_VOLUNTEERS,
  createInitialDonations,
  createInitialActivities,
  FALLBACK_FOOD_IMG
} from './data.js';

const STORAGE_KEY = 'shareplate_demo_state_v1';

function buildDefaultState() {
  const now = Date.now();
  return {
    theme: 'light',
    session: {
      role: 'public', // 'public' | 'donor' | 'ngo' | 'volunteer' | 'admin'
      userId: null,
      userName: 'Guest Visitor'
    },
    donors: structuredClone(DEMO_DONORS),
    ngos: structuredClone(DEMO_NGOS),
    volunteers: structuredClone(DEMO_VOLUNTEERS),
    donations: createInitialDonations(now),
    activities: createInitialActivities(now)
  };
}

class DemoStore {
  constructor() {
    this.state = this.load();
    this.listeners = new Set();
  }

  load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return buildDefaultState();
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.donations)) {
        return buildDefaultState();
      }
      return parsed;
    } catch {
      return buildDefaultState();
    }
  }

  save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  notify() {
    this.save();
    this.listeners.forEach((fn) => fn(this.state));
  }

  getState() {
    return this.state;
  }

  setTheme(theme) {
    this.state.theme = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', this.state.theme);
    this.notify();
  }

  toggleTheme() {
    this.setTheme(this.state.theme === 'dark' ? 'light' : 'dark');
  }

  resetDemo() {
    const currentTheme = this.state.theme;
    this.state = buildDefaultState();
    this.state.theme = currentTheme;
    this.notify();
  }

  loginAs(role, userId = null) {
    if (role === 'public') {
      this.state.session = { role: 'public', userId: null, userName: 'Guest Visitor' };
    } else if (role === 'donor') {
      const donor = this.state.donors.find((d) => d.id === userId) || this.state.donors[0];
      this.state.session = { role: 'donor', userId: donor.id, userName: donor.name };
    } else if (role === 'ngo') {
      const ngo = this.state.ngos.find((n) => n.id === userId) || this.state.ngos[0];
      this.state.session = { role: 'ngo', userId: ngo.id, userName: ngo.name };
    } else if (role === 'volunteer') {
      const vol = this.state.volunteers.find((v) => v.id === userId) || this.state.volunteers[0];
      this.state.session = { role: 'volunteer', userId: vol.id, userName: vol.name };
    } else if (role === 'admin') {
      this.state.session = {
        role: 'admin',
        userId: 'admin-1',
        userName: 'Platform Administrator (Demo)'
      };
    }
    this.notify();
  }

  addActivity(text, type = 'info') {
    this.state.activities.unshift({
      id: 'act-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
      timestamp: Date.now(),
      text,
      type
    });
    if (this.state.activities.length > 30) {
      this.state.activities.length = 30;
    }
  }

  createDonation(payload) {
    const donor =
      this.state.donors.find((d) => d.id === payload.donorId) || this.state.donors[0];
    const nextNum = 1001 + this.state.donations.length + Math.floor(Math.random() * 50);
    const hours = Number(payload.expiryHours) || 6;
    const newDonation = {
      id: `SP-${nextNum}`,
      title: payload.title.trim(),
      category: payload.category,
      quantity: payload.quantity.trim(),
      servings: Math.max(1, Number(payload.servings) || 20),
      dietary: payload.dietary?.trim() || 'Vegetarian • Demo Entry',
      donorId: donor.id,
      donorName: donor.name,
      location: payload.location?.trim() || donor.area,
      pickupWindow: payload.pickupWindow?.trim() || 'Today, Flexible Window',
      expiresAt: Date.now() + hours * 3600 * 1000,
      status: 'AVAILABLE',
      claimedByNgoId: null,
      assignedVolunteerId: null,
      imageUrl: payload.imageUrl || FALLBACK_FOOD_IMG,
      notes: payload.notes?.trim() || 'Sample donation created in demo mode.',
      createdAt: Date.now()
    };
    this.state.donations.unshift(newDonation);
    this.addActivity(
      `${donor.name} listed ${newDonation.id} (${newDonation.servings} servings) in ${newDonation.location}.`,
      'available'
    );
    this.notify();
    return newDonation;
  }

  updateDonation(id, updates) {
    const idx = this.state.donations.findIndex((d) => d.id === id);
    if (idx === -1) return null;
    const existing = this.state.donations[idx];
    this.state.donations[idx] = {
      ...existing,
      ...updates,
      servings: updates.servings ? Math.max(1, Number(updates.servings)) : existing.servings
    };
    this.addActivity(`Updated sample donation ${id} (${this.state.donations[idx].title}).`, 'info');
    this.notify();
    return this.state.donations[idx];
  }

  deleteDonation(id) {
    const target = this.state.donations.find((d) => d.id === id);
    if (!target) return false;
    this.state.donations = this.state.donations.filter((d) => d.id !== id);
    this.addActivity(`Deleted sample donation ${id} (${target.title}).`, 'info');
    this.notify();
    return true;
  }

  claimDonation(donationId, ngoId) {
    const d = this.state.donations.find((item) => item.id === donationId);
    const ngo = this.state.ngos.find((n) => n.id === ngoId) || this.state.ngos[0];
    if (!d || d.status !== 'AVAILABLE') return null;
    d.status = 'CLAIMED';
    d.claimedByNgoId = ngo.id;
    this.addActivity(`${ngo.name} claimed ${d.id} (${d.servings} servings).`, 'claimed');
    this.notify();
    return d;
  }

  assignVolunteer(donationId, volunteerId) {
    const d = this.state.donations.find((item) => item.id === donationId);
    const vol =
      this.state.volunteers.find((v) => v.id === volunteerId) || this.state.volunteers[0];
    if (!d || (d.status !== 'CLAIMED' && d.status !== 'ASSIGNED')) return null;
    d.status = 'ASSIGNED';
    d.assignedVolunteerId = vol.id;
    this.addActivity(`Assigned ${vol.name} to pick up ${d.id} from ${d.location}.`, 'assigned');
    this.notify();
    return d;
  }

  confirmPickup(donationId) {
    const d = this.state.donations.find((item) => item.id === donationId);
    if (!d || d.status !== 'ASSIGNED') return null;
    d.status = 'PICKED_UP';
    const vol = this.state.volunteers.find((v) => v.id === d.assignedVolunteerId);
    this.addActivity(
      `${vol ? vol.name : 'Volunteer'} confirmed pickup of ${d.id}.`,
      'picked_up'
    );
    this.notify();
    return d;
  }

  confirmDelivery(donationId) {
    const d = this.state.donations.find((item) => item.id === donationId);
    if (!d || d.status !== 'PICKED_UP') return null;
    d.status = 'DELIVERED';
    const vol = this.state.volunteers.find((v) => v.id === d.assignedVolunteerId);
    if (vol) vol.completedDeliveries += 1;
    const ngo = this.state.ngos.find((n) => n.id === d.claimedByNgoId);
    this.addActivity(
      `${d.id} delivered to ${ngo ? ngo.name : 'NGO Partner'} (${d.servings} servings).`,
      'delivered'
    );
    this.notify();
    return d;
  }

  toggleEntityVerified(kind, id) {
    const list =
      kind === 'donor'
        ? this.state.donors
        : kind === 'ngo'
          ? this.state.ngos
          : this.state.volunteers;
    const item = list.find((x) => x.id === id);
    if (!item) return null;
    item.active = !item.active;
    this.addActivity(
      `Admin toggled ${item.name} status to ${item.active ? 'Active' : 'Paused'} (Demo).`,
      'info'
    );
    this.notify();
    return item;
  }

  /**
   * Smart Match Calculation (Simulated)
   * Returns overall percentage and 4 explainable sub-scores.
   */
  calculateSmartMatch(donation, ngoId) {
    const ngo = this.state.ngos.find((n) => n.id === ngoId) || this.state.ngos[0];

    // 1. Category Compatibility (0 - 35 pts)
    const catIndex = ngo.preferredCategories.indexOf(donation.category);
    const categoryScore = catIndex === 0 ? 35 : catIndex > 0 ? 30 : 18;

    // 2. Serving Quantity Fit (0 - 25 pts)
    let quantityScore = 15;
    if (donation.servings >= ngo.minServings && donation.servings <= ngo.maxServingsPerPickup) {
      quantityScore = 25;
    } else if (donation.servings > ngo.maxServingsPerPickup) {
      quantityScore = 19;
    } else {
      quantityScore = 16;
    }

    // 3. Expiry Urgency (0 - 22 pts)
    const hoursLeft = Math.max(0, (donation.expiresAt - Date.now()) / 3600000);
    let urgencyScore = 14;
    if (hoursLeft <= 4) urgencyScore = 22;
    else if (hoursLeft <= 10) urgencyScore = 19;
    else urgencyScore = 15;

    // 4. NGO Preference & Bengaluru Zone Proximity (0 - 18 pts)
    const donorZone = donation.location.toLowerCase();
    const ngoZone = ngo.area.toLowerCase();
    let preferenceScore = 13;
    if (
      (donorZone.includes('indiranagar') && ngoZone.includes('hsr')) ||
      (donorZone.includes('koramangala') && ngoZone.includes('hsr')) ||
      (donorZone.includes('mg road') && ngoZone.includes('sadashivanagar')) ||
      (donorZone.includes('jayanagar') && ngoZone.includes('electronic')) ||
      (donorZone.includes('whitefield') && ngoZone.includes('hsr'))
    ) {
      preferenceScore = 17;
    } else if (catIndex !== -1) {
      preferenceScore = 16;
    }

    const total = Math.min(98, categoryScore + quantityScore + urgencyScore + preferenceScore);
    const tier =
      total >= 85 ? 'Highly Recommended' : total >= 70 ? 'Good Match' : 'Standard Match';

    return {
      total,
      tier,
      ngoName: ngo.name,
      breakdown: [
        {
          label: 'Food Category Compatibility',
          score: Math.round((categoryScore / 35) * 100),
          detail:
            catIndex !== -1
              ? `${donation.category} is a priority category for ${ngo.name}.`
              : `${donation.category} is accepted as a secondary category.`
        },
        {
          label: 'Serving Quantity Fit',
          score: Math.round((quantityScore / 25) * 100),
          detail: `${donation.servings} servings vs NGO capacity (${ngo.minServings}–${ngo.maxServingsPerPickup}).`
        },
        {
          label: 'Expiry Urgency',
          score: Math.round((urgencyScore / 22) * 100),
          detail: `~${hoursLeft.toFixed(1)} hrs remaining before best-before window.`
        },
        {
          label: 'NGO Preferences & Proximity',
          score: Math.round((preferenceScore / 18) * 100),
          detail: `Bengaluru corridor match (${donation.location} → ${ngo.area}).`
        }
      ]
    };
  }

  exportDonationsCSV() {
    const headers = [
      'ID',
      'Title',
      'Category',
      'Quantity',
      'Servings',
      'Donor (Demo)',
      'Location',
      'Status',
      'Claimed By NGO',
      'Assigned Volunteer',
      'Data Notice'
    ];
    const rows = this.state.donations.map((d) => {
      const ngo = this.state.ngos.find((n) => n.id === d.claimedByNgoId);
      const vol = this.state.volunteers.find((v) => v.id === d.assignedVolunteerId);
      return [
        d.id,
        d.title,
        d.category,
        d.quantity,
        d.servings,
        d.donorName,
        d.location,
        d.status,
        ngo ? ngo.name : '-',
        vol ? vol.name : '-',
        'Simulated Demo Data'
      ]
        .map((cell) => `"${String(cell).replace(/"/g, '""')}"`)
        .join(',');
    });
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `shareplate-demo-donations-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }
}

export const store = new DemoStore();
