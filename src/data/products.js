export const CATEGORIES = [
  'All',
  'Phones',
  'Laptops & Tablets',
  'Electronics',
  'Audio',
  'Wearables',
  'Peripherals',
  'Workspace',
  'Accessories',
];

export const INITIAL_PRODUCTS = [
  {
    id: 'prod-01',
    name: 'Apex Phone 16 Pro (256GB)',
    category: 'Phones',
    price: 999.0,
    rating: 4.9,
    stock: 18,
    description:
      'Flagship 6.3" LTPO OLED smartphone with titanium frame, 48MP triple-camera system, and all-day battery life.',
    specs: {
      Display: '6.3" 120Hz LTPO OLED',
      Storage: '256GB NVMe',
      Camera: '48MP Main + 12MP Telephoto',
      Battery: '4200 mAh (USB-C / Qi2)',
    },
  },
  {
    id: 'prod-02',
    name: 'Nova Pixel 9 Lite (128GB)',
    category: 'Phones',
    price: 549.0,
    rating: 4.7,
    stock: 25,
    description:
      'Lightweight 5G smartphone with clean OS, computational photography, and fast 45W wired charging.',
    specs: {
      Display: '6.1" 90Hz OLED',
      Storage: '128GB',
      Camera: '50MP OIS Dual Lens',
      Battery: '4500 mAh',
    },
  },
  {
    id: 'prod-03',
    name: 'AeroBook Pro 14" M4 Laptop',
    category: 'Laptops & Tablets',
    price: 1599.0,
    rating: 4.9,
    stock: 9,
    description:
      'Ultra-thin aluminum workstation with 14" Mini-LED 120Hz display, 24GB unified memory, and 18-hour battery.',
    specs: {
      Processor: '10-Core Silicon M4',
      Memory: '24GB Unified RAM',
      Storage: '1TB SSD',
      Display: '14.2" 3024×1964 120Hz',
    },
  },
  {
    id: 'prod-04',
    name: 'SlatePad Air 11" Tablet',
    category: 'Laptops & Tablets',
    price: 599.0,
    rating: 4.8,
    stock: 14,
    description:
      'Crisp 11-inch laminated display tablet with stylus support, quad speakers, and desktop-class multitasking.',
    specs: {
      Display: '11" Liquid IPS 120Hz',
      Storage: '256GB',
      Connectivity: 'Wi-Fi 6E / USB-C',
      Weight: '460g',
    },
  },
  {
    id: 'prod-05',
    name: 'UltraSharp 27" 4K USB-C Monitor',
    category: 'Electronics',
    price: 549.0,
    rating: 4.9,
    stock: 8,
    description:
      'IPS Black 4K display with 98% DCI-P3 color accuracy, 90W USB-C power delivery, and built-in KVM switch.',
    specs: {
      Resolution: '3840 x 2160 (60Hz)',
      Panel: 'IPS Black 2000:1',
      Ports: 'USB-C 90W, HDMI 2.1, DP 1.4',
      Stand: 'Height, Tilt, Pivot',
    },
  },
  {
    id: 'prod-06',
    name: 'Lumix MirrorX 4K Camera',
    category: 'Electronics',
    price: 1149.0,
    rating: 4.8,
    stock: 6,
    description:
      'Compact mirrorless camera with 24.2MP full-frame sensor, 4K60 10-bit video, and 5-axis in-body stabilization.',
    specs: {
      Sensor: '24.2MP Full-Frame CMOS',
      Video: '4K 60fps 10-bit',
      Stabilization: '5-Axis IBIS',
      Mount: 'L-Mount',
    },
  },
  {
    id: 'prod-07',
    name: 'Studio Reference ANC Headphones',
    category: 'Audio',
    price: 299.0,
    rating: 4.8,
    stock: 15,
    description:
      'Active noise-canceling over-ear headphones with 40mm planar drivers, spatial audio support, and 45-hour battery life.',
    specs: {
      Driver: '40mm Planar Magnetic',
      ANC: 'Hybrid Adaptive (-42dB)',
      Battery: '45 Hours',
      Weight: '265g',
    },
  },
  {
    id: 'prod-08',
    name: 'PulseBuds Pro Wireless Earbuds',
    category: 'Audio',
    price: 179.0,
    rating: 4.7,
    stock: 32,
    description:
      'Pocketable ANC earbuds with lossless USB-C/wireless case, transparency mode, and IPX5 sweat resistance.',
    specs: {
      ANC: 'Adaptive Noise Canceling',
      Battery: '8h Buds + 24h Case',
      Rating: 'IPX5 Water Resistant',
      Charging: 'USB-C & Qi Wireless',
    },
  },
  {
    id: 'prod-09',
    name: 'ChronoWatch Titanium GPS',
    category: 'Wearables',
    price: 399.0,
    rating: 4.8,
    stock: 12,
    description:
      'Sapphire-crystal smartwatch with dual-frequency GPS, ECG sensor, sleep staging, and 7-day battery.',
    specs: {
      Case: '45mm Grade-5 Titanium',
      Display: '1.4" AMOLED (2000 nits)',
      WaterResistance: '100m / 10 ATM',
      Battery: 'Up to 7 Days',
    },
  },
  {
    id: 'prod-10',
    name: 'Apex Pro Mechanical Keyboard',
    category: 'Peripherals',
    price: 169.0,
    rating: 4.9,
    stock: 24,
    description:
      'Hot-swappable 75% aluminum mechanical keyboard with gasket mount, PBT keycaps, and tri-mode wireless connectivity.',
    specs: {
      Switch: 'Tactile Linear Pro',
      Connectivity: 'USB-C / 2.4GHz / BT 5.3',
      Battery: '4000 mAh (up to 180h)',
      Warranty: '2 Years',
    },
  },
  {
    id: 'prod-11',
    name: 'Ergonomic Precision Wireless Mouse',
    category: 'Peripherals',
    price: 89.0,
    rating: 4.7,
    stock: 42,
    description:
      'Sculpted wireless mouse with 8000 DPI optical sensor, electromagnetic scroll wheel, and multi-device pairing.',
    specs: {
      Sensor: '8000 DPI Optical',
      Buttons: '7 Programmable',
      Battery: '70 Days (USB-C)',
      Weight: '98g',
    },
  },
  {
    id: 'prod-12',
    name: 'Minimalist Aluminum Desk Shelf',
    category: 'Workspace',
    price: 129.0,
    rating: 4.8,
    stock: 19,
    description:
      'CNC-machined anodized aluminum monitor riser with integrated cable routing channel and felt-lined storage tray.',
    specs: {
      Material: '6061 Aluminum + Merino Felt',
      Dimensions: '92 x 23 x 11 cm',
      MaxLoad: '25 kg',
      Finish: 'Matte Slate',
    },
  },
  {
    id: 'prod-13',
    name: 'Thunderbolt 4 Pro Dock (12-in-1)',
    category: 'Accessories',
    price: 229.0,
    rating: 4.6,
    stock: 11,
    description:
      'Single-cable desktop expansion with dual 4K60 display support, 2.5Gb Ethernet, SD 4.0, and 96W host charging.',
    specs: {
      Host: 'Thunderbolt 4 (40Gbps)',
      Charging: '96W Power Delivery',
      Network: '2.5GbE RJ45',
      Display: 'Dual 4K @ 60Hz',
    },
  },
  {
    id: 'prod-14',
    name: 'GaN 140W 4-Port Fast Charger',
    category: 'Accessories',
    price: 79.0,
    rating: 4.9,
    stock: 35,
    description:
      'Compact GaN wall charger with 3x USB-C PD 3.1 ports and 1x USB-A for laptops, phones, and tablets simultaneously.',
    specs: {
      MaxOutput: '140W Total',
      Ports: '3x USB-C, 1x USB-A',
      Tech: 'GaN III Thermal Shield',
      Plug: 'Foldable Prongs',
    },
  },
  {
    id: 'prod-15',
    name: 'USB-C Condenser Broadcast Mic',
    category: 'Audio',
    price: 139.0,
    rating: 4.7,
    stock: 0,
    description:
      'Cardioid condenser microphone with built-in pop filter, zero-latency headphone monitoring, and tap-to-mute sensor.',
    specs: {
      Pattern: 'Cardioid',
      SampleRate: '24-bit / 96kHz',
      Mount: 'Desk Stand + Boom Thread',
      Output: 'USB-C & 3.5mm',
    },
  },
];

export const INITIAL_ORDERS = [
  {
    id: 'ORD-8492',
    date: '2026-12-12',
    status: 'Delivered',
    customer: 'Alex Rivera',
    total: 208.0,
    items: [
      { id: 'prod-10', name: 'Apex Pro Mechanical Keyboard', price: 169.0, qty: 1 },
      { id: 'prod-14', name: 'GaN 140W 4-Port Fast Charger', price: 79.0, qty: 1 },
    ],
  },
  {
    id: 'ORD-8510',
    date: '2026-12-15',
    status: 'Shipped',
    customer: 'Alex Rivera',
    total: 299.0,
    items: [
      { id: 'prod-07', name: 'Studio Reference ANC Headphones', price: 299.0, qty: 1 },
    ],
  },
];
