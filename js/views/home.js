/**
 * SharePlate — Homepage / Landing Page View
 */

import { DEMO_FAQS, DEMO_TESTIMONIALS, FALLBACK_FOOD_IMG } from '../data.js';
import { store } from '../store.js';
import {
  animateCounters,
  escapeHtml,
  formatCountdown,
  icon,
  openDonationDetailModal,
  openSmartMatchModal,
  statusBadge,
  BRAND_LOGO_SVG
} from '../components.js';

export function renderHomeView(root, navigate) {
  const state = store.getState();
  const totalServings = state.donations.reduce((acc, d) => acc + d.servings, 0);
  const deliveredCount = state.donations.filter((d) => d.status === 'DELIVERED').length;
  const featured = state.donations.slice(0, 6);

  root.innerHTML = `
    <!-- Hero Section -->
    <section class="hero-section">
      <div class="container hero-grid">
        <div>
          <div class="hero-eyebrow">
            ${icon('sparkles', 15)}
            <span>Interactive Bengaluru Demo • Simulated Food Rescue Network</span>
          </div>
          <h1 class="hero-title">
            Turn Surplus Food Into <span class="highlight">Shared Hope.</span>
          </h1>
          <p class="hero-subtitle">
            SharePlate connects restaurants, bakeries, and corporate cafeterias with verified NGOs and volunteer riders to rescue quality surplus food before it goes to waste.
          </p>
          <div class="hero-actions">
            <button class="btn btn-primary btn-lg" id="hero-donate-btn" type="button">
              ${icon('heart', 18)}
              <span>Donate Food</span>
            </button>
            <button class="btn btn-secondary btn-lg" id="hero-find-btn" type="button">
              ${icon('search', 18)}
              <span>Find Food</span>
            </button>
            <button class="btn btn-ghost" id="hero-demo-login-btn" type="button">
              <span>Explore All 4 Dashboards</span>
              ${icon('arrowRight', 16)}
            </button>
          </div>
          <div class="hero-trust-row">
            <span class="hero-trust-item">${icon('shield', 15)} Frontend Demo Only</span>
            <span class="hero-trust-item">${icon('mapPin', 15)} Sample Data: Bengaluru Hubs</span>
            <span class="hero-trust-item">${icon('sparkles', 15)} Smart Match Simulation</span>
          </div>
        </div>

        <div class="hero-visual">
          <div class="hero-showcase-card">
            <div class="hero-photo-wrap">
              <img
                src="https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=900&q=80"
                alt="Freshly packed Indian surplus meals prepared for community redistribution"
                onerror="this.src='${FALLBACK_FOOD_IMG}'"
              />
              <div class="hero-photo-overlay">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px">
                  <span class="badge" style="background:rgba(35,134,91,0.9);color:#fff">LIVE DEMO PREVIEW</span>
                  <span class="badge" style="background:rgba(242,166,90,0.95);color:#123D32">92% SMART MATCH</span>
                </div>
                <strong style="font-size:1.15rem">Indiranagar &rarr; HSR Layout Rescue Corridor</strong>
                <span style="font-size:0.84rem;opacity:0.88">85 Vegetarian Meal Servings &bull; Sample Simulation</span>
              </div>
            </div>
            <div class="hero-showcase-body">
              <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.82rem;color:var(--text-muted)">
                <span>Simulated End-to-End Workflow</span>
                <span class="mono" style="color:var(--primary);font-weight:600">localStorage Sync</span>
              </div>
              <div class="hero-mini-workflow">
                <div class="mini-step done">AVAILABLE</div>
                <div class="mini-step done">CLAIMED</div>
                <div class="mini-step active">ASSIGNED</div>
                <div class="mini-step">PICKED UP</div>
                <div class="mini-step">DELIVERED</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Animated Simulated Impact Statistics -->
    <section class="stats-section">
      <div class="container">
        <div class="stats-banner">
          <div class="stats-header-note">
            <span><strong>Simulated Impact Metrics</strong> (Live demo state + sample baseline)</span>
            <span class="badge" style="background:rgba(255,255,255,0.12);color:#BFE8D0">DEMONSTRATION DATA ONLY</span>
          </div>
          <div class="stats-grid">
            <div class="stat-box">
              <div class="stat-value mono" data-count-to="${totalServings}" data-count-suffix="+">0</div>
              <div class="stat-label">Simulated Servings in Active Demo</div>
            </div>
            <div class="stat-box">
              <div class="stat-value mono" data-count-to="${state.donations.length}">0</div>
              <div class="stat-label">Sample Food Listings Tracked</div>
            </div>
            <div class="stat-box">
              <div class="stat-value mono" data-count-to="${state.ngos.length + state.donors.length + state.volunteers.length}">0</div>
              <div class="stat-label">Demo Partners &amp; Volunteers</div>
            </div>
            <div class="stat-box">
              <div class="stat-value mono" data-count-to="${deliveredCount}">0</div>
              <div class="stat-label">Simulated Deliveries Completed</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- How It Works -->
    <section class="section" id="how-it-works">
      <div class="container">
        <div class="section-head">
          <span class="section-kicker">How SharePlate Works</span>
          <h2 class="section-title">From Surplus Kitchen to Community Table</h2>
          <p class="section-desc">
            Experience the five-stage redistribution workflow interactively across Donor, NGO, Volunteer, and Admin dashboards.
          </p>
        </div>

        <div class="steps-grid">
          <article class="card card-hover step-card">
            <div class="step-num">01</div>
            <h3>Donors List Surplus Food</h3>
            <p>
              Restaurants, bakeries, and corporate kitchens post surplus food with servings, dietary tags, pickup windows, and sample photos in under a minute.
            </p>
          </article>
          <article class="card card-hover step-card">
            <div class="step-num">02</div>
            <h3>Smart Match Connects NGOs</h3>
            <p>
              Our simulated Smart Match engine scores listings by category fit, serving volume, expiry urgency, and Bengaluru zone proximity so NGOs claim the best match.
            </p>
          </article>
          <article class="card card-hover step-card">
            <div class="step-num">03</div>
            <h3>Volunteers Deliver &amp; Confirm</h3>
            <p>
              Assigned volunteer riders confirm pickup and delivery in real time, advancing each listing from <strong>AVAILABLE</strong> to <strong>DELIVERED</strong>.
            </p>
          </article>
        </div>
      </div>
    </section>

    <!-- Featured Food Donations -->
    <section class="section section-alt" id="featured-donations">
      <div class="container">
        <div class="section-head">
          <span class="section-kicker">Live Demo Feed • Bengaluru</span>
          <h2 class="section-title">Featured Sample Food Donations</h2>
          <p class="section-desc">
            Inspect any sample listing below, preview its Smart Match breakdown, or switch to the NGO Dashboard to claim it.
          </p>
        </div>

        <div class="donations-grid">
          ${featured
            .map((d) => {
              const cd = formatCountdown(d.expiresAt);
              const match = store.calculateSmartMatch(d, state.ngos[0].id);
              return `
                <article class="card card-hover donation-card">
                  <div class="donation-img-box">
                    <img src="${escapeHtml(d.imageUrl)}" alt="${escapeHtml(d.title)}"
                      onerror="this.src='${FALLBACK_FOOD_IMG}'" />
                    <div class="donation-img-top">
                      ${statusBadge(d.status)}
                      <button class="match-pill ${match.total >= 85 ? 'high' : 'medium'}" data-smart-match="${d.id}" type="button" title="View Smart Match calculation">
                        ${icon('sparkles', 13)}
                        <span>${match.total}% Match</span>
                      </button>
                    </div>
                    <div class="donation-img-bottom">
                      <span class="countdown-pill ${cd.urgent ? 'urgent' : ''}">
                        ${icon('clock', 13)}
                        <span class="mono" data-expires="${d.expiresAt}">${escapeHtml(cd.text)}</span>
                      </span>
                      <span class="badge badge-demo">Sample</span>
                    </div>
                  </div>
                  <div class="donation-body">
                    <div class="donation-meta-row">
                      <span>${escapeHtml(d.category)}</span>
                      <span>${escapeHtml(d.location)}</span>
                    </div>
                    <h3 class="donation-title">${escapeHtml(d.title)}</h3>
                    <div class="donation-specs">
                      <div class="spec-item">
                        <span class="spec-label">Quantity</span>
                        <span class="spec-val">${escapeHtml(d.quantity)}</span>
                      </div>
                      <div class="spec-item">
                        <span class="spec-label">Servings</span>
                        <span class="spec-val">${d.servings} meals</span>
                      </div>
                    </div>
                    <div class="donation-actions">
                      <button class="btn btn-secondary btn-sm" data-view-detail="${d.id}" type="button">View Details</button>
                      <button class="btn btn-primary btn-sm" data-goto-ngo="true" type="button">Open NGO Demo</button>
                    </div>
                  </div>
                </article>
              `;
            })
            .join('')}
        </div>
      </div>
    </section>

    <!-- Donor & NGO Benefits -->
    <section class="section">
      <div class="container">
        <div class="section-head">
          <span class="section-kicker">Platform Value</span>
          <h2 class="section-title">Designed for Donors &amp; Charities Alike</h2>
        </div>

        <div class="benefits-grid">
          <div class="card benefit-panel">
            <span class="badge badge-available" style="margin-bottom:12px">For Food Donors</span>
            <h3>Zero-Friction Surplus Listing</h3>
            <p style="color:var(--text-secondary);margin-top:6px">
              Built for busy restaurant managers, hotel chefs, and corporate cafeteria teams.
            </p>
            <ul class="benefit-list">
              <li><span class="check-circle">${icon('check', 13)}</span><span>Create, edit, and manage surplus listings with sample food photos.</span></li>
              <li><span class="check-circle">${icon('check', 13)}</span><span>Real-time status tracking from Available through Delivered.</span></li>
              <li><span class="check-circle">${icon('check', 13)}</span><span>Instant visibility into total servings donated in demo analytics.</span></li>
            </ul>
          </div>

          <div class="card benefit-panel">
            <span class="badge badge-claimed" style="margin-bottom:12px">For NGOs &amp; Charities</span>
            <h3>Intelligent Matching &amp; Dispatch</h3>
            <p style="color:var(--text-secondary);margin-top:6px">
              Helps community kitchens and shelters secure safe, suitable food quickly.
            </p>
            <ul class="benefit-list">
              <li><span class="check-circle">${icon('check', 13)}</span><span>Smart Match percentages explain why each donation fits your NGO.</span></li>
              <li><span class="check-circle">${icon('check', 13)}</span><span>Search, filter by food category, and sort by expiry urgency.</span></li>
              <li><span class="check-circle">${icon('check', 13)}</span><span>One-click claim simulation with live volunteer delivery tracking.</span></li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Community Impact Section -->
    <section class="section section-alt">
      <div class="container">
        <div class="section-head">
          <span class="section-kicker">Bengaluru Demo Network</span>
          <h2 class="section-title">Simulated Neighborhood Rescue Hubs</h2>
          <p class="section-desc">
            Sample donor and NGO corridors across Bengaluru demonstrating hyperlocal coordination.
          </p>
        </div>
        <div class="hubs-grid">
          <div class="card hub-card">
            <div class="hub-zone">East Bengaluru</div>
            <h4>Indiranagar &amp; Whitefield</h4>
            <p style="font-size:0.86rem;color:var(--text-secondary);margin-top:6px">Tech park cafeterias &amp; kitchens paired with community shelters.</p>
          </div>
          <div class="card hub-card">
            <div class="hub-zone">South Bengaluru</div>
            <h4>Koramangala &amp; HSR Layout</h4>
            <p style="font-size:0.86rem;color:var(--text-secondary);margin-top:6px">Artisan bakeries &amp; fresh produce hubs with EV rider dispatch.</p>
          </div>
          <div class="card hub-card">
            <div class="hub-zone">Central &amp; North</div>
            <h4>MG Road &amp; Malleshwaram</h4>
            <p style="font-size:0.86rem;color:var(--text-secondary);margin-top:6px">Hospitality surplus redirected to youth &amp; senior care centers.</p>
          </div>
          <div class="card hub-card">
            <div class="hub-zone">Outer South</div>
            <h4>Jayanagar &amp; Electronic City</h4>
            <p style="font-size:0.86rem;color:var(--text-secondary);margin-top:6px">Cold-chain dairy &amp; dry ration redistribution corridors.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonials -->
    <section class="section">
      <div class="container">
        <div class="section-head">
          <span class="section-kicker">Sample Stories</span>
          <h2 class="section-title">Voices From the Demo Community</h2>
        </div>
        <div class="testimonials-grid">
          ${DEMO_TESTIMONIALS.map(
            (t) => `
            <article class="card testimonial-card">
              <p class="quote-text">“${escapeHtml(t.quote)}”</p>
              <div class="quote-author">
                <div class="avatar-circle">${escapeHtml(t.initials)}</div>
                <div>
                  <strong style="display:block;font-size:0.94rem">${escapeHtml(t.author)}</strong>
                  <span style="font-size:0.8rem;color:var(--text-muted)">${escapeHtml(t.role)}</span>
                </div>
              </div>
            </article>
          `
          ).join('')}
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section class="section section-alt" id="faq-section">
      <div class="container">
        <div class="section-head">
          <span class="section-kicker">Frequently Asked Questions</span>
          <h2 class="section-title">About This SharePlate Demo</h2>
        </div>
        <div class="faq-list">
          ${DEMO_FAQS.map(
            (item, idx) => `
            <div class="faq-item">
              <button class="faq-trigger" type="button" data-faq-toggle="${idx}" aria-expanded="${idx === 0 ? 'true' : 'false'}">
                <span>${escapeHtml(item.q)}</span>
                ${icon('chevronDown', 18)}
              </button>
              <div class="faq-answer" id="faq-ans-${idx}" ${idx === 0 ? '' : 'hidden'}>
                ${escapeHtml(item.a)}
              </div>
            </div>
          `
          ).join('')}
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div>
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px">
              <span class="brand-mark">${BRAND_LOGO_SVG}</span>
              <div>
                <strong style="font-size:1.15rem;color:#fff;display:block">SharePlate</strong>
                <span style="font-size:0.75rem;color:var(--mint)">Good Food. Shared Future.</span>
              </div>
            </div>
            <p style="font-size:0.86rem;color:rgba(255,255,255,0.7);max-width:320px">
              A small action. A shared meal. A better tomorrow. Interactive frontend demonstration showcasing surplus food redistribution.
            </p>
          </div>
          <div>
            <h4 class="footer-title">Demo Dashboards</h4>
            <ul class="footer-links">
              <li><a href="#donor" data-nav-role="donor">Food Donor Portal</a></li>
              <li><a href="#ngo" data-nav-role="ngo">NGO / Charity Portal</a></li>
              <li><a href="#volunteer" data-nav-role="volunteer">Volunteer Dispatch</a></li>
              <li><a href="#admin" data-nav-role="admin">Admin Analytics</a></li>
            </ul>
          </div>
          <div>
            <h4 class="footer-title">Platform Highlights</h4>
            <ul class="footer-links">
              <li><a href="#home-how-it-works" data-scroll-footer="how-it-works">5-Stage Workflow</a></li>
              <li><a href="#home-featured" data-scroll-footer="featured-donations">Smart Match Demo</a></li>
              <li><a href="#home-faq" data-scroll-footer="faq-section">Demo FAQ</a></li>
              <li><a href="#login" data-nav-login="true">Role Switcher</a></li>
            </ul>
          </div>
          <div>
            <h4 class="footer-title">Demo Notice</h4>
            <p style="font-size:0.82rem;color:rgba(255,255,255,0.68)">
              No real backend, database, authentication, or payments. All Bengaluru data is simulated in browser localStorage.
            </p>
          </div>
        </div>
        <div class="footer-bottom">
          <span>&copy; ${new Date().getFullYear()} SharePlate Interactive Demo. Presentation &amp; Academic Showcase.</span>
          <span>Static Frontend • Deployable on Vercel</span>
        </div>
      </div>
    </footer>
  `;

  animateCounters(root);

  root.querySelector('#hero-donate-btn')?.addEventListener('click', () => {
    store.loginAs('donor');
    navigate('donor');
  });
  root.querySelector('#hero-find-btn')?.addEventListener('click', () => {
    store.loginAs('ngo');
    navigate('ngo');
  });
  root.querySelector('#hero-demo-login-btn')?.addEventListener('click', () => navigate('login'));

  root.querySelectorAll('[data-view-detail]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const d = store.getState().donations.find((x) => x.id === btn.dataset.viewDetail);
      if (d) openDonationDetailModal(d);
    });
  });

  root.querySelectorAll('[data-smart-match]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const d = store.getState().donations.find((x) => x.id === btn.dataset.smartMatch);
      if (d) openSmartMatchModal(d, store.getState().ngos[0].id);
    });
  });

  root.querySelectorAll('[data-goto-ngo]').forEach((btn) => {
    btn.addEventListener('click', () => {
      store.loginAs('ngo');
      navigate('ngo');
    });
  });

  root.querySelectorAll('[data-faq-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = btn.dataset.faqToggle;
      const ans = root.querySelector(`#faq-ans-${idx}`);
      const isOpen = !ans.hidden;
      ans.hidden = isOpen;
      btn.setAttribute('aria-expanded', String(!isOpen));
    });
  });

  root.querySelectorAll('[data-nav-role]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      store.loginAs(a.dataset.navRole);
      navigate(a.dataset.navRole);
    });
  });

  root.querySelectorAll('[data-nav-login]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      navigate('login');
    });
  });

  root.querySelectorAll('[data-scroll-footer]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      document.getElementById(a.dataset.scrollFooter)?.scrollIntoView({ behavior: 'smooth' });
    });
  });
}
