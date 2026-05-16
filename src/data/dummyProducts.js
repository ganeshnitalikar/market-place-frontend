import { PLACEHOLDER_IMG } from '../utils/formatters';

const UNS = (id) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=400&h=400&q=80`;

export const DUMMY_CATEGORIES = [
  { _id: 'cat-electronics', name: 'Electronics', slug: 'electronics' },
  { _id: 'cat-fashion', name: 'Fashion', slug: 'fashion' },
  { _id: 'cat-home', name: 'Home & Kitchen', slug: 'home-kitchen' },
  { _id: 'cat-sports', name: 'Sports & Fitness', slug: 'sports-fitness' },
  { _id: 'cat-beauty', name: 'Beauty & Care', slug: 'beauty-care' },
];

export const DUMMY_PRODUCTS = [
  // ── Electronics ──────────────────────────────────────────────
  {
    _id: 'prod-001',
    name: 'ProSound X1 Pro Wireless Headphones',
    description:
      'Premium noise-cancelling headphones with 40-hour battery life, aptX HD audio, and ultra-comfortable memory-foam earcushions. Perfect for audiophiles and professionals.',
    price: 2499,
    comparePrice: 3999,
    images: [{ url: UNS('1505740420182-a41f4498b3d0'), public_id: 'h1' }],
    category: { _id: 'cat-electronics', name: 'Electronics' },
    ratings: 4.8,
    numReviews: 2847,
    stock: 45,
    seller: { _id: 'seller-1', name: 'AudioTech World' },
    isActive: true,
    tags: ['wireless', 'audio', 'headphones', 'noise-cancelling'],
  },
  {
    _id: 'prod-002',
    name: 'SteelBook Pro Laptop 15" — Core i7',
    description:
      'Ultra-thin professional laptop with 12th Gen Intel Core i7, 16GB RAM, 512GB NVMe SSD, 15.6" FHD IPS display, and 12-hour battery. Weighs just 1.6 kg.',
    price: 62999,
    comparePrice: 74999,
    images: [{ url: UNS('1496181133206-80ce9b88a853'), public_id: 'l1' }],
    category: { _id: 'cat-electronics', name: 'Electronics' },
    ratings: 4.7,
    numReviews: 1523,
    stock: 12,
    seller: { _id: 'seller-2', name: 'TechVault India' },
    isActive: true,
    tags: ['laptop', 'i7', 'ultrabook', 'portable'],
  },
  {
    _id: 'prod-003',
    name: 'SnapShot 4K Action Camera',
    description:
      'Waterproof 4K/60fps action camera with EIS stabilisation, 2" touchscreen, voice control, and 20MP photos. Includes mounting kit and spare battery.',
    price: 18499,
    comparePrice: 22999,
    images: [{ url: UNS('1516035069371-29a1b244cc32'), public_id: 'c1' }],
    category: { _id: 'cat-electronics', name: 'Electronics' },
    ratings: 4.6,
    numReviews: 934,
    stock: 28,
    seller: { _id: 'seller-3', name: 'GadgetHub Pro' },
    isActive: true,
    tags: ['camera', '4k', 'waterproof', 'action cam'],
  },
  {
    _id: 'prod-004',
    name: 'AirBuds Gen 4 True Wireless Earbuds',
    description:
      'Next-gen TWS earbuds with 6mm drivers, ANC, 8+24h battery, IPX5 rating, and instant pairing. Crystal-clear call quality with AI noise suppression.',
    price: 4499,
    comparePrice: 6999,
    images: [{ url: UNS('1590658268-644b0178a28b'), public_id: 'e1' }],
    category: { _id: 'cat-electronics', name: 'Electronics' },
    ratings: 4.5,
    numReviews: 3421,
    stock: 89,
    seller: { _id: 'seller-1', name: 'AudioTech World' },
    isActive: true,
    tags: ['earbuds', 'tws', 'anc', 'wireless'],
  },
  {
    _id: 'prod-005',
    name: 'UltraView 43" 4K Smart LED TV',
    description:
      '43" 4K UHD Smart TV with Dolby Vision, HDR10+, built-in Netflix/Prime, 60Hz refresh, and thin bezel design. Voice remote included.',
    price: 32999,
    comparePrice: 44999,
    images: [{ url: UNS('1593305841991-05c297ba4575'), public_id: 't1' }],
    category: { _id: 'cat-electronics', name: 'Electronics' },
    ratings: 4.6,
    numReviews: 687,
    stock: 18,
    seller: { _id: 'seller-2', name: 'TechVault India' },
    isActive: true,
    tags: ['tv', '4k', 'smart tv', 'uhd'],
  },
  {
    _id: 'prod-006',
    name: 'CrystalView RGB Mechanical Keyboard',
    description:
      'Full-size mechanical gaming keyboard with hot-swappable switches, per-key RGB, aluminium top plate, and USB-C detachable cable. N-key rollover.',
    price: 7999,
    comparePrice: 11999,
    images: [{ url: UNS('1587829741301-dc798b83add3'), public_id: 'k1' }],
    category: { _id: 'cat-electronics', name: 'Electronics' },
    ratings: 4.8,
    numReviews: 1892,
    stock: 34,
    seller: { _id: 'seller-3', name: 'GadgetHub Pro' },
    isActive: true,
    tags: ['keyboard', 'mechanical', 'rgb', 'gaming'],
  },
  {
    _id: 'prod-007',
    name: 'NovaCam 4K Streaming Webcam Pro',
    description:
      '4K 30fps webcam with autofocus, f/2.0 aperture, built-in noise-cancelling mic, privacy cover, and plug-and-play USB-C. Ideal for content creators.',
    price: 5999,
    comparePrice: 8499,
    images: [{ url: UNS('1587826080692-6c4462e7768f'), public_id: 'w1' }],
    category: { _id: 'cat-electronics', name: 'Electronics' },
    ratings: 4.4,
    numReviews: 456,
    stock: 22,
    seller: { _id: 'seller-3', name: 'GadgetHub Pro' },
    isActive: true,
    tags: ['webcam', '4k', 'streaming', 'usb-c'],
  },
  {
    _id: 'prod-008',
    name: 'PowerNode 65W 7-in-1 USB-C Hub',
    description:
      '7-in-1 USB-C hub with 4K HDMI, 100W PD pass-through, 2×USB 3.0, SD/microSD slots, and 1Gbps Ethernet. Aluminium chassis, plug-and-play.',
    price: 2999,
    comparePrice: 3999,
    images: [{ url: UNS('1588872657578-7eaee624a71e'), public_id: 'u1' }],
    category: { _id: 'cat-electronics', name: 'Electronics' },
    ratings: 4.3,
    numReviews: 1234,
    stock: 67,
    seller: { _id: 'seller-2', name: 'TechVault India' },
    isActive: true,
    tags: ['usb hub', 'usb-c', 'multiport', 'hdmi'],
  },

  // ── Fashion ───────────────────────────────────────────────────
  {
    _id: 'prod-009',
    name: 'UrbanWalk Pro Running Shoes',
    description:
      'Lightweight performance running shoes with responsive foam midsole, mesh upper, rubber outsole, and reflective details. Available in 6 colours.',
    price: 4499,
    comparePrice: 7499,
    images: [{ url: UNS('1542291026-7eec264c27ff'), public_id: 's1' }],
    category: { _id: 'cat-fashion', name: 'Fashion' },
    ratings: 4.7,
    numReviews: 2156,
    stock: 53,
    seller: { _id: 'seller-4', name: 'StyleHouse' },
    isActive: true,
    tags: ['shoes', 'running', 'sports', 'lightweight'],
  },
  {
    _id: 'prod-010',
    name: 'Minimalist Canvas Backpack 20L',
    description:
      '20-litre waxed canvas backpack with padded laptop sleeve (15"), YKK zippers, vegetable-tanned leather straps, and hidden back pocket.',
    price: 2299,
    comparePrice: 3499,
    images: [{ url: UNS('1553062407-98eeb64c6a62'), public_id: 'b1' }],
    category: { _id: 'cat-fashion', name: 'Fashion' },
    ratings: 4.6,
    numReviews: 1478,
    stock: 41,
    seller: { _id: 'seller-4', name: 'StyleHouse' },
    isActive: true,
    tags: ['backpack', 'canvas', 'laptop bag', 'minimalist'],
  },
  {
    _id: 'prod-011',
    name: 'Heritage Chronograph Watch — Steel',
    description:
      'Swiss-movement chronograph with sapphire crystal, 316L stainless steel case, exhibition caseback, and genuine leather strap. 10ATM water-resistant.',
    price: 12499,
    comparePrice: 19999,
    images: [{ url: UNS('1523275335684-37898b6baf30'), public_id: 'wt1' }],
    category: { _id: 'cat-fashion', name: 'Fashion' },
    ratings: 4.9,
    numReviews: 672,
    stock: 8,
    seller: { _id: 'seller-5', name: 'LuxeFinds' },
    isActive: true,
    tags: ['watch', 'chronograph', 'swiss', 'luxury'],
  },
  {
    _id: 'prod-012',
    name: 'AeroFly Classic Aviator Sunglasses',
    description:
      'Polarised UV400 aviator sunglasses with metal alloy frame, spring hinges, and anti-reflective coating. Comes with hard case and cleaning cloth.',
    price: 1499,
    comparePrice: 2499,
    images: [{ url: UNS('1511499767150-a7a1371514b6'), public_id: 'sg1' }],
    category: { _id: 'cat-fashion', name: 'Fashion' },
    ratings: 4.4,
    numReviews: 987,
    stock: 72,
    seller: { _id: 'seller-4', name: 'StyleHouse' },
    isActive: true,
    tags: ['sunglasses', 'aviator', 'polarised', 'uv400'],
  },
  {
    _id: 'prod-013',
    name: 'Premium RFID Leather Bifold Wallet',
    description:
      'Slim bifold wallet in full-grain cowhide leather with RFID-blocking lining, 6 card slots, 2 hidden pockets, and ID window.',
    price: 1199,
    comparePrice: 1999,
    images: [{ url: UNS('1548036161-f7c0c5e6a6d7'), public_id: 'wl1' }],
    category: { _id: 'cat-fashion', name: 'Fashion' },
    ratings: 4.5,
    numReviews: 2341,
    stock: 95,
    seller: { _id: 'seller-5', name: 'LuxeFinds' },
    isActive: true,
    tags: ['wallet', 'leather', 'rfid', 'slim'],
  },
  {
    _id: 'prod-014',
    name: 'Essential Oxford Slim-Fit Shirt',
    description:
      '100% premium cotton Oxford shirt with button-down collar, slim fit, and double-needle stitching. Wrinkle-resistant finish. Available S–XXL.',
    price: 1799,
    comparePrice: 2999,
    images: [{ url: UNS('1596755094514-f87e34085b2c'), public_id: 'sh1' }],
    category: { _id: 'cat-fashion', name: 'Fashion' },
    ratings: 4.3,
    numReviews: 891,
    stock: 120,
    seller: { _id: 'seller-4', name: 'StyleHouse' },
    isActive: true,
    tags: ['shirt', 'oxford', 'cotton', 'formal'],
  },
  {
    _id: 'prod-015',
    name: 'Street-Washed Denim Jacket',
    description:
      'Classic-cut denim jacket in 100% stonewashed cotton with contrast stitching, front button closure, and two chest pockets. Unisex design.',
    price: 3299,
    comparePrice: 5499,
    images: [{ url: UNS('1551028719-00167b16eac5'), public_id: 'dj1' }],
    category: { _id: 'cat-fashion', name: 'Fashion' },
    ratings: 4.6,
    numReviews: 567,
    stock: 36,
    seller: { _id: 'seller-4', name: 'StyleHouse' },
    isActive: true,
    tags: ['jacket', 'denim', 'unisex', 'casual'],
  },

  // ── Home & Kitchen ─────────────────────────────────────────────
  {
    _id: 'prod-016',
    name: 'Aeropress Elite Coffee Maker',
    description:
      'The ultimate portable coffee maker for espresso-style and cold brew. Includes 350 micro-filters, stirrer, funnel, and scoop. Brews in under 2 minutes.',
    price: 3299,
    comparePrice: 4999,
    images: [{ url: UNS('1495474472287-4d71bcdd2085'), public_id: 'cm1' }],
    category: { _id: 'cat-home', name: 'Home & Kitchen' },
    ratings: 4.8,
    numReviews: 2789,
    stock: 60,
    seller: { _id: 'seller-6', name: 'HomeNest' },
    isActive: true,
    tags: ['coffee', 'aeropress', 'brewing', 'kitchen'],
  },
  {
    _id: 'prod-017',
    name: 'Nordic Glow LED Desk Lamp',
    description:
      'Architect-style LED desk lamp with 5 colour temperatures, 10 brightness levels, USB-A charging port, and 360° flexible arm. Eye-care certified.',
    price: 1999,
    comparePrice: 2999,
    images: [{ url: UNS('1507003211169-0a1dd7228f2d'), public_id: 'dl1' }],
    category: { _id: 'cat-home', name: 'Home & Kitchen' },
    ratings: 4.5,
    numReviews: 1123,
    stock: 44,
    seller: { _id: 'seller-6', name: 'HomeNest' },
    isActive: true,
    tags: ['lamp', 'led', 'desk', 'eye-care'],
  },
  {
    _id: 'prod-018',
    name: 'Terracotta Ceramic Vase Set — 3pcs',
    description:
      'Handcrafted terracotta ceramic vase set in three graduated sizes with matte glaze finish. Each piece is unique. Perfect for pampas grass and dried florals.',
    price: 1299,
    comparePrice: 1999,
    images: [{ url: UNS('1578662996442-48f60103fc96'), public_id: 'v1' }],
    category: { _id: 'cat-home', name: 'Home & Kitchen' },
    ratings: 4.4,
    numReviews: 756,
    stock: 29,
    seller: { _id: 'seller-6', name: 'HomeNest' },
    isActive: true,
    tags: ['vase', 'ceramic', 'home decor', 'terracotta'],
  },
  {
    _id: 'prod-019',
    name: 'SmartWeigh Precision Kitchen Scale',
    description:
      'High-precision kitchen scale with 0.1g accuracy up to 5kg, tare function, unit conversion (g/oz/lb/fl oz), and backlit LCD display. Sleek glass surface.',
    price: 1199,
    comparePrice: 1799,
    images: [{ url: UNS('1615484589966-38eff3789b1a'), public_id: 'ks1' }],
    category: { _id: 'cat-home', name: 'Home & Kitchen' },
    ratings: 4.6,
    numReviews: 1456,
    stock: 82,
    seller: { _id: 'seller-6', name: 'HomeNest' },
    isActive: true,
    tags: ['scale', 'kitchen', 'baking', 'precision'],
  },
  {
    _id: 'prod-020',
    name: 'Alpine Cotton Chunky Throw Blanket',
    description:
      '1350g/m² chunky-knit throw blanket in 100% organic cotton. Oversized 130×170cm, machine-washable, and naturally breathable. 8 colour options.',
    price: 2499,
    comparePrice: 3499,
    images: [{ url: UNS('1584100936595-c0654b55a2e2'), public_id: 'bl1' }],
    category: { _id: 'cat-home', name: 'Home & Kitchen' },
    ratings: 4.7,
    numReviews: 934,
    stock: 55,
    seller: { _id: 'seller-6', name: 'HomeNest' },
    isActive: true,
    tags: ['blanket', 'cotton', 'throw', 'cosy'],
  },
  {
    _id: 'prod-021',
    name: 'EcoCook Bamboo Chopping Board Set — 3pcs',
    description:
      'Set of 3 organic bamboo chopping boards (S, M, L) with juice grooves and non-slip rubber feet. Naturally antimicrobial, dishwasher safe.',
    price: 999,
    comparePrice: 1599,
    images: [{ url: UNS('1600565597471-7b6b73e7b63e'), public_id: 'cb1' }],
    category: { _id: 'cat-home', name: 'Home & Kitchen' },
    ratings: 4.5,
    numReviews: 678,
    stock: 0,
    seller: { _id: 'seller-6', name: 'HomeNest' },
    isActive: true,
    tags: ['chopping board', 'bamboo', 'eco', 'kitchen'],
  },

  // ── Sports & Fitness ───────────────────────────────────────────
  {
    _id: 'prod-022',
    name: 'FlexFlow Pro Non-Slip Yoga Mat 6mm',
    description:
      '6mm thick TPE yoga mat with superior grip, alignment lines, and carrying strap. Closed-cell surface prevents moisture absorption. 183×61cm.',
    price: 1799,
    comparePrice: 2999,
    images: [{ url: UNS('1544367567-0f2fcb009e0b'), public_id: 'ym1' }],
    category: { _id: 'cat-sports', name: 'Sports & Fitness' },
    ratings: 4.7,
    numReviews: 1567,
    stock: 77,
    seller: { _id: 'seller-7', name: 'FitGear India' },
    isActive: true,
    tags: ['yoga mat', 'non-slip', 'tpe', 'fitness'],
  },
  {
    _id: 'prod-023',
    name: 'PowerBand Resistance Bands Set — 11pcs',
    description:
      '11-piece resistance band set with 5 loop bands (10–50lb), 2 handles, ankle straps, door anchor, carry bag, and exercise guide. Premium natural latex.',
    price: 1199,
    comparePrice: 1999,
    images: [{ url: UNS('1517836357463-d25dfeac3438'), public_id: 'rb1' }],
    category: { _id: 'cat-sports', name: 'Sports & Fitness' },
    ratings: 4.6,
    numReviews: 2134,
    stock: 145,
    seller: { _id: 'seller-7', name: 'FitGear India' },
    isActive: true,
    tags: ['resistance bands', 'exercise', 'home gym', 'latex'],
  },
  {
    _id: 'prod-024',
    name: 'HydroFlow 32oz Insulated Bottle',
    description:
      'Double-wall vacuum-insulated stainless steel bottle. Keeps drinks cold 24h and hot 12h. Leakproof lid, wide mouth, and BPA-free. 7 colour options.',
    price: 899,
    comparePrice: 1499,
    images: [{ url: UNS('1572635196237-14b3f281503f'), public_id: 'wb1' }],
    category: { _id: 'cat-sports', name: 'Sports & Fitness' },
    ratings: 4.8,
    numReviews: 3421,
    stock: 210,
    seller: { _id: 'seller-7', name: 'FitGear India' },
    isActive: true,
    tags: ['water bottle', 'insulated', 'stainless steel', 'bpa-free'],
  },
  {
    _id: 'prod-025',
    name: 'IronGrip 20kg Adjustable Dumbbell Pair',
    description:
      'Space-saving adjustable dumbbell pair (2×10kg). Quick-change weight selector, textured grip, and durable cast-iron plates with chrome handles.',
    price: 7999,
    comparePrice: 12999,
    images: [{ url: UNS('1534438327276-14e5300c3a48'), public_id: 'db1' }],
    category: { _id: 'cat-sports', name: 'Sports & Fitness' },
    ratings: 4.5,
    numReviews: 789,
    stock: 20,
    seller: { _id: 'seller-7', name: 'FitGear India' },
    isActive: true,
    tags: ['dumbbell', 'adjustable', 'weights', 'home gym'],
  },
  {
    _id: 'prod-026',
    name: 'SpeedRope Pro Cable Jump Rope',
    description:
      'High-speed cable jump rope with ball-bearing handles, 4mm PVC-coated steel cable, adjustable length, and memory-foam grips. Ideal for HIIT.',
    price: 549,
    comparePrice: 999,
    images: [{ url: UNS('1598289431512-b97b0e00b9b7'), public_id: 'jr1' }],
    category: { _id: 'cat-sports', name: 'Sports & Fitness' },
    ratings: 4.7,
    numReviews: 2890,
    stock: 300,
    seller: { _id: 'seller-7', name: 'FitGear India' },
    isActive: true,
    tags: ['jump rope', 'hiit', 'cardio', 'speed rope'],
  },

  // ── Beauty & Care ──────────────────────────────────────────────
  {
    _id: 'prod-027',
    name: 'GlowUp Vitamin C Brightening Serum 30ml',
    description:
      '15% stabilised Vitamin C + E + ferulic acid serum. Reduces dark spots, evens skin tone, and boosts collagen. Dermatologist-tested, fragrance-free.',
    price: 1399,
    comparePrice: 2499,
    images: [{ url: UNS('1620916566397-28eb17cf2e78'), public_id: 'sr1' }],
    category: { _id: 'cat-beauty', name: 'Beauty & Care' },
    ratings: 4.8,
    numReviews: 1234,
    stock: 88,
    seller: { _id: 'seller-8', name: 'GlowLab Beauty' },
    isActive: true,
    tags: ['serum', 'vitamin c', 'brightening', 'skincare'],
  },
  {
    _id: 'prod-028',
    name: 'ArganGold Hair Repair Treatment Kit',
    description:
      '3-piece Argan Oil hair treatment kit: deep conditioning mask 300ml, leave-in serum 100ml, and heat protectant spray 200ml. For all hair types.',
    price: 1099,
    comparePrice: 1799,
    images: [{ url: UNS('1526045612212-70caf35c14df'), public_id: 'hk1' }],
    category: { _id: 'cat-beauty', name: 'Beauty & Care' },
    ratings: 4.6,
    numReviews: 987,
    stock: 56,
    seller: { _id: 'seller-8', name: 'GlowLab Beauty' },
    isActive: true,
    tags: ['hair care', 'argan oil', 'hair mask', 'treatment'],
  },
  {
    _id: 'prod-029',
    name: 'VelvetMatte Luxury Lip Collection — 6 Shades',
    description:
      'Curated set of 6 velvet matte liquid lipsticks in bestselling nudes, reds, and berries. Lightweight formula with 12-hour wear and aloe-enriched formula.',
    price: 799,
    comparePrice: 1299,
    images: [{ url: UNS('1586495777744-4e6428c4d7d1'), public_id: 'lp1' }],
    category: { _id: 'cat-beauty', name: 'Beauty & Care' },
    ratings: 4.5,
    numReviews: 2345,
    stock: 164,
    seller: { _id: 'seller-8', name: 'GlowLab Beauty' },
    isActive: true,
    tags: ['lipstick', 'matte', 'lip colour', 'makeup'],
  },
  {
    _id: 'prod-030',
    name: 'AquaPure Activated Charcoal Face Mask Kit',
    description:
      'Deep-cleanse face mask kit with activated charcoal clay mask 150g, hydrating sheet masks ×5, and jade roller. Purifies pores and brightens skin.',
    price: 699,
    comparePrice: 1199,
    images: [{ url: UNS('1516975080664-ed2fc6a32937'), public_id: 'fm1' }],
    category: { _id: 'cat-beauty', name: 'Beauty & Care' },
    ratings: 4.7,
    numReviews: 1789,
    stock: 73,
    seller: { _id: 'seller-8', name: 'GlowLab Beauty' },
    isActive: true,
    tags: ['face mask', 'charcoal', 'skincare', 'clay mask'],
  },
];

export function getFilteredDummyProducts(products, filters = {}) {
  let filtered = [...products];
  const { search, category, minPrice, maxPrice, rating, inStock, sort, page = 1, limit = 12 } = filters;

  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags?.some((t) => t.toLowerCase().includes(q))
    );
  }
  if (category) filtered = filtered.filter((p) => p.category._id === category);
  if (minPrice) filtered = filtered.filter((p) => p.price >= Number(minPrice));
  if (maxPrice) filtered = filtered.filter((p) => p.price <= Number(maxPrice));
  if (rating && Number(rating) > 0) filtered = filtered.filter((p) => p.ratings >= Number(rating));
  if (inStock === true || inStock === 'true') filtered = filtered.filter((p) => p.stock > 0);

  switch (sort) {
    case 'price_asc': filtered.sort((a, b) => a.price - b.price); break;
    case 'price_desc': filtered.sort((a, b) => b.price - a.price); break;
    case 'rating': filtered.sort((a, b) => b.ratings - a.ratings); break;
    case 'popular': filtered.sort((a, b) => b.numReviews - a.numReviews); break;
    default: break;
  }

  const total = filtered.length;
  const pages = Math.ceil(total / limit);
  const start = (page - 1) * Number(limit);

  return {
    products: filtered.slice(start, start + Number(limit)),
    pagination: { total, page: Number(page), pages, limit: Number(limit) },
  };
}
