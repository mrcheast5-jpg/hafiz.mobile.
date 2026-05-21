import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import { MobilePhone, Accessory, Brand, SpecialOffer, CustomerInquiry, HomeBanner, ContactInfo, DashboardAnalytics } from './src/types';

const app = express();
const PORT = 3000;
const DB_FILE = path.join(process.cwd(), 'db.json');

app.use(express.json({ limit: '10mb' }));

// Initial mockup data
const initialMobiles: MobilePhone[] = [
  {
    id: 'm1',
    brand: 'Apple',
    model: 'iPhone 15 Pro Max',
    price: 435000,
    ptaStatus: 'PTA Approved',
    ram: '8GB',
    storage: '256GB',
    displaySize: '6.7 inches',
    refreshRate: '120Hz',
    processor: 'Apple A17 Pro (3nm)',
    gpu: 'Apple GPU (6-core graphics)',
    rearCamera: '48MP (f/1.8) + 12MP (Periscope Telephoto) + 12MP (Ultrawide)',
    frontCamera: '12MP TrueDepth',
    batteryCap: '4441 mAh',
    fastCharging: '25W PD, 50% in 30 min',
    androidVersion: 'iOS 17 (Upgradable to iOS 18)',
    colorVariants: ['Natural Titanium', 'Blue Titanium', 'Black Titanium', 'White Titanium'],
    simSupport: 'Dual SIM (Physical Nano + eSIM)',
    networkSupport: '5G / 4G / 3G / 2G',
    fingerprintSensor: 'N/A (Face ID Only)',
    faceUnlock: true,
    warrantyDetails: '1 Year official Apple Warranty',
    completeDescription: 'Experience the pinnacle of titanium luxury with the iPhone 15 Pro Max. Powered by the groundbreaking A17 Pro chip, this device offers console-level gaming, the advanced periscope zoom camera (5x optical), and a custom Action button in a lightweight structural titanium shell.',
    stockStatus: 'In Stock',
    rating: 4.9,
    ratingCount: 142,
    image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=800&q=80',
    isFeatured: true
  },
  {
    id: 'm2',
    brand: 'Samsung',
    model: 'Galaxy S24 Ultra',
    price: 365000,
    ptaStatus: 'PTA Approved',
    ram: '12GB',
    storage: '512GB',
    displaySize: '6.8 inches',
    refreshRate: '120Hz Dynamic AMOLED 2X',
    processor: 'Snapdragon 8 Gen 3 for Galaxy',
    gpu: 'Adreno 750 (1 GHz)',
    rearCamera: '200MP (f/1.7) + 50MP + 10MP (Telephoto) + 12MP (Ultrawide)',
    frontCamera: '12MP Dual Pixel',
    batteryCap: '5000 mAh',
    fastCharging: '45W Fast Charging, 65% in 30 min',
    androidVersion: 'Android 14, One UI 6.1 (7 Years of OS Updates)',
    colorVariants: ['Titanium Gray', 'Titanium Black', 'Titanium Violet', 'Titanium Yellow'],
    simSupport: 'Dual Nano-SIM + Dual eSIM standby',
    networkSupport: '5G SA/NSA / 4G LTE',
    fingerprintSensor: 'Under-display ultrasonic sensor',
    faceUnlock: true,
    warrantyDetails: '1 Year official Airlink Pakistan warranty',
    completeDescription: 'Unlock AI-powered horizons with the Galaxy S24 Ultra. Housed in solid titanium, it brings unmatched 200MP detail, Circle to Search, Live Call Translation, a flat anti-reflective display, and the signature embedded S Pen for infinite design potential.',
    stockStatus: 'In Stock',
    rating: 4.8,
    ratingCount: 98,
    image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=800&q=80',
    isFeatured: true
  },
  {
    id: 'm3',
    brand: 'OnePlus',
    model: 'OnePlus 12',
    price: 245000,
    ptaStatus: 'PTA Approved',
    ram: '16GB',
    storage: '512GB',
    displaySize: '6.82 inches Quad HD+',
    refreshRate: '120Hz LTPO 4.0 ProXDR',
    processor: 'Qualcomm Snapdragon 8 Gen 3',
    gpu: 'Adreno 750',
    rearCamera: '50MP Sony LYT-808 + 64MP Omnivision (3x zoom) + 48MP Ultrawide',
    frontCamera: '32MP Sony IMX615',
    batteryCap: '5400 mAh Dual-cell',
    fastCharging: '100W SuperVOOC Wired / 50W AIRVOOC Wireless',
    androidVersion: 'OxygenOS based on Android 14',
    colorVariants: ['Flowy Emerald', 'Silky Black'],
    simSupport: 'Dual SIM slot (Nano-SIM)',
    networkSupport: '5G / 4G / 3G / 2G',
    fingerprintSensor: 'In-display optical fingerprint scanner',
    faceUnlock: true,
    warrantyDetails: 'Local store warranty (10 days replacement, 1 Year service)',
    completeDescription: 'Refined to core perfection, the OnePlus 12 exhibits unparalleled performance matching 16GB LPDDR5X RAM with 100W blistering warp speed. Accompanied by legendary 4th Gen Hasselblad Camera Calibration, this is the enthusiast smartphone of choice.',
    stockStatus: 'In Stock',
    rating: 4.7,
    ratingCount: 56,
    image: 'https://images.unsplash.com/photo-1565630916779-e303be97b6f5?w=800&q=80',
    isFeatured: true
  },
  {
    id: 'm4',
    brand: 'Xiaomi',
    model: 'Xiaomi 14 Ultra',
    price: 295000,
    ptaStatus: 'PTA Approved',
    ram: '16GB',
    storage: '512GB',
    displaySize: '6.73 inches WQHD+',
    refreshRate: '120Hz Dynamic AMOLED',
    processor: 'Snapdragon 8 Gen 3',
    gpu: 'Adreno 750',
    rearCamera: '50MP Leica Quad Main + 50MP Periscope + 50MP Telephoto + 50MP Ultrawide',
    frontCamera: '32MP Ultra-clear',
    batteryCap: '5000 mAh',
    fastCharging: '90W HyperCharge Wired / 80W Wireless',
    androidVersion: 'Xiaomi HyperOS based on Android 14',
    colorVariants: ['Black Leather', 'White Leather'],
    simSupport: 'Dual Nano-SIM (Dual standby)',
    networkSupport: '5G / 4G / 3G',
    fingerprintSensor: 'In-display ultrasonic',
    faceUnlock: true,
    warrantyDetails: '1 Year official SmartLink Pakistan Warranty',
    completeDescription: 'Designed inside a professional DSLR-inspired design, the Xiaomi 14 Ultra features high-fidelity 50MP quad Leica lenses with an advanced stepless physical mechanical aperture. Ideal for street photographers and filmmakers demanding pristine opto-sensor details.',
    stockStatus: 'In Stock',
    rating: 4.8,
    ratingCount: 34,
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80',
    isFeatured: false
  },
  {
    id: 'm5',
    brand: 'Google Pixel',
    model: 'Pixel 8 Pro',
    price: 205000,
    ptaStatus: 'Non-PTA',
    ram: '12GB',
    storage: '256GB',
    displaySize: '6.7 inches Super Actua display',
    refreshRate: '120Hz LTPO',
    processor: 'Google Tensor G3 (4nm) Security Titan M2',
    gpu: 'Immortalis-G715s MC10',
    rearCamera: '50MP Wide + 48MP Telephoto (5x zoom) + 48MP Ultrawide with Macro',
    frontCamera: '10.5MP Dual PD Autofocus',
    batteryCap: '5050 mAh',
    fastCharging: '30W Power Delivery 3.0, 50% in 30 min',
    androidVersion: 'Clean Pixel UI Android 14 (Upgradable to Android 15)',
    colorVariants: ['Bay Blue', 'Porcelain', 'Obsidian Black'],
    simSupport: 'One physical SIM + eSIM',
    networkSupport: '5G / 4G / LTE',
    fingerprintSensor: 'Under-display optical reader',
    faceUnlock: true,
    warrantyDetails: '10 Days store checking warranty only (Imported Unit)',
    completeDescription: 'The ultimate AI masterpiece by Google. The Pixel 8 Pro delivers raw computational photographic magic, including Audio Magic Eraser, Best Take, and Video Boost with Night Sight. A pristine clean software feel with Google security at its core.',
    stockStatus: 'In Stock',
    rating: 4.6,
    ratingCount: 29,
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800&q=80',
    isFeatured: false
  },
  {
    id: 'm6',
    brand: 'Apple',
    model: 'iPhone 13 (VIP Clearance)',
    price: 155000,
    ptaStatus: 'PTA Approved',
    ram: '4GB',
    storage: '128GB',
    displaySize: '6.1 inches Super Retina XDR',
    refreshRate: '60Hz',
    processor: 'Apple A15 Bionic (5nm)',
    gpu: 'Apple GPU (4-core)',
    rearCamera: '12MP Wide + 12MP Ultrawide',
    frontCamera: '12MP TrueDepth',
    batteryCap: '3240 mAh',
    fastCharging: '20W Fast Charging, 50% in 30 min',
    androidVersion: 'iOS 15 (Upgradable to iOS 18)',
    colorVariants: ['Midnight Blue', 'Starlight Silver', 'Product RED', 'Olive Green'],
    simSupport: 'Physical Nano + eSIM',
    networkSupport: '5G / 4G LTE',
    fingerprintSensor: 'N/A (Face ID Only)',
    faceUnlock: true,
    warrantyDetails: '6 Months local vendor service warranty',
    completeDescription: 'Superb pocket friendly premium choice. The iPhone 13 packs elite benchmark speed of A15 Bionic chip, cinematic camera algorithms, stellar video rendering stabilization, and durable IP68 water protection in highly demanded market prices.',
    stockStatus: 'In Stock',
    rating: 4.7,
    ratingCount: 165,
    image: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=800&q=80',
    isFeatured: false
  }
];

