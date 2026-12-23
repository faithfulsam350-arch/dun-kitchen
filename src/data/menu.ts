import jollof from '../assets/images/jollof.webp'
import friedRiceFish from '../assets/images/fried-rice-fish.webp'
import egusi from '../assets/images/egusi.webp'
import efoRiro from '../assets/images/efo-riro.webp'
import suya from '../assets/images/suya.webp'
import asun from '../assets/images/asun.webp'
import dodo from '../assets/images/dodo.webp'
import platter from '../assets/images/dodo-suya-platter.webp'
import spread from '../assets/images/sunday-spread.webp'
import office from '../assets/images/office-pack.webp'

export const CATEGORIES = ['Rice', 'Swallow', 'Proteins', 'Platters', 'Meal Packages'] as const
export type Category = (typeof CATEGORIES)[number]
export type Option = { label: string; price: number }

export type Dish = {
  id: string
  name: string
  category: Category
  img: string
  price: number
  short: string
  long: string
  includes: string[]
  prep: [number, number]
  prepText: string
  bestseller?: boolean
  portions: Option[]
  addOns: Option[]
}

const categoryOptions: Record<Category, { portions: Option[]; addOns: Option[] }> = {
  Rice: {
    portions: [{ label: 'Regular', price: 0 }, { label: 'Large', price: 1500 }, { label: 'To share', price: 4500 }],
    addOns: [{ label: 'Extra chicken', price: 1500 }, { label: 'Fried plantain', price: 800 }, { label: 'Pepper sauce', price: 300 }, { label: 'Moi moi', price: 900 }],
  },
  Swallow: {
    portions: [{ label: 'Regular', price: 0 }, { label: 'Large', price: 1500 }],
    addOns: [{ label: 'Extra meat', price: 1200 }, { label: 'Extra swallow', price: 700 }, { label: 'Ponmo', price: 500 }],
  },
  Proteins: {
    portions: [{ label: 'Regular', price: 0 }, { label: 'Large', price: 1500 }],
    addOns: [{ label: 'Fried plantain', price: 800 }, { label: 'Extra yaji', price: 200 }, { label: 'Pepper sauce', price: 300 }],
  },
  Platters: {
    portions: [{ label: 'Regular', price: 0 }, { label: 'Large', price: 2000 }],
    addOns: [{ label: 'Extra plantain', price: 800 }, { label: 'Pepper sauce', price: 300 }, { label: 'Extra skewers', price: 1500 }],
  },
  'Meal Packages': {
    portions: [{ label: 'Regular', price: 0 }],
    addOns: [],
  },
}

type Seed = Omit<Dish, 'portions' | 'addOns'> & Partial<Pick<Dish, 'portions' | 'addOns'>>

