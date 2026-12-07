# SharePlate — Good Food. Shared Future. (Interactive Frontend Demo)

> **Demonstration Notice:** This project is strictly a **frontend demonstration website** built for academic and stakeholder presentations. It has **no production backend, no real database, no real authentication, and no payment or real-world food transactions**. All records, Bengaluru locations, and impact metrics are simulated sample data stored locally in browser `localStorage`.

## Features Included

- **Landing Page (`#home`)**: Hero section (*"Turn Surplus Food Into Shared Hope."*), animated simulated impact statistics, How It Works, Featured Bengaluru food donations, Donor & NGO benefits, Community Impact hubs, sample testimonials, interactive FAQ, and footer.
- **Demo Login & Role Switcher (`#login`)**: Quick-access mock authentication for 4 roles (**Food Donor**, **NGO / Charity**, **Volunteer**, **Administrator**) plus a persistent top Demo Mode role switcher.
- **Food Donor Dashboard (`#donor`)**: 5 sample KPIs, Create Donation form with sample food image presets & local file preview, Edit/Delete donation modals, and live status stepper.
- **NGO / Charity Dashboard (`#ngo`)**: Search, category filter pills, sort by Smart Match / Expiry / Servings, live countdowns, **Smart Match Demo** explanation modal (category compatibility, serving quantity, expiry urgency, NGO preferences), Claim simulation, and delivery monitor.
- **Volunteer Dashboard (`#volunteer`)**: Assigned pickups, Donor-to-NGO route cards, one-click Pickup & Delivery confirmation simulations, upcoming claimed queue, and completed history.
- **Administrator Dashboard (`#admin`)**: 8 KPIs, SVG Donation Activity & Category Breakdown charts, Volunteer Assignment simulation, Interactive Workflow Simulator, User Management mockup, and **Sample CSV Export**.
- **Light & Dark Theme + Demo Reset**: Persisted in `localStorage` with a one-click **Reset Demo** button.

## Project Structure

```text
shareplate-demo/
├── index.html          # Application shell & Demo Mode bar
├── vercel.json         # Static deployment configuration for Vercel
├── css/
│   └── styles.css      # Environmental SaaS design system (light & dark themes)
└── js/
    ├── app.js          # Hash router, header controls, live countdown ticker
    ├── data.js         # Sample Bengaluru donors, NGOs, volunteers & 10 donations
    ├── store.js        # localStorage state manager, Smart Match & CSV export
    ├── components.js   # SVG icons, modals, toasts, workflow stepper & SVG charts
    └── views/
        ├── home.js     # Landing page
        ├── login.js    # Mock role login
        ├── donor.js    # Donor dashboard
        ├── ngo.js      # NGO dashboard
        ├── volunteer.js# Volunteer dashboard
        └── admin.js    # Admin analytics dashboard
```

## Running Locally

Because the app uses standard ES Modules (`type="module"`), serve the folder over HTTP (rather than `file://`):

```bash
# Option 1: Python
python -m http.server 4173

# Option 2: Node.js
npx serve .
```

Then open `http://localhost:4173` (or the port printed by `serve`).

## Deploying to Vercel

1. Push `shareplate-demo/` to a Git repository (or run `npx vercel` inside `shareplate-demo/`).
2. Framework Preset: **Other** (Static HTML/CSS/JS, no build command required).
3. Output Directory: `.` (root).