const initialAccessories: Accessory[] = [
  {
    id: 'a1',
    name: 'Apple AirPods Pro 2 USB-C',
    category: 'Earbuds',
    price: 68000,
    description: 'Next Gen Active Noise Cancellation with customized Adaptive Audio, high-fidelity spatial acoustics, and up to 30 Hours complete wireless backup.',
    stockStatus: 'In Stock',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1588449668338-d1517824e444?w=400&q=80'
  },
  {
    id: 'a2',
    name: 'Anker Nano II 100W Charging Dock',
    category: 'Chargers',
    price: 12500,
    description: '3-Port GaN ultra compact fast charger powered by Anker ActiveShield, securing safe hyper-drive power distribution for your laptop, iPhone or Galaxy.',
    stockStatus: 'In Stock',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1622445262465-2481c4574875?w=400&q=80'
  },
  {
    id: 'a3',
    name: 'Samsung Galaxy Watch 6 Classic',
    category: 'Smart Watches',
    price: 49500,
    description: 'Stellar premium stainless steel design featuring a rotating crown, precise biometric ECG heart analysis, sleep fitness coaching, and cellular integration.',
    stockStatus: 'In Stock',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80'
  },
  {
    id: 'a4',
    name: 'Baseus Blade 100W 20000mAh Power Bank',
    category: 'Power Banks',
    price: 16500,
    description: 'Super thin aerodynamic power slab with double Type-C ports, digital status screen, supporting simultaneous high-output notebook and mobile emergency boost.',
    stockStatus: 'In Stock',
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1609592424083-d9d3005f7fa5?w=400&q=80'
  },
  {
    id: 'a5',
    name: 'Hafiz Luxury Electro-Shield Leather Cover',
    category: 'Mobile Covers',
    price: 3500,
    description: 'Hand stitched high grade luxury executive leather covers featuring mag-safe locks and impact shock proof edge rings for S24 Ultra & iPhone 15 Pro.',
    stockStatus: 'In Stock',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400&q=80'
  }
];

