export const CURRENCY_SYMBOL = '₹';

export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
  weight: string;
  tag: string;
  rating: string;
  reviews: number;
  colors: string[];
};

const productSeeds: Array<Pick<Product, 'name' | 'category' | 'price' | 'image' | 'description'>> = [
  {name:'Adventure Camping Tent',category:'Camping Gear',price:7499,image:'/images/products/adventure-camping-tent.jpg.jpeg',description:'A weather-ready shelter with a roomy interior and fast, simple setup.'},
  {name:'Waterproof Sleeping Bag',category:'Camping Gear',price:2999,image:'/images/products/waterproof-sleeping-bag.jpg.jpeg',description:'A warm, water-resistant sleeping bag for comfortable nights outdoors.'},
  {name:'Inflatable Sleeping Mat',category:'Camping Gear',price:1999,image:'/images/products/inflatable-sleeping-mat.jpg.jpeg',description:'A cushioned, insulated mat that inflates quickly and packs small.'},
  {name:'LED Camping Lantern',category:'Camping Gear',price:999,image:'/images/products/led-camping-lantern.jpg.jpeg',description:'A rechargeable lantern with dependable light for evenings at camp.'},
  {name:'Portable Gas Camping Stove',category:'Camping Gear',price:1799,image:'/images/products/portable-gas-camping-stove.jpg.jpeg',description:'A compact gas stove with stable support and easy flame control.'},
  {name:'Portable Air Compressor',category:'Off-Road Accessories',price:3499,image:'/images/products/portable-air-compressor.jpg.jpeg',description:'A compact tire inflator designed for trail-side pressure adjustments.'},
  {name:'Recovery Traction Boards',category:'Off-Road Accessories',price:5999,image:'/images/products/recovery-traction-boards.jpg.jpeg',description:'High-grip recovery boards help tires find traction on loose terrain.'},
  {name:'Recovery Tow Rope Kit',category:'Off-Road Accessories',price:2799,image:'/images/products/recovery-tow-rope-kit.jpg.jpeg',description:'A durable recovery rope kit for demanding off-road situations.'},
  {name:'Portable Jump Starter',category:'Off-Road Accessories',price:4499,image:'/images/products/portable-jump-starter.jpg.jpeg',description:'A compact jump starter keeps a reserve of power close at hand.'},
  {name:'Portable Tyre Deflator',category:'Off-Road Accessories',price:1899,image:'/images/products/portable-tyre-deflator.jpg.jpeg',description:'A simple deflator helps set tire pressure for changing terrain.'},
  {name:'40L Trekking Backpack',category:'Hiking & Trekking Gear',price:3999,image:'/images/products/40l-trekking-backpack.jpg.jpeg',description:'A balanced 40-liter pack with organized storage for day-long routes.'},
  {name:'Insulated Water Bottle',category:'Hiking & Trekking Gear',price:1299,image:'/images/products/insulated-water-bottle.jpg.jpeg',description:'Double-wall insulation keeps drinks at a comfortable temperature.'},
  {name:'Rechargeable Headlamp',category:'Hiking & Trekking Gear',price:1199,image:'/images/products/rechargeable-headlamp.jpg.jpeg',description:'A rechargeable hands-free light for early starts and late returns.'},
  {name:'Waterproof Hiking Boots',category:'Hiking & Trekking Gear',price:4999,image:'/images/products/waterproof-hiking-boots.jpg.png',description:'Supportive waterproof boots offer confident grip on rough trails.'},
  {name:'Lightweight Rain Jacket',category:'Hiking & Trekking Gear',price:2499,image:'/images/products/lightweight-rain-jacket.jpg.png',description:'A packable rain shell adds breathable protection from sudden showers.'},
  {name:'First Aid Emergency Kit',category:'Survival & Outdoor Equipment',price:1499,image:'/images/products/first-aid-emergency-kit.jpg.png',description:'A trail-ready first aid kit organizes supplies for common emergencies.'},
  {name:'Portable Water Filter',category:'Survival & Outdoor Equipment',price:2299,image:'/images/products/portable-water-filter.jpg.png',description:'A compact water filter helps make backcountry water safer to drink.'},
  {name:'Multi-Tool Kit',category:'Survival & Outdoor Equipment',price:1799,image:'/images/products/multi-tool-kit.jpg.png',description:'A versatile pocket tool keeps useful functions ready in the field.'},
  {name:'Emergency Thermal Blanket',category:'Survival & Outdoor Equipment',price:299,image:'/images/products/emergency-thermal-blanket.jpg.png',description:'A compact reflective blanket helps retain warmth in an emergency.'},
  {name:'Solar Camping Charger',category:'Survival & Outdoor Equipment',price:1999,image:'/images/products/solar-camping-charger.jpg.png',description:'A foldable solar panel recharges small devices in sunny conditions.'},
];

const slugify = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const products: Product[] = productSeeds.map((seed) => ({
  ...seed,
  id: slugify(seed.name),
  weight: 'Field ready',
  tag: seed.category,
  rating: '—',
  reviews: 0,
  colors: ['Alpine Evergreen'],
}));

export const money = (amount: number) => `${CURRENCY_SYMBOL}${amount.toLocaleString('en-IN', {maximumFractionDigits: 2})}`;
