export interface Product {
  id: string;
  name: string;
  category: 'monitors' | 'laptops' | 'chairs' | 'desks' | 'accessories' | 'phones';
  price: number;
  originalPrice?: number;
  image: string;
  images?: string[];
  brand: string;
  description: string;
  specs: Record<string, string>;
  inStock: boolean;
  featured?: boolean;
  tags?: string[];
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  image: string;
  content: string;
  rating: number;
  product?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export const products: Product[] = [
  // Monitors
  {
    id: 'mon-001',
    name: 'Redmi G34WQ 34" Ultrawide Curved',
    category: 'monitors',
    price: 570000,
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600',
    brand: 'Redmi',
    description: 'Premium 34-inch ultrawide curved gaming monitor with 180Hz refresh rate. Perfect for traders and gamers.',
    specs: {
      'Screen Size': '34 inches',
      'Resolution': '3440 x 1440 (WQHD)',
      'Refresh Rate': '180Hz',
      'Panel Type': 'VA Curved',
      'Response Time': '1ms',
      'Ports': 'HDMI 2.0, DisplayPort 1.4',
    },
    inStock: true,
    featured: true,
    tags: ['ultrawide', 'curved', 'gaming', 'trading'],
  },
  {
    id: 'mon-002',
    name: 'PRISM+ X340 PRO 34" Curved',
    category: 'monitors',
    price: 560000,
    image: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=600',
    brand: 'PRISM+',
    description: '34-inch ultrawide curved monitor with stunning visuals and 144Hz smooth gameplay.',
    specs: {
      'Screen Size': '34 inches',
      'Resolution': '3440 x 1440',
      'Refresh Rate': '144Hz',
      'Panel Type': 'VA Curved',
      'HDR': 'HDR400',
    },
    inStock: true,
    featured: true,
    tags: ['ultrawide', 'curved', 'professional'],
  },
  {
    id: 'mon-003',
    name: 'Samsung Odyssey G9 49" Super Ultrawide',
    category: 'monitors',
    price: 2000000,
    originalPrice: 2300000,
    image: 'https://images.unsplash.com/photo-1616763355548-1b606f439f86?w=600',
    brand: 'Samsung',
    description: 'The ultimate 49-inch super ultrawide curved gaming monitor. Replace dual monitors with one epic display.',
    specs: {
      'Screen Size': '49 inches',
      'Resolution': '5120 x 1440',
      'Refresh Rate': '240Hz',
      'Panel Type': 'QLED VA',
      'Curvature': '1000R',
    },
    inStock: true,
    featured: true,
    tags: ['super-ultrawide', 'curved', 'gaming', 'premium'],
  },
  {
    id: 'mon-004',
    name: 'Samsung T45F 24" Professional',
    category: 'monitors',
    price: 290000,
    image: 'https://images.unsplash.com/photo-1585792180666-f7347c490ee2?w=600',
    brand: 'Samsung',
    description: 'Professional 24-inch IPS monitor perfect for color-accurate work and everyday use.',
    specs: {
      'Screen Size': '24 inches',
      'Resolution': '1920 x 1080',
      'Panel Type': 'IPS',
      'Refresh Rate': '75Hz',
    },
    inStock: true,
    tags: ['professional', 'IPS', 'budget-friendly'],
  },
  {
    id: 'mon-005',
    name: 'Dell P2419H 23.8" Portrait',
    category: 'monitors',
    price: 190000,
    originalPrice: 290000,
    image: 'https://images.unsplash.com/photo-1551645120-d70bfe84c826?w=600',
    brand: 'Dell',
    description: 'Versatile 23.8-inch monitor with rotation support. Perfect for coding and document work.',
    specs: {
      'Screen Size': '23.8 inches',
      'Resolution': '1920 x 1080',
      'Panel Type': 'IPS',
      'Rotation': '90° Pivot',
    },
    inStock: true,
    tags: ['portrait', 'IPS', 'office'],
  },
  // Laptops
  {
    id: 'lap-001',
    name: 'Alienware RTX 5070Ti Gaming',
    category: 'laptops',
    price: 2800000,
    originalPrice: 4400000,
    image: 'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=600',
    brand: 'Alienware',
    description: 'Ultimate gaming laptop with RTX 5070Ti graphics. Dominate every game.',
    specs: {
      'Processor': 'Intel Core i9-14900HX',
      'GPU': 'RTX 5070Ti 16GB',
      'RAM': '32GB DDR5',
      'Storage': '1TB NVMe SSD',
      'Display': '17.3" 240Hz QHD',
    },
    inStock: true,
    featured: true,
    tags: ['gaming', 'RTX', 'premium'],
  },
  {
    id: 'lap-002',
    name: 'Acer Predator Helios Neo 16',
    category: 'laptops',
    price: 2850000,
    image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600',
    brand: 'Acer',
    description: 'Powerful gaming laptop with latest Intel processor and RTX graphics.',
    specs: {
      'Processor': 'Intel Core i9-13900HX',
      'GPU': 'RTX 4080 12GB',
      'RAM': '32GB DDR5',
      'Storage': '1TB SSD',
      'Display': '16" 165Hz WQXGA',
    },
    inStock: true,
    featured: true,
    tags: ['gaming', 'RTX', 'esports'],
  },
  {
    id: 'lap-003',
    name: 'Dell Latitude 5540 Business',
    category: 'laptops',
    price: 355000,
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600',
    brand: 'Dell',
    description: 'Reliable business laptop with excellent battery life and security features.',
    specs: {
      'Processor': 'Intel Core i7-1365U',
      'RAM': '16GB DDR5',
      'Storage': '512GB SSD',
      'Display': '15.6" FHD',
    },
    inStock: true,
    tags: ['business', 'office', 'portable'],
  },
  // Chairs
  {
    id: 'chr-001',
    name: 'Furgle Pro Gaming Chair',
    category: 'chairs',
    price: 235000,
    image: 'https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=600',
    brand: 'Furgle',
    description: 'Premium ergonomic gaming chair with 4D armrests and lumbar support.',
    specs: {
      'Material': 'PU Leather',
      'Armrests': '4D Adjustable',
      'Recline': '90°-165°',
      'Weight Capacity': '150kg',
      'Warranty': '2 Years',
    },
    inStock: true,
    featured: true,
    tags: ['gaming', 'ergonomic', 'premium'],
  },
  {
    id: 'chr-002',
    name: 'Executive Boss Chair',
    category: 'chairs',
    price: 185000,
    image: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=600',
    brand: 'Samtop',
    description: 'Luxury executive office chair with premium leather and comfort padding.',
    specs: {
      'Material': 'Genuine Leather',
      'Armrests': 'Fixed Padded',
      'Recline': 'Yes',
      'Weight Capacity': '130kg',
    },
    inStock: true,
    tags: ['executive', 'office', 'leather'],
  },
  // Desks
  {
    id: 'dsk-001',
    name: 'Electric Sit-Stand Desk 1.6m RGB',
    category: 'desks',
    price: 450000,
    originalPrice: 550000,
    image: 'https://images.unsplash.com/photo-1593062096033-9a26b09da705?w=600',
    brand: 'Samtop',
    description: 'Electric height-adjustable standing desk with RGB lighting and memory presets.',
    specs: {
      'Size': '160cm x 70cm',
      'Height Range': '72cm - 120cm',
      'Motor': 'Dual Electric',
      'Memory': '4 Presets',
      'Features': 'RGB Lighting, USB Ports',
    },
    inStock: true,
    featured: true,
    tags: ['standing', 'electric', 'RGB'],
  },
  {
    id: 'dsk-002',
    name: 'Gaming Desk with Drawers 1.2m',
    category: 'desks',
    price: 175000,
    image: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=600',
    brand: 'Samtop',
    description: 'Compact gaming desk with built-in storage drawers and cable management.',
    specs: {
      'Size': '120cm x 60cm',
      'Material': 'Steel Frame, MDF Top',
      'Storage': '2 Drawers',
      'Features': 'Cable Management, Cup Holder',
    },
    inStock: true,
    tags: ['gaming', 'compact', 'storage'],
  },
  // Accessories
  {
    id: 'acc-001',
    name: 'Monitor Arm Triple Mount',
    category: 'accessories',
    price: 120000,
    image: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=600',
    brand: 'Samtop',
    description: 'Heavy-duty triple monitor arm for the ultimate multi-screen setup.',
    specs: {
      'Monitors': 'Up to 3 x 27"',
      'Mount Type': 'Desk Clamp / Grommet',
      'VESA': '75x75, 100x100',
      'Rotation': '360°',
    },
    inStock: true,
    tags: ['mount', 'multi-monitor', 'ergonomic'],
  },
  {
    id: 'acc-002',
    name: 'Mechanical Gaming Keyboard RGB',
    category: 'accessories',
    price: 95000,
    image: 'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=600',
    brand: 'Samtop',
    description: 'Premium mechanical keyboard with hot-swappable switches and RGB backlight.',
    specs: {
      'Switches': 'Gateron Red (Hot-swappable)',
      'Layout': 'Full Size',
      'Backlight': 'Per-key RGB',
      'Connection': 'USB-C, Wireless',
    },
    inStock: true,
    tags: ['keyboard', 'mechanical', 'RGB'],
  },
  {
    id: 'acc-003',
    name: 'Candlestick Trading Desk Mat',
    category: 'accessories',
    price: 25000,
    image: 'https://images.unsplash.com/photo-1616400619175-5beda3a17896?w=600',
    brand: 'Samtop',
    description: 'Premium desk mat with candlestick chart pattern. Perfect for traders.',
    specs: {
      'Size': '90cm x 40cm',
      'Material': 'Premium Rubber Base',
      'Surface': 'Smooth Cloth',
      'Thickness': '4mm',
    },
    inStock: true,
    tags: ['desk-mat', 'trading', 'ergonomic'],
  },
  // Phones
  {
    id: 'phn-001',
    name: 'Google Pixel 9 Pro Fold',
    category: 'phones',
    price: 1350000,
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600',
    brand: 'Google',
    description: 'Revolutionary foldable phone with advanced AI features and premium camera.',
    specs: {
      'Display': '8" Foldable OLED',
      'Processor': 'Tensor G4',
      'RAM': '16GB',
      'Storage': '512GB',
      'Camera': '48MP Triple',
    },
    inStock: true,
    featured: true,
    tags: ['foldable', 'AI', 'premium'],
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Adebayo Johnson',
    role: 'Crypto Trader',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
    content: 'My triple monitor setup from Samtop transformed my trading game. The ultrawide curved displays give me complete market visibility. Best investment ever!',
    rating: 5,
    product: 'Multi-Monitor Trading Setup',
  },
  {
    id: 't2',
    name: 'Chioma Okafor',
    role: 'Graphics Designer',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200',
    content: 'The color accuracy on my new PRISM+ monitor is incredible. Samtop delivered within 24 hours to Lagos. Highly recommended for creatives!',
    rating: 5,
    product: 'PRISM+ X340 PRO',
  },
  {
    id: 't3',
    name: 'Emmanuel Ade',
    role: 'Pro Gamer',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200',
    content: 'Got my Alienware laptop and gaming chair from Samtop. The setup process was smooth, and their after-sales support is top-notch.',
    rating: 5,
    product: 'Alienware Gaming Laptop',
  },
  {
    id: 't4',
    name: 'Fatima Ibrahim',
    role: 'Video Editor',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200',
    content: 'The Samsung Odyssey G9 is a game-changer for video editing. One screen that replaces two monitors. Samtop made the whole process easy.',
    rating: 5,
    product: 'Samsung Odyssey G9',
  },
];

export const faqItems: FAQItem[] = [
  {
    question: 'How do I place an order?',
    answer: 'Simply browse our products, add items to your cart, and click checkout. You can also chat with us directly on WhatsApp at +234 704 033 9641 to place orders.',
    category: 'orders',
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept bank transfers, Paystack (cards), and pay-on-delivery for orders within Lagos and Akure. For other locations, payment is required before shipping.',
    category: 'payment',
  },
  {
    question: 'How long does delivery take?',
    answer: 'Lagos and Akure: Same-day or next-day delivery. Other states: 2-5 business days depending on location. All items are carefully packaged for safe transit.',
    category: 'delivery',
  },
  {
    question: 'Do you offer warranty on products?',
    answer: 'Yes! All our products come with manufacturer warranty ranging from 6 months to 2 years depending on the item. We also offer extended warranty options.',
    category: 'warranty',
  },
  {
    question: 'Can I return or exchange a product?',
    answer: 'We offer a 7-day return policy for unopened items and exchange for defective products. Please contact us within 24 hours of delivery if you notice any issues.',
    category: 'returns',
  },
  {
    question: 'Do you offer installation services?',
    answer: 'Yes! For Lagos customers, we offer free installation for orders above ₦500,000. This includes monitor mounting, desk assembly, and cable management.',
    category: 'services',
  },
  {
    question: 'Can I build a custom package?',
    answer: 'Absolutely! Use our Custom Package Builder to select your preferred monitors, chairs, desks, and accessories. You can also chat with us for personalized recommendations.',
    category: 'packages',
  },
  {
    question: 'Are your products brand new or used?',
    answer: 'We sell both brand new and UK-used (refurbished) products. All listings clearly indicate the condition. Our UK-used items are thoroughly tested and graded.',
    category: 'products',
  },
];

export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
};