const initialBrands: Brand[] = [
  { id: 'b1', name: 'Apple', logo: 'Apple' },
  { id: 'b2', name: 'Samsung', logo: 'Smartphone' },
  { id: 'b3', name: 'Xiaomi', logo: 'Sparkles' },
  { id: 'b4', name: 'Oppo', logo: 'CircuitBoard' },
  { id: 'b5', name: 'Vivo', logo: 'Zap' },
  { id: 'b6', name: 'Realme', logo: 'Activity' },
  { id: 'b7', name: 'Infinix', logo: 'ShieldCheck' },
  { id: 'b8', name: 'Tecno', logo: 'Flame' },
  { id: 'b9', name: 'OnePlus', logo: 'Infinity' },
  { id: 'b10', name: 'Google Pixel', logo: 'Cpu' }
];

// End time calculated dynamic: always 2 days, 4 hours in the future upon initial creation
const tomorrowDate = new Date();
tomorrowDate.setDate(tomorrowDate.getDate() + 2);
tomorrowDate.setHours(tomorrowDate.getHours() + 4);

const initialOffers: SpecialOffer[] = [
  {
    id: 'o1',
    title: 'Samsung Galaxy S24 Ultra VIP Bundle Offer',
    subtitle: 'Get free Apple AirPods Pro 2 & Premium Leather Cover worth 80,000 PKR absolute free with every purchase.',
    discountBadge: 'PKR 80,000 SAVING',
    type: 'Flash Sale',
    endTime: tomorrowDate.toISOString(),
    price: 365000,
    originalPrice: 445000,
    image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=800&q=80',
    productId: 'm2'
  },
  {
    id: 'o2',
    title: 'Google Pixel 8 Pro Customs Special Clearance',
    subtitle: 'Limited non-PTA stock available with official store warrant checkout vouchers.',
    discountBadge: '22% PRICE CUT',
    type: 'Limited Time Deal',
    endTime: tomorrowDate.toISOString(),
    price: 185000,
    originalPrice: 235000,
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800&q=80',
    productId: 'm5'
  }
];

