// Local product dataset. Photos live in public/images/<id>.jpg (run `npm run images`).
// Replace any file with your own photo using the same name.

export const CATEGORIES = ['Apparel', 'Footwear', 'Tech & Gear', 'Accessories'];

const products = [
  // Electronics
  {
    id: 1,
    name: 'Rudra Studio Wireless Headphones',
    category: 'Tech & Gear',
    price: 5499,
    originalPrice: 6999,
    rating: 4.6,
    reviews: 412,
    createdAt: '2026-09-18',
    image: '/images/1.jpg',
    description:
      'Over-ear headphones with 40 hours of battery life, soft memory-foam cushions and active noise cancellation for commutes and long work sessions.',
  },
  {
    id: 2,
    name: 'Forge Mechanical Keyboard',
    category: 'Tech & Gear',
    price: 4299,
    rating: 4.7,
    reviews: 268,
    createdAt: '2026-10-22',
    image: '/images/2.jpg',
    description:
      'Compact 75% layout with hot-swappable tactile switches, PBT keycaps and a USB-C cable. Works with Windows, macOS and Linux.',
  },
  {
    id: 3,
    name: 'Precision Wireless Mouse',
    category: 'Tech & Gear',
    price: 1299,
    originalPrice: 1599,
    rating: 4.3,
    reviews: 530,
    createdAt: '2026-06-02',
    image: '/images/3.jpg',
    description:
      'Quiet-click mouse with an ergonomic shape, adjustable DPI and a single AA battery that lasts up to a year.',
  },
  {
    id: 4,
    name: 'Trail Bluetooth Speaker',
    category: 'Tech & Gear',
    price: 2799,
    originalPrice: 3499,
    rating: 4.4,
    reviews: 351,
    createdAt: '2026-08-11',
    image: '/images/4.jpg',
    description:
      'Water-resistant speaker with clear mids, 12 hours of playback and a built-in strap for carrying outdoors.',
  },
  {
    id: 5,
    name: 'Command Aluminium Laptop Stand',
    category: 'Tech & Gear',
    price: 1899,
    rating: 4.5,
    reviews: 187,
    createdAt: '2026-11-04',
    image: '/images/5.jpg',
    description:
      'Foldable stand that raises your screen to eye level and improves airflow. Fits laptops from 11 to 16 inches.',
  },

  // Fashion
  {
    id: 6,
    name: 'Warrior Heavyweight Cotton Tee',
    category: 'Apparel',
    price: 899,
    rating: 4.5,
    reviews: 693,
    createdAt: '2026-05-14',
    image: '/images/6.jpg',
    description:
      'Midweight 180 GSM tee in GOTS-certified organic cotton. Regular fit, tubular body and a ribbed neck that keeps its shape.',
  },
  {
    id: 7,
    name: 'Heritage Linen Shirt',
    category: 'Apparel',
    price: 1799,
    originalPrice: 2299,
    rating: 4.4,
    reviews: 244,
    createdAt: '2026-10-05',
    image: '/images/7.jpg',
    description:
      'Breathable linen shirt with a relaxed collar and horn-effect buttons. Softens with every wash and suits warm weather.',
  },
  {
    id: 8,
    name: 'Fort Canvas Sneakers',
    category: 'Footwear',
    price: 2499,
    rating: 4.2,
    reviews: 378,
    createdAt: '2026-07-19',
    image: '/images/8.jpg',
    description:
      'Vulcanised sole, cushioned insole and a washable cotton canvas upper. A plain everyday sneaker that goes with most outfits.',
  },
  {
    id: 9,
    name: 'Rugged Merino Crewneck',
    category: 'Apparel',
    price: 3299,
    originalPrice: 3999,
    rating: 4.8,
    reviews: 156,
    createdAt: '2026-11-12',
    image: '/images/9.jpg',
    description:
      'Fine-gauge merino knit that regulates temperature and resists odour. Layer it under a jacket or wear it alone.',
  },
  {
    id: 10,
    name: 'Classic Straight-Fit Chinos',
    category: 'Apparel',
    price: 1999,
    rating: 4.3,
    reviews: 301,
    createdAt: '2026-08-30',
    image: '/images/10.jpg',
    description:
      'Stretch cotton twill chinos with a mid rise and straight leg. Smart enough for the office, comfortable enough for travel.',
  },

  // Home & Living
  {
    id: 11,
    name: 'Blackstone Insulated Travel Flask',
    category: 'Tech & Gear',
    price: 1199,
    rating: 4.6,
    reviews: 422,
    createdAt: '2026-07-07',
    image: '/images/11.jpg',
    description:
      'Double-wall insulated stainless-steel flask for daily commutes, training sessions and long road trips.',
  },
  {
    id: 12,
    name: 'Sandalwood Beard & Body Grooming Set',
    category: 'Accessories',
    price: 799,
    originalPrice: 999,
    rating: 4.5,
    reviews: 509,
    createdAt: '2026-10-15',
    image: '/images/12.jpg',
    description:
      'A practical grooming set with a warm sandalwood profile, designed for a clean, confident daily routine.',
  },
  {
    id: 13,
    name: 'Expedition Utility Overshirt',
    category: 'Apparel',
    price: 2199,
    rating: 4.4,
    reviews: 133,
    createdAt: '2026-09-25',
    image: '/images/13.jpg',
    description:
      'A hard-wearing overshirt with a relaxed fit, built for layering and everyday movement.',
  },
  {
    id: 14,
    name: 'Temple-Form Desk Lamp',
    category: 'Tech & Gear',
    price: 3499,
    originalPrice: 4299,
    rating: 4.7,
    reviews: 98,
    createdAt: '2026-11-18',
    image: '/images/14.jpg',
    description:
      'A sculptural desk light with a warm, focused glow and a dark, understated finish.',
  },
  {
    id: 15,
    name: 'Canvas Gear Organiser',
    category: 'Accessories',
    price: 1499,
    rating: 4.2,
    reviews: 174,
    createdAt: '2026-06-21',
    image: '/images/15.jpg',
    description:
      'A compact canvas organiser for keeping everyday carry essentials, cables and travel gear in order.',
  },

  // Accessories
  {
    id: 16,
    name: 'Fieldcraft Canvas Daypack',
    category: 'Accessories',
    price: 2999,
    originalPrice: 3799,
    rating: 4.6,
    reviews: 337,
    createdAt: '2026-09-02',
    image: '/images/16.jpg',
    description:
      'Water-repellent waxed canvas backpack with a padded 15-inch laptop sleeve, a front zip pocket and adjustable straps.',
  },
  {
    id: 17,
    name: 'Full-Grain Leather Wallet',
    category: 'Accessories',
    price: 1299,
    rating: 4.5,
    reviews: 465,
    createdAt: '2026-04-28',
    image: '/images/17.jpg',
    description:
      'Slim full-grain leather wallet with four card slots and a centre pocket for folded notes. Develops a patina with use.',
  },
  {
    id: 18,
    name: 'Aviator Polarised Sunglasses',
    category: 'Accessories',
    price: 1799,
    rating: 4.3,
    reviews: 289,
    createdAt: '2026-05-30',
    image: '/images/18.jpg',
    description:
      'Lightweight acetate frames with UV400 polarised lenses that cut glare while driving or walking.',
  },
  {
    id: 19,
    name: 'Kaal Minimal Analog Watch',
    category: 'Accessories',
    price: 3999,
    originalPrice: 4999,
    rating: 4.6,
    reviews: 221,
    createdAt: '2026-10-29',
    image: '/images/19.jpg',
    description:
      '38 mm stainless steel case, sapphire-coated glass and a quartz movement on a soft leather strap. Water resistant to 30 m.',
  },
  {
    id: 20,
    name: 'Ribbed Wool Watch Cap',
    category: 'Accessories',
    price: 699,
    rating: 4.4,
    reviews: 312,
    createdAt: '2026-11-08',
    image: '/images/20.jpg',
    description:
      'Warm ribbed beanie knitted from a wool blend. Stretches to fit most head sizes and holds its shape after washing.',
  },
];

export const PRICE_CEILING = Math.ceil(Math.max(...products.map((p) => p.price)) / 500) * 500;

export default products;