const seeds: Seed[] = [
  { id: 'party-jollof-and-chicken', name: 'Party Jollof & Chicken', category: 'Rice', img: jollof, price: 4500, bestseller: true, prep: [30, 40], prepText: '30–40 minutes',
    short: 'Smoky, slow-cooked rice with glazed chicken.',
    long: 'Long-grain rice cooked low and slow in a smoky tomato and pepper base, served with chicken grilled over charcoal and finished with a sticky glaze. The one people come back for.',
    includes: ['Party jollof rice', 'Grilled chicken', 'Fried plantain', 'Pepper sauce'] },
  { id: 'fried-rice-and-grilled-fish', name: 'Fried Rice & Grilled Fish', category: 'Rice', img: friedRiceFish, price: 5200, prep: [30, 40], prepText: '30–40 minutes',
    short: 'Veg-flecked fried rice with a whole grilled tilapia.',
    long: 'Fluffy fried rice with carrots, peas and peppers, served with a whole tilapia grilled until the skin crackles.',
    includes: ['Fried rice', 'Whole grilled tilapia', 'Pepper and onion garnish'] },
  { id: 'egusi-stew', name: 'Egusi Stew', category: 'Swallow', img: egusi, price: 5000, prep: [35, 45], prepText: '35–45 minutes',
    short: 'Rich ground melon seed stew with greens, ready for swallow.',
    long: 'Ground melon seeds simmered in palm oil with leafy greens, beef and ponmo. Thick, rich and made for a proper ball of pounded yam.',
    includes: ['Egusi stew', 'Beef and ponmo', 'Pounded yam'] },
  { id: 'efo-riro', name: 'Efo Riro', category: 'Swallow', img: efoRiro, price: 4800, prep: [35, 45], prepText: '35–45 minutes',
    short: 'Peppery spinach stew, slow-simmered.',
    long: 'Spinach and pepper stew simmered with locust beans, assorted meat and a little palm oil, served with eba.',
    includes: ['Efo riro', 'Assorted meat', 'Eba'] },
  { id: 'peppered-suya', name: 'Peppered Suya', category: 'Proteins', img: suya, price: 3500, bestseller: true, prep: [25, 35], prepText: '25–35 minutes',
    short: 'Thin-sliced grilled beef, yaji spice, onions and tomato.',
    long: 'Thin-sliced beef rubbed in yaji spice, grilled on skewers and served with raw onion and tomato.',
    includes: ['Beef suya skewers', 'Yaji spice', 'Onion and tomato'] },
  { id: 'spicy-asun', name: 'Spicy Asun', category: 'Proteins', img: asun, price: 4000, prep: [30, 40], prepText: '30–40 minutes',
    short: 'Fire-grilled goat, peppered and chopped small.',
    long: 'Goat meat grilled, chopped small and tossed in a fiery pepper sauce with onions and bell peppers.',
    includes: ['Grilled goat meat', 'Pepper sauce', 'Onions and bell peppers'] },
  { id: 'sweet-dodo', name: 'Sweet Dodo', category: 'Platters', img: dodo, price: 1800, bestseller: true, prep: [15, 20], prepText: '15–20 minutes',
    short: 'Ripe plantain, fried until the edges caramelise.',
    long: 'Ripe plantain sliced and fried until the edges caramelise. Sweet, a little salty, and gone fast.',
    includes: ['Fried ripe plantain'] },
  { id: 'dodo-and-suya-platter', name: 'Dodo & Suya Platter', category: 'Platters', img: platter, price: 5500, prep: [30, 40], prepText: '30–40 minutes',
    short: 'Plantain and suya, built for sharing.',
    long: 'Fried plantain and suya skewers on one board, with onion and tomato. Built for sharing.',
    includes: ['Fried plantain', 'Suya skewers', 'Onion and tomato'] },
  { id: 'the-sunday-spread', name: 'The Sunday Spread', category: 'Meal Packages', img: spread, price: 18000, prep: [60, 60], prepText: 'about an hour (pre-order)',
    short: 'Jollof, suya and dodo for the table.',
    long: 'Our table-feeding package: smoky party jollof, suya skewers and fried plantain, packed to travel.',
    includes: ['Party jollof', 'Suya skewers', 'Fried plantain', 'Pepper sauce'],
    portions: [{ label: 'Serves 4', price: 0 }, { label: 'Serves 8', price: 17000 }],
    addOns: [{ label: 'Extra plantain', price: 800 }, { label: 'Extra jollof', price: 2500 }, { label: 'Soft drinks (4)', price: 2000 }] },
  { id: 'office-lunch-pack', name: 'Office Lunch Pack', category: 'Meal Packages', img: office, price: 4200, prep: [60, 60], prepText: 'about an hour (pre-order)',
    short: 'Individual boxed meals for a team.',
    long: 'Individually boxed meals of jollof rice, grilled chicken, plantain and pepper sauce. Easy to hand out at the office.',
    includes: ['Party jollof', 'Grilled chicken', 'Fried plantain', 'Pepper sauce'],
    portions: [{ label: '1 box', price: 0 }, { label: '5 boxes', price: 16800 }, { label: '10 boxes', price: 37800 }],
    addOns: [{ label: 'Soft drinks', price: 500 }, { label: 'Extra pepper sauce', price: 300 }] },
]

export const DISHES: Dish[] = seeds.map((s) => ({
  ...s,
  portions: s.portions ?? categoryOptions[s.category].portions,
  addOns: s.addOns ?? categoryOptions[s.category].addOns,
}))

export const getDish = (id: string) => DISHES.find((d) => d.id === id)

export function unitPrice(dish: Dish, portion: string, addOns: string[]) {
  const p = dish.portions.find((x) => x.label === portion)?.price ?? 0
  const a = dish.addOns.filter((x) => addOns.includes(x.label)).reduce((t, x) => t + x.price, 0)
  return dish.price + p + a
}