const initialBanners: HomeBanner[] = [
  {
    id: 'bn1',
    title: 'THE TITANIUM REVOLUTION',
    subtitle: 'Discover the iconic iPhone 15 Pro Max & Galaxy S24 Ultra inside premium matte metallic definitions.',
    image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=1600&q=80',
    ctaText: 'Explore Pro Line',
    ctaLink: '#mobiles'
  },
  {
    id: 'bn2',
    title: 'OFFICIAL 100% ORIGINAL ACCESSORIES',
    subtitle: 'Enhance your style with high-fidelity Anker charging docks, AirPods, and customizable shield gears.',
    image: 'https://images.unsplash.com/photo-1588449668338-d1517824e444?w=1600&q=80',
    ctaText: 'Browse Accessories',
    ctaLink: '#accessories'
  }
];

const initialContact: ContactInfo = {
  shopAddress: 'Shop #G-45, Ground Floor, Elite Mobile Center, Hafeez Center, Main Boulevard, Gulberg III, Lahore, Pakistan',
  phoneNumber: '+92 300 1234567',
  whatsAppNumber: '+92 300 1234567',
  emailAddress: 'hafizmobileshop@gmail.com',
  googleMapEmbedSrc: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3401.3725450893043!2d74.3486121!3d31.5113941!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3919045bda0ffc0d%3A0xe7f92027b4097453!2sHafeez%20Center%20Office!5e0!3m2!1sen!2spk!4v1716312300000!5m2!1sen!2spk',
  businessHours: 'Monday - Saturday: 11:30 AM to 10:30 PM (Sunday Closed)'
};

const initialInquiries: CustomerInquiry[] = [
  {
    id: 'iq1',
    name: 'Muhammad Ahmed',
    phone: '03217654321',
    email: 'ahmed.lahori@gmail.com',
    message: 'AOA, does the iPhone 15 Pro Max Natural Titanium come in dual physical eSIM or virtual? Also is card payments accepted at main Hafeez center outlet?',
    date: '2026-05-21T14:20:00.000Z',
    status: 'New'
  },
  {
    id: 'iq2',
    name: 'Zainab Bibi',
    phone: '03459876543',
    email: 'zainab99@yahoo.com',
    message: 'Is OnePlus 12 Emerald variant PTA approved by official tax or custom cleared? Can you ship to Islamabad via cash on delivery?',
    date: '2026-05-20T09:12:00.000Z',
    status: 'Read'
  }
];

