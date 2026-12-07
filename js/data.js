/**
 * SharePlate — Sample Demonstration Data (Bengaluru)
 * STRICTLY DEMO DATA: All entities, metrics, and records are simulated for
 * frontend presentation purposes only.
 */

export const FOOD_CATEGORIES = [
  'Cooked Meals',
  'Bakery & Bread',
  'Fresh Produce',
  'Packaged & Dry',
  'Dairy & Beverages'
];

export const WORKFLOW_STAGES = [
  'AVAILABLE',
  'CLAIMED',
  'ASSIGNED',
  'PICKED_UP',
  'DELIVERED'
];

export const FALLBACK_FOOD_IMG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">
      <rect width="600" height="400" fill="#123D32"/>
      <circle cx="300" cy="180" r="80" fill="#23865B" opacity="0.5"/>
      <text x="300" y="190" font-family="sans-serif" font-size="22" font-weight="bold" fill="#BFE8D0" text-anchor="middle">SharePlate Sample Food</text>
      <text x="300" y="222" font-family="sans-serif" font-size="14" fill="#F8F7F0" text-anchor="middle">Demonstration Image</text>
    </svg>`
  );

export const SAMPLE_FOOD_IMAGES = [
  {
    label: 'South Indian Thali',
    url: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80'
  },
  {
    label: 'Artisan Bakery Loaves',
    url: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80'
  },
  {
    label: 'Fresh Farm Vegetables',
    url: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80'
  },
  {
    label: 'Corporate Buffet Meals',
    url: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80'
  }
];

export const DEMO_DONORS = [
  {
    id: 'donor-1',
    name: 'Namma Spice Kitchen (Demo)',
    type: 'Restaurant',
    area: 'Indiranagar, Bengaluru',
    address: '100 Feet Road, Indiranagar, Bengaluru 560038',
    contact: 'Ananya Rao (Sample)',
    verified: true,
    active: true
  },
  {
    id: 'donor-2',
    name: 'Koramangala Artisan Bakehouse (Demo)',
    type: 'Bakery',
    area: 'Koramangala, Bengaluru',
    address: '80 Feet Road, 4th Block, Koramangala, Bengaluru 560034',
    contact: 'Rohan Shetty (Sample)',
    verified: true,
    active: true
  },
  {
    id: 'donor-3',
    name: 'Whitefield Tech Campus Cafeteria (Demo)',
    type: 'Corporate Cafeteria',
    area: 'Whitefield, Bengaluru',
    address: 'ITPL Main Road, Whitefield, Bengaluru 560066',
    contact: 'Meera Nair (Sample)',
    verified: true,
    active: true
  },
  {
    id: 'donor-4',
    name: 'MG Road Heritage Hotel (Demo)',
    type: 'Hospitality',
    area: 'MG Road, Bengaluru',
    address: 'Mahatma Gandhi Road, Bengaluru 560001',
    contact: 'Vikram Menon (Sample)',
    verified: true,
    active: true
  },
  {
    id: 'donor-5',
    name: 'Jayanagar Fresh Mart (Demo)',
    type: 'Grocery & Produce',
    area: 'Jayanagar, Bengaluru',
    address: '11th Main, 4th Block, Jayanagar, Bengaluru 560011',
    contact: 'Suresh Gowda (Sample)',
    verified: true,
    active: true
  }
];

export const DEMO_NGOS = [
  {
    id: 'ngo-1',
    name: 'Bengaluru Annapoorna Trust (Demo)',
    area: 'HSR Layout, Bengaluru',
    address: '27th Main, Sector 1, HSR Layout, Bengaluru 560102',
    preferredCategories: ['Cooked Meals', 'Packaged & Dry'],
    maxServingsPerPickup: 150,
    minServings: 20,
    beneficiaries: 'Community Kitchens & Night Shelters',
    verified: true,
    active: true
  },
  {
    id: 'ngo-2',
    name: 'Vidya Bal Bhavan Foundation (Demo)',
    area: 'Malleshwaram, Bengaluru',
    address: '8th Cross, Malleshwaram, Bengaluru 560003',
    preferredCategories: ['Bakery & Bread', 'Dairy & Beverages', 'Fresh Produce'],
    maxServingsPerPickup: 100,
    minServings: 15,
    beneficiaries: 'After-School Youth Programs',
    verified: true,
    active: true
  },
  {
    id: 'ngo-3',
    name: 'Hope Meals Collective (Demo)',
    area: 'Sadashivanagar, Bengaluru',
    address: 'Sankey Tank Road, Sadashivanagar, Bengaluru 560080',
    preferredCategories: ['Cooked Meals', 'Fresh Produce'],
    maxServingsPerPickup: 200,
    minServings: 30,
    beneficiaries: 'Senior Care & Hospital Families',
    verified: true,
    active: true
  },
  {
    id: 'ngo-4',
    name: 'Namma Seva Shelter Network (Demo)',
    area: 'Electronic City, Bengaluru',
    address: 'Phase 1, Electronic City, Bengaluru 560100',
    preferredCategories: ['Packaged & Dry', 'Cooked Meals'],
    maxServingsPerPickup: 180,
    minServings: 25,
    beneficiaries: 'Migrant Worker Support Centers',
    verified: true,
    active: true
  },
  {
    id: 'ngo-5',
    name: 'GreenBasket Community Care (Demo)',
    area: 'Hebbal, Bengaluru',
    address: 'Bellary Road, Hebbal, Bengaluru 560024',
    preferredCategories: ['Fresh Produce', 'Bakery & Bread', 'Dairy & Beverages'],
    maxServingsPerPickup: 90,
    minServings: 10,
    beneficiaries: 'Urban Family Pantry',
    verified: true,
    active: true
  }
];

export const DEMO_VOLUNTEERS = [
  {
    id: 'vol-1',
    name: 'Karthik Hegde (Demo)',
    zone: 'Indiranagar & Koramangala',
    vehicle: 'Electric Cargo Scooter',
    completedDeliveries: 24,
    rating: 4.9,
    active: true
  },
  {
    id: 'vol-2',
    name: 'Priya Deshmukh (Demo)',
    zone: 'MG Road & Malleshwaram',
    vehicle: 'Compact Hatchback',
    completedDeliveries: 19,
    rating: 4.8,
    active: true
  },
  {
    id: 'vol-3',
    name: 'Arjun Subramanian (Demo)',
    zone: 'Whitefield & HSR Layout',
    vehicle: 'Insulated Delivery Van',
    completedDeliveries: 31,
    rating: 5.0,
    active: true
  },
  {
    id: 'vol-4',
    name: 'Sneha Kulkarni (Demo)',
    zone: 'Jayanagar & Electronic City',
    vehicle: 'EV Two-Wheeler',
    completedDeliveries: 15,
    rating: 4.9,
    active: true
  },
  {
    id: 'vol-5',
    name: 'Mohammed Irfan (Demo)',
    zone: 'Hebbal & Sadashivanagar',
    vehicle: 'Multi-Purpose Van',
    completedDeliveries: 22,
    rating: 4.8,
    active: true
  }
];

export function createInitialDonations(now = Date.now()) {
  const hr = 3600 * 1000;
  return [
    {
      id: 'SP-1001',
      title: 'Steamed Rice, Sambar & Veg Poriyal Trays',
      category: 'Cooked Meals',
      quantity: '24 kg',
      servings: 85,
      dietary: 'Vegetarian • Freshly Packed',
      donorId: 'donor-1',
      donorName: 'Namma Spice Kitchen (Demo)',
      location: 'Indiranagar, Bengaluru',
      pickupWindow: 'Today, 6:30 PM – 8:00 PM',
      expiresAt: now + 3.5 * hr,
      status: 'AVAILABLE',
      claimedByNgoId: null,
      assignedVolunteerId: null,
      imageUrl: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80',
      notes: 'Hygienically sealed in food-grade stainless/foil containers. Sample demo record.',
      createdAt: now - 1.2 * hr
    },
    {
      id: 'SP-1002',
      title: 'Whole-Grain Sourdough & Multigrain Loaves',
      category: 'Bakery & Bread',
      quantity: '18 kg',
      servings: 60,
      dietary: 'Vegetarian • No Preservatives',
      donorId: 'donor-2',
      donorName: 'Koramangala Artisan Bakehouse (Demo)',
      location: 'Koramangala 4th Block, Bengaluru',
      pickupWindow: 'Today, 7:00 PM – 9:30 PM',
      expiresAt: now + 8 * hr,
      status: 'AVAILABLE',
      claimedByNgoId: null,
      assignedVolunteerId: null,
      imageUrl: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80',
      notes: 'Same-day unsold artisan loaves, individually wrapped. Sample demo record.',
      createdAt: now - 2 * hr
    },
    {
      id: 'SP-1003',
      title: 'Corporate Lunch Surplus: Roti, Dal & Paneer',
      category: 'Cooked Meals',
      quantity: '36 kg',
      servings: 120,
      dietary: 'Vegetarian • Hot Insulated Packs',
      donorId: 'donor-3',
      donorName: 'Whitefield Tech Campus Cafeteria (Demo)',
      location: 'Whitefield, Bengaluru',
      pickupWindow: 'Today, 4:00 PM – 6:00 PM',
      expiresAt: now + 2.2 * hr,
      status: 'CLAIMED',
      claimedByNgoId: 'ngo-1',
      assignedVolunteerId: null,
      imageUrl: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80',
      notes: 'Unserved buffet trays kept at 65°C. Ready for volunteer dispatch.',
      createdAt: now - 2.5 * hr
    },
    {
      id: 'SP-1004',
      title: 'Farm-Fresh Tomatoes, Carrots & Leafy Greens',
      category: 'Fresh Produce',
      quantity: '42 kg',
      servings: 95,
      dietary: 'Vegan • Raw Produce',
      donorId: 'donor-5',
      donorName: 'Jayanagar Fresh Mart (Demo)',
      location: 'Jayanagar 4th Block, Bengaluru',
      pickupWindow: 'Today, 5:30 PM – 8:30 PM',
      expiresAt: now + 18 * hr,
      status: 'AVAILABLE',
      claimedByNgoId: null,
      assignedVolunteerId: null,
      imageUrl: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80',
      notes: 'Surplus grade-A produce crates from morning harvest.',
      createdAt: now - 3 * hr
    },
    {
      id: 'SP-1005',
      title: 'Banquet Fruit Bowls & Sandwich Platters',
      category: 'Cooked Meals',
      quantity: '20 kg',
      servings: 65,
      dietary: 'Vegetarian • Chilled',
      donorId: 'donor-4',
      donorName: 'MG Road Heritage Hotel (Demo)',
      location: 'MG Road, Bengaluru',
      pickupWindow: 'Today, 5:00 PM – 7:00 PM',
      expiresAt: now + 4.5 * hr,
      status: 'ASSIGNED',
      claimedByNgoId: 'ngo-3',
      assignedVolunteerId: 'vol-2',
      imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80',
      notes: 'Conference surplus platters, chilled and boxed.',
      createdAt: now - 4 * hr
    },
    {
      id: 'SP-1006',
      title: 'Sealed Tetra-Pack Milk & Yogurt Cups',
      category: 'Dairy & Beverages',
      quantity: '25 L',
      servings: 80,
      dietary: 'Vegetarian • Refrigerated',
      donorId: 'donor-5',
      donorName: 'Jayanagar Fresh Mart (Demo)',
      location: 'Jayanagar, Bengaluru',
      pickupWindow: 'Today, 6:00 PM – 9:00 PM',
      expiresAt: now + 26 * hr,
      status: 'PICKED_UP',
      claimedByNgoId: 'ngo-2',
      assignedVolunteerId: 'vol-4',
      imageUrl: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=800&q=80',
      notes: 'Short-dated dairy cartons, cold-chain maintained.',
      createdAt: now - 5 * hr
    },
    {
      id: 'SP-1007',
      title: 'Dry Lentils, Rice & Sealed Spice Kits',
      category: 'Packaged & Dry',
      quantity: '50 kg',
      servings: 160,
      dietary: 'Vegan • Shelf-Stable',
      donorId: 'donor-3',
      donorName: 'Whitefield Tech Campus Cafeteria (Demo)',
      location: 'Whitefield, Bengaluru',
      pickupWindow: 'Tomorrow, 10:00 AM – 1:00 PM',
      expiresAt: now + 72 * hr,
      status: 'AVAILABLE',
      claimedByNgoId: null,
      assignedVolunteerId: null,
      imageUrl: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80',
      notes: 'Unopened pantry staples from quarterly inventory rotation.',
      createdAt: now - 6 * hr
    },
    {
      id: 'SP-1008',
      title: 'Croissants, Muffins & Tea Cakes',
      category: 'Bakery & Bread',
      quantity: '12 kg',
      servings: 45,
      dietary: 'Contains Dairy & Eggless Options',
      donorId: 'donor-2',
      donorName: 'Koramangala Artisan Bakehouse (Demo)',
      location: 'Koramangala, Bengaluru',
      pickupWindow: 'Delivered Today',
      expiresAt: now + 6 * hr,
      status: 'DELIVERED',
      claimedByNgoId: 'ngo-2',
      assignedVolunteerId: 'vol-1',
      imageUrl: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80',
      notes: 'Successfully delivered to Vidya Bal Bhavan Foundation (Demo).',
      createdAt: now - 8 * hr
    },
    {
      id: 'SP-1009',
      title: 'Millet Pulao & Curd Rice Meal Boxes',
      category: 'Cooked Meals',
      quantity: '22 kg',
      servings: 75,
      dietary: 'Vegetarian • Individual Boxes',
      donorId: 'donor-1',
      donorName: 'Namma Spice Kitchen (Demo)',
      location: 'Indiranagar, Bengaluru',
      pickupWindow: 'Today, 7:30 PM – 9:00 PM',
      expiresAt: now + 5 * hr,
      status: 'AVAILABLE',
      claimedByNgoId: null,
      assignedVolunteerId: null,
      imageUrl: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=80',
      notes: 'Pre-portioned eco-friendly meal boxes ready for evening distribution.',
      createdAt: now - 1.5 * hr
    },
    {
      id: 'SP-1010',
      title: 'Fresh Bananas, Apples & Citrus Crates',
      category: 'Fresh Produce',
      quantity: '30 kg',
      servings: 110,
      dietary: 'Vegan • Whole Fruit',
      donorId: 'donor-4',
      donorName: 'MG Road Heritage Hotel (Demo)',
      location: 'MG Road, Bengaluru',
      pickupWindow: 'Delivered Today',
      expiresAt: now + 14 * hr,
      status: 'DELIVERED',
      claimedByNgoId: 'ngo-3',
      assignedVolunteerId: 'vol-5',
      imageUrl: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=800&q=80',
      notes: 'Delivered to Hope Meals Collective (Demo) senior care wing.',
      createdAt: now - 10 * hr
    }
  ];
}

export function createInitialActivities(now = Date.now()) {
  const min = 60 * 1000;
  return [
    {
      id: 'act-1',
      timestamp: now - 12 * min,
      text: 'Bengaluru Annapoorna Trust (Demo) claimed SP-1003 (120 servings) from Whitefield.',
      type: 'claimed'
    },
    {
      id: 'act-2',
      timestamp: now - 28 * min,
      text: 'Volunteer Sneha Kulkarni (Demo) confirmed pickup for SP-1006 in Jayanagar.',
      type: 'picked_up'
    },
    {
      id: 'act-3',
      timestamp: now - 45 * min,
      text: 'Volunteer Priya Deshmukh (Demo) assigned to SP-1005 (MG Road → Sadashivanagar).',
      type: 'assigned'
    },
    {
      id: 'act-4',
      timestamp: now - 90 * min,
      text: 'Namma Spice Kitchen (Demo) listed SP-1001 (85 servings) in Indiranagar.',
      type: 'available'
    },
    {
      id: 'act-5',
      timestamp: now - 160 * min,
      text: 'SP-1008 (45 servings) marked DELIVERED by Karthik Hegde (Demo).',
      type: 'delivered'
    }
  ];
}

export const DEMO_TESTIMONIALS = [
  {
    quote:
      'In our demonstration scenario, posting surplus evening thalis takes under 60 seconds and immediately notifies nearby community kitchens.',
    author: 'Ananya Rao',
    role: 'Sample Restaurant Partner, Indiranagar',
    initials: 'AR'
  },
  {
    quote:
      'The Smart Match breakdown helps our NGO prioritize urgent, high-fit meals without sifting through dozens of mismatched listings.',
    author: 'Raghavendra K.',
    role: 'Sample NGO Coordinator, HSR Layout',
    initials: 'RK'
  },
  {
    quote:
      'Clear pickup windows and one-tap status updates make volunteer last-mile coordination effortless during peak evening hours.',
    author: 'Karthik Hegde',
    role: 'Sample Volunteer Rider, Koramangala',
    initials: 'KH'
  }
];

export const DEMO_FAQS = [
  {
    q: 'Is this a live production platform or a demonstration website?',
    a: 'SharePlate is strictly an interactive frontend demonstration website. All donors, NGOs, volunteers, locations in Bengaluru, and impact statistics are simulated sample data stored locally in your browser via localStorage.'
  },
  {
    q: 'How do I test the full donation lifecycle?',
    a: 'Use the Demo Login page or the top "Switch Role" dropdown to log in as a Food Donor (create a listing), an NGO (claim a listing using Smart Match), an Administrator (assign a volunteer), and a Volunteer (confirm pickup and delivery).'
  },
  {
    q: 'How does the Smart Match score work in this demo?',
    a: 'The Smart Match engine runs a transparent client-side calculation scoring four factors: food category compatibility with the NGO, serving quantity fit, expiry urgency, and NGO zone/preference alignment.'
  },
  {
    q: 'Can I reset the sample data after testing?',
    a: 'Yes! Click the "Reset Demo" button in the top Demo Mode bar at any time to restore the original 10 Bengaluru sample donations, 5 NGOs, 5 donors, and 5 volunteers.'
  }
];