let databaseState = {
  mobiles: [...initialMobiles],
  accessories: [...initialAccessories],
  brands: [...initialBrands],
  offers: [...initialOffers],
  banners: [...initialBanners],
  contact: { ...initialContact },
  inquiries: [...initialInquiries],
  visitorCount: 1542,
  completedOrders: 324
};

// Sync functions
function loadDatabase() {
  try {
    if (fs.existsSync(DB_FILE)) {
      const dbContent = fs.readFileSync(DB_FILE, 'utf-8');
      databaseState = JSON.parse(dbContent);
      console.log('Successfully loaded persisted database with', databaseState.mobiles.length, 'mobiles.');
    } else {
      saveDatabase();
      console.log('Created and initialized mock database.');
    }
  } catch (error) {
    console.error('Failed reading database file, using in-memory default.', error);
  }
}

function saveDatabase() {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(databaseState, null, 2), 'utf-8');
  } catch (error) {
    console.error('Failed writing DB to persistent file.', error);
  }
}

// Perform initial load
loadDatabase();

// Increment visitor counts periodically or on load to maintain dynamic statistics
databaseState.visitorCount += 1;
saveDatabase();

// Admin Credentials
const ADMIN_CREDENTIALS = {
  username: 'admin',
  password: 'hafizadminlogin123' // Elegant and straightforward credentials
};

// ======================= API ROUTES =======================

// Auth
app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body;
  if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
    res.json({
      success: true,
      token: 'HAFIZ_VIP_SECURE_TOKEN_2026_SESSION',
      admin: {
        username: 'admin',
        name: 'Hafiz Mahmood',
        email: 'hafizmobileshop@gmail.com'
      }
    });
  } else {
    res.status(401).json({ success: false, message: 'Invalid Admin Credentials' });
  }
});

// Analytics
app.get('/api/analytics', (req, res) => {
  res.json({
    totalProducts: databaseState.mobiles.length,
    totalAccessories: databaseState.accessories.length,
    totalBrands: databaseState.brands.length,
    totalOrders: databaseState.completedOrders,
    totalVisitors: databaseState.visitorCount,
    totalInquiries: databaseState.inquiries.length
  });
});

// Mobiles REST
app.get('/api/mobiles', (req, res) => {
  res.json(databaseState.mobiles);
});

app.post('/api/mobiles', (req, res) => {
  const token = req.headers['authorization'];
  if (token !== 'Bearer HAFIZ_VIP_SECURE_TOKEN_2026_SESSION') {
    return res.status(403).json({ error: 'Unauthorized access' });
  }

  const newMobile: MobilePhone = {
    ...req.body,
    id: 'm_' + Date.now().toString()
  };
  databaseState.mobiles.unshift(newMobile);
  saveDatabase();
  res.status(201).json({ success: true, product: newMobile });
});

app.put('/api/mobiles/:id', (req, res) => {
  const token = req.headers['authorization'];
  if (token !== 'Bearer HAFIZ_VIP_SECURE_TOKEN_2026_SESSION') {
    return res.status(403).json({ error: 'Unauthorized access' });
  }

  const { id } = req.params;
  const index = databaseState.mobiles.findIndex(m => m.id === id);
  if (index !== -1) {
    databaseState.mobiles[index] = { ...databaseState.mobiles[index], ...req.body };
    saveDatabase();
    res.json({ success: true, product: databaseState.mobiles[index] });
  } else {
    res.status(404).json({ error: 'Product not found' });
  }
});

app.delete('/api/mobiles/:id', (req, res) => {
  const token = req.headers['authorization'];
  if (token !== 'Bearer HAFIZ_VIP_SECURE_TOKEN_2026_SESSION') {
    return res.status(403).json({ error: 'Unauthorized access' });
  }

  const { id } = req.params;
  const initialCount = databaseState.mobiles.length;
  databaseState.mobiles = databaseState.mobiles.filter(m => m.id !== id);
  if (databaseState.mobiles.length < initialCount) {
    saveDatabase();
    res.json({ success: true });
  } else {
    res.status(404).json({ error: 'Product not found' });
  }
});

// Accessories REST
app.get('/api/accessories', (req, res) => {
  res.json(databaseState.accessories);
});

app.post('/api/accessories', (req, res) => {
  const token = req.headers['authorization'];
  if (token !== 'Bearer HAFIZ_VIP_SECURE_TOKEN_2026_SESSION') {
    return res.status(403).json({ error: 'Unauthorized access' });
  }

  const newAcc: Accessory = {
    ...req.body,
    id: 'a_' + Date.now().toString()
  };
  databaseState.accessories.unshift(newAcc);
  saveDatabase();
  res.status(201).json({ success: true, accessory: newAcc });
});

app.put('/api/accessories/:id', (req, res) => {
  const token = req.headers['authorization'];
  if (token !== 'Bearer HAFIZ_VIP_SECURE_TOKEN_2026_SESSION') {
    return res.status(403).json({ error: 'Unauthorized access' });
  }

  const { id } = req.params;
  const index = databaseState.accessories.findIndex(a => a.id === id);
  if (index !== -1) {
    databaseState.accessories[index] = { ...databaseState.accessories[index], ...req.body };
    saveDatabase();
    res.json({ success: true, accessory: databaseState.accessories[index] });
  } else {
    res.status(404).json({ error: 'Accessory not found' });
  }
});

app.delete('/api/accessories/:id', (req, res) => {
  const token = req.headers['authorization'];
  if (token !== 'Bearer HAFIZ_VIP_SECURE_TOKEN_2026_SESSION') {
    return res.status(403).json({ error: 'Unauthorized access' });
  }

  const { id } = req.params;
  const initialCount = databaseState.accessories.length;
  databaseState.accessories = databaseState.accessories.filter(a => a.id !== id);
  if (databaseState.accessories.length < initialCount) {
    saveDatabase();
    res.json({ success: true });
  } else {
    res.status(404).json({ error: 'Accessory not found' });
  }
});

// Brands REST
app.get('/api/brands', (req, res) => {
  res.json(databaseState.brands);
});

app.post('/api/brands', (req, res) => {
  const token = req.headers['authorization'];
  if (token !== 'Bearer HAFIZ_VIP_SECURE_TOKEN_2026_SESSION') {
    return res.status(403).json({ error: 'Unauthorized access' });
  }

  const newBrand: Brand = {
    ...req.body,
    id: 'b_' + Date.now().toString()
  };
  databaseState.brands.push(newBrand);
  saveDatabase();
  res.status(201).json({ success: true, brand: newBrand });
});

app.delete('/api/brands/:id', (req, res) => {
  const token = req.headers['authorization'];
  if (token !== 'Bearer HAFIZ_VIP_SECURE_TOKEN_2026_SESSION') {
    return res.status(403).json({ error: 'Unauthorized access' });
  }

  const { id } = req.params;
  databaseState.brands = databaseState.brands.filter(b => b.id !== id);
  saveDatabase();
  res.json({ success: true });
});

// Offers REST
app.get('/api/offers', (req, res) => {
  res.json(databaseState.offers);
});

app.post('/api/offers', (req, res) => {
  const token = req.headers['authorization'];
  if (token !== 'Bearer HAFIZ_VIP_SECURE_TOKEN_2026_SESSION') {
    return res.status(403).json({ error: 'Unauthorized access' });
  }

  const newOffer: SpecialOffer = {
    ...req.body,
    id: 'o_' + Date.now().toString()
  };
  databaseState.offers.unshift(newOffer);
  saveDatabase();
  res.status(201).json({ success: true, offer: newOffer });
});

app.put('/api/offers/:id', (req, res) => {
  const token = req.headers['authorization'];
  if (token !== 'Bearer HAFIZ_VIP_SECURE_TOKEN_2026_SESSION') {
    return res.status(403).json({ error: 'Unauthorized access' });
  }

  const { id } = req.params;
  const index = databaseState.offers.findIndex(o => o.id === id);
  if (index !== -1) {
    databaseState.offers[index] = { ...databaseState.offers[index], ...req.body };
    saveDatabase();
    res.json({ success: true, offer: databaseState.offers[index] });
  } else {
    res.status(404).json({ error: 'Offer not found' });
  }
});

app.delete('/api/offers/:id', (req, res) => {
  const token = req.headers['authorization'];
  if (token !== 'Bearer HAFIZ_VIP_SECURE_TOKEN_2026_SESSION') {
    return res.status(403).json({ error: 'Unauthorized access' });
  }

  const { id } = req.params;
  databaseState.offers = databaseState.offers.filter(o => o.id !== id);
  saveDatabase();
  res.json({ success: true });
});

// Banners REST
app.get('/api/banners', (req, res) => {
  res.json(databaseState.banners);
});

app.put('/api/banners/:id', (req, res) => {
  const token = req.headers['authorization'];
  if (token !== 'Bearer HAFIZ_VIP_SECURE_TOKEN_2026_SESSION') {
    return res.status(403).json({ error: 'Unauthorized access' });
  }

  const { id } = req.params;
  const index = databaseState.banners.findIndex(b => b.id === id);
  if (index !== -1) {
    databaseState.banners[index] = { ...databaseState.banners[index], ...req.body };
    saveDatabase();
    res.json({ success: true, banner: databaseState.banners[index] });
  } else {
    res.status(404).json({ error: 'Banner not found' });
  }
});

// Customer Inquiries
app.get('/api/inquiries', (req, res) => {
  const token = req.headers['authorization'];
  if (token !== 'Bearer HAFIZ_VIP_SECURE_TOKEN_2026_SESSION') {
    return res.status(403).json({ error: 'Unauthorized access' });
  }
  res.json(databaseState.inquiries);
});

app.post('/api/inquiries', (req, res) => {
  const { name, phone, email, message } = req.body;
  if (!name || !phone || !message) {
    return res.status(400).json({ error: 'Name, phone and message are required' });
  }

  const newInquiry: CustomerInquiry = {
    id: 'iq_' + Date.now().toString(),
    name,
    phone,
    email: email || '',
    message,
    date: new Date().toISOString(),
    status: 'New'
  };

  databaseState.inquiries.unshift(newInquiry);
  // Increment analytic visitors to make it look active
  databaseState.visitorCount += 1;
  saveDatabase();

  res.status(100).json({ success: true, message: 'Message sent successfully' });
  // Express 4 compatibility
  if (!res.headersSent) {
    res.json({ success: true, message: 'Message sent successfully' });
  }
});

app.put('/api/inquiries/:id', (req, res) => {
  const token = req.headers['authorization'];
  if (token !== 'Bearer HAFIZ_VIP_SECURE_TOKEN_2026_SESSION') {
    return res.status(403).json({ error: 'Unauthorized access' });
  }

  const { id } = req.params;
  const index = databaseState.inquiries.findIndex(iq => iq.id === id);
  if (index !== -1) {
    databaseState.inquiries[index].status = req.body.status || 'Read';
    saveDatabase();
    res.json({ success: true, inquiry: databaseState.inquiries[index] });
  } else {
    res.status(404).json({ error: 'Inquiry not found' });
  }
});

app.delete('/api/inquiries/:id', (req, res) => {
  const token = req.headers['authorization'];
  if (token !== 'Bearer HAFIZ_VIP_SECURE_TOKEN_2026_SESSION') {
    return res.status(403).json({ error: 'Unauthorized access' });
  }

  const { id } = req.params;
  databaseState.inquiries = databaseState.inquiries.filter(iq => iq.id !== id);
  saveDatabase();
  res.json({ success: true });
});

// Contact Info Configuration
app.get('/api/contact', (req, res) => {
  res.json(databaseState.contact);
});

app.post('/api/contact', (req, res) => {
  const token = req.headers['authorization'];
  if (token !== 'Bearer HAFIZ_VIP_SECURE_TOKEN_2026_SESSION') {
    return res.status(403).json({ error: 'Unauthorized access' });
  }

  databaseState.contact = { ...databaseState.contact, ...req.body };
  saveDatabase();
  res.json({ success: true, contact: databaseState.contact });
});


// ======================= VITE MIDDLEWARE SETUP =======================

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    // Development Mode
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production Mode
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[HAFIZ MOBILE SHOP RUNNING] http://localhost:${PORT}`);
  });
}

startServer();
