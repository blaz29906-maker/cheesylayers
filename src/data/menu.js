/**
 * CHEESY LAYERS PIZZA — Complete Menu Data
 * All prices in PKR (Pakistani Rupees)
 * Items marked with "VERIFY" need confirmation from original menu photos
 */

export const MENU_CATEGORIES = [
  { key: 'traditional', label: 'Traditional Touch', icon: '🍕' },
  { key: 'signature', label: 'Signature Flavor', icon: '👑' },
  { key: 'appetizer', label: 'Appetizers', icon: '🍟' },
  { key: 'burgers', label: 'Burgers', icon: '🍔' },
  { key: 'pasta', label: 'Pasta', icon: '🍝' },
  { key: 'drinks', label: 'Drinks', icon: '🥤' },
];

export const MENU_DATA = {
  traditional: {
    title: 'Traditional Touch',
    description: 'Classic flavors with a Cheesy Layers twist',
    items: [
      {
        id: 'trad-1',
        name: 'Cheesy Tikka Pizza',
        category: 'Traditional Touch',
        description: 'Classic tikka-spiced chicken with loaded mozzarella cheese',
        sizes: [
          { label: 'S', price: 500 },
          { label: 'M', price: 900 },
          { label: 'L', price: 1400 },
          { label: 'XL', price: 1950 },
        ],
        image: '/menu-assets/12_cheesy_tikka_pizza.png',
        tags: [],
      },
      {
        id: 'trad-2',
        name: 'Fiesta Fajita Pizza',
        category: 'Traditional Touch',
        description: 'Bold fajita flavors with bell peppers and seasoned chicken',
        sizes: [
          { label: 'S', price: 500 },
          { label: 'M', price: 900 },
          { label: 'L', price: 1400 },
          { label: 'XL', price: 1950 },
        ],
        image: '/menu-assets/13_fiesta_fajita_pizza.png',
        tags: [],
      },
      {
        id: 'trad-3',
        name: 'Supreme Chicken Deluxe',
        category: 'Traditional Touch',
        description: 'Loaded with premium chicken, olives, mushrooms and cheese',
        sizes: [
          { label: 'S', price: 500 },
          { label: 'M', price: 900 },
          { label: 'L', price: 1400 },
          { label: 'XL', price: 1950 },
        ],
        image: '/menu-assets/14_supreme_chicken_deluxe_pizza.png',
        tags: ['popular'],
      },
      {
        id: 'trad-4',
        name: 'Tandoori Flame Pizza',
        category: 'Traditional Touch',
        description: 'Smoky tandoori chicken with a fiery blend of spices',
        sizes: [
          { label: 'S', price: 500 },
          { label: 'M', price: 900 },
          { label: 'L', price: 1400 },
          { label: 'XL', price: 1950 },
        ],
        image: '/menu-assets/15_tandoori_flame_pizza.png',
        tags: [],
      },
      {
        id: 'trad-5',
        name: 'Garden Fresh Delight',
        category: 'Traditional Touch',
        description: 'A fresh veggie mix with mushrooms, peppers and onions',
        sizes: [
          { label: 'S', price: 500 },
          { label: 'M', price: 900 },
          { label: 'L', price: 1400 },
          { label: 'XL', price: 1950 },
        ],
        image: '/menu-assets/16_garden_fresh_delight_pizza.png',
        tags: [],
      },
      {
        id: 'trad-6',
        name: 'Peri Peri Touch',
        category: 'Traditional Touch',
        description: 'Spicy peri peri sauce with grilled chicken and herbs',
        sizes: [
          { label: 'S', price: 500 },
          { label: 'M', price: 900 },
          { label: 'L', price: 1400 },
          { label: 'XL', price: 1950 },
        ],
        image: '/menu-assets/17_peri_peri_touch_pizza.png',
        tags: [],
      },
    ],
  },

  signature: {
    title: 'Signature Flavor',
    description: 'Our premium chef-crafted specialties',
    items: [
      {
        id: 'sig-1',
        name: 'Crown Crust',
        category: 'Signature Flavor',
        description: 'Our premium signature crust, stuffed and crowned with perfection',
        sizes: [
          { label: 'M', price: 1400 },
          { label: 'L', price: 1800 },
          { label: 'XL', price: 2300 },
        ],
        image: '/menu-assets/18_crown_crust_pizza.png',
        tags: ['bestseller'],
      },
      {
        id: 'sig-2',
        name: 'Stuff Crust',
        category: 'Signature Flavor',
        description: 'Crust stuffed with kebab, chicken, and melting cheese',
        sizes: [
          { label: 'M', price: 1300 },
          { label: 'L', price: 1700 },
          { label: 'XL', price: 2200 },
        ],
        image: '/menu-assets/19_stuff_crust_pizza.png',
        tags: [],
      },
      {
        id: 'sig-3',
        name: 'Malai Boti',
        category: 'Signature Flavor',
        description: 'Creamy malai boti topping with layers of melted cheese',
        sizes: [
          { label: 'S', price: 550 },
          { label: 'M', price: 1100 },
          { label: 'L', price: 1550 },
          { label: 'XL', price: 2100 },
        ],
        image: '/menu-assets/20_malai_boti_pizza.png',
        tags: [],
      },
      {
        id: 'sig-4',
        name: 'Cheesy Layers Special',
        category: 'Signature Flavor',
        description: 'Our house specialty — extra cheese layers you won\'t forget',
        sizes: [
          { label: 'M', price: 1400 },
          { label: 'L', price: 1800 },
          { label: 'XL', price: null }, // VERIFY: XL price needed
        ],
        image: '/menu-assets/21_cheesy_layers_special_xtreme_pizza.png',
        tags: ['bestseller'],
      },
      {
        id: 'sig-5',
        name: 'Xtreme 4 in One',
        category: 'Signature Flavor',
        description: 'Four bold flavors in one legendary pizza experience',
        sizes: [
          { label: 'One Size', price: 2500 },
        ],
        image: '/menu-assets/21_cheesy_layers_special_xtreme_pizza.png',
        tags: ['bestseller', 'new'],
      },
    ],
  },

  appetizer: {
    title: 'Appetizers',
    description: 'Start your meal with something crunchy',
    items: [
      {
        id: 'app-1',
        name: 'Fries',
        category: 'Appetizer',
        description: 'Golden crispy fries, seasoned to perfection',
        sizes: [
          { label: 'S', price: 200 },
          { label: 'M', price: 300 },
          { label: 'L', price: 400 },
        ],
        image: '/menu-assets/Fries.png',
        tags: [],
      },
      {
        id: 'app-3',
        name: 'Oven Baked Wings',
        category: 'Appetizer',
        description: 'Juicy oven-baked wings served with dipping sauce',
        sizes: [
          { label: '5 pcs', price: 450 },
          { label: '10 pcs', price: 850 },
        ],
        image: '/menu-assets/Oven%20Baked%20Wings.png',
        tags: [],
      },
      {
        id: 'app-4',
        name: 'Loaded Fries',
        category: 'Appetizer',
        description: 'Crispy fries loaded with chicken and cheese sauce',
        sizes: [
          { label: 'S', price: 500 },
          { label: 'M', price: 700 },
          { label: 'L', price: 900 },
        ],
        image: '/menu-assets/Loaded%20Fries.png',
        tags: ['popular'],
      },
      {
        id: 'app-5',
        name: 'Cheesy Layer Rolls',
        category: 'Appetizer',
        description: 'Crunchy rolls filled with cheesy goodness',
        sizes: [
          { label: '5 pcs', price: 500 },
          { label: '10 pcs', price: 1000 },
        ],
        image: '/menu-assets/Cheesy%20Layer%20Rolls.png',
        tags: [],
      },
      {
        id: 'app-6',
        name: 'Chicken Cheese Balls',
        category: 'Appetizer',
        description: 'Crispy cheese balls with chicken filling and dip',
        sizes: [
          { label: '5 pcs', price: 600 },
          { label: '10 pcs', price: 1200 },
        ],
        image: '/menu-assets/Chicken%20Cheese%20Balls.png',
        tags: [],
      },
      {
        id: 'app-7',
        name: 'Nuggets',
        category: 'Appetizer',
        description: 'Crispy chicken nuggets served with dipping sauce',
        sizes: [
          { label: '5 pcs', price: 300 },
          { label: '10 pcs', price: 550 },
        ],
        image: '/menu-assets/Nuggets.png',
        tags: [],
      },
      {
        id: 'app-8',
        name: 'Crispy Wings',
        category: 'Appetizer',
        description: 'Crunchy fried chicken wings served with dipping sauce',
        sizes: [
          { label: '5 pcs', price: 450 },
          { label: '10 pcs', price: 850 },
        ],
        image: '/menu-assets/Crispy%20Wings.png',
        tags: [],
      },
    ],
  },

  burgers: {
    title: 'Burgers',
    description: 'Stacked, sauced, and satisfying',
    items: [
      {
        id: 'burg-1',
        name: 'Patty Burger',
        category: 'Burger',
        description: 'Classic beef patty with fresh lettuce and special sauce',
        sizes: [{ label: '', price: 300 }],
        image: '/menu-assets/Patty%20Burger.png',
        tags: [],
      },
      {
        id: 'burg-2',
        name: 'Zinger Burger',
        category: 'Burger',
        description: 'Crispy zinger fillet with coleslaw and mayo',
        sizes: [{ label: '', price: 400 }],
        image: '/menu-assets/Zinger%20Burger.png',
        tags: ['popular'],
      },
      {
        id: 'burg-3',
        name: 'Crunch Burger',
        category: 'Burger',
        description: 'Crunchy fried chicken fillet with cheese, lettuce and creamy sauce',
        sizes: [{ label: '', price: 400 }],
        image: '/menu-assets/delas.png',
        tags: ['popular'],
      },
      {
        id: 'burg-4',
        name: 'Mc Patty Burger',
        category: 'Burger',
        description: 'Double patty with melted cheese and tangy sauce',
        sizes: [{ label: '', price: 400 }],
        image: '/menu-assets/Mc%20Patty%20Burger.png',
        tags: [],
      },
    ],
  },

  pasta: {
    title: 'Pasta / Oven Baked',
    description: 'Baked to golden perfection',
    items: [
      {
        id: 'pasta-1',
        name: 'Creamy Mushroom Pasta',
        category: 'Pasta',
        description: 'Creamy white sauce pasta with mushrooms and grated cheese',
        sizes: [{ label: '', price: 520 }],
        image: '/menu-assets/pasta%201%20.png',
        tags: [],
      },
      {
        id: 'pasta-2',
        name: 'Red Sauce Pasta',
        category: 'Pasta',
        description: 'Tomato red sauce pasta with herbs, basil and parmesan',
        sizes: [{ label: '', price: 520 }],
        image: '/menu-assets/pasta%202.png',
        tags: [],
      },
      {
        id: 'pasta-3',
        name: 'Chicken Alfredo Pasta',
        category: 'Pasta',
        description: 'Creamy Alfredo pasta with grilled chicken and herbs',
        sizes: [{ label: '', price: 520 }],
        image: '/menu-assets/pasta%203.png',
        tags: [],
      },
      {
        id: 'pasta-4',
        name: 'Cheese Oven Baked Pasta',
        category: 'Pasta',
        description: 'Oven-baked pasta with melted cheese and golden bubbly top',
        sizes: [{ label: '', price: 520 }],
        image: '/menu-assets/pasta%204.png',
        tags: [],
      },
    ],
  },

  drinks: {
    title: 'Drinks',
    description: 'Cold refreshments to complete your meal',
    items: [
      {
        id: 'drink-1',
        name: 'Pepsi',
        category: 'Drinks',
        description: 'Chilled Pepsi bottle in your selected size',
        sizes: [
          { label: '500ml', price: 120, image: '/menu-assets/pepsi%20500ml.png' },
          { label: '1 litre', price: 170, image: '/menu-assets/pepsi%20litre.png' },
          { label: '1.5 litre', price: 220, image: '/menu-assets/pepsi%201.5%20litre.png' },
        ],
        image: '/menu-assets/pepsi%20500ml.png',
        tags: [],
      },
      {
        id: 'drink-2',
        name: 'Sprite',
        category: 'Drinks',
        description: 'Chilled Sprite bottle in your selected size',
        sizes: [
          { label: '500ml', price: 120, image: '/menu-assets/sprite%20500ml.png' },
          { label: '1 litre', price: 170, image: '/menu-assets/sprite%201litre.png' },
          { label: '1.5 litre', price: 220, image: '/menu-assets/sprite%201.5%20litre.png' },
        ],
        image: '/menu-assets/sprite%20500ml.png',
        tags: [],
      },
      {
        id: 'drink-3',
        name: 'Coca Cola',
        category: 'Drinks',
        description: 'Chilled Coca Cola bottle in your selected size',
        sizes: [
          { label: '500ml', price: 120, image: '/menu-assets/coca%20cola%20500ml.png' },
          { label: '1 litre', price: 170, image: '/menu-assets/coca%20cola%201%20litre.png' },
          { label: '1.5 litre', price: 220, image: '/menu-assets/coca%20cola%201.5%20litre.png' },
        ],
        image: '/menu-assets/coca%20cola%20500ml.png',
        tags: [],
      },
      {
        id: 'drink-4',
        name: 'Aquafina Water',
        category: 'Drinks',
        description: 'Chilled bottled mineral water',
        sizes: [
          { label: '1 litre', price: 140, image: '/menu-assets/auafina%20litre.png' },
        ],
        image: '/menu-assets/auafina%20litre.png',
        tags: [],
      },
    ],
  },
};

export const DEALS_DATA = [
  {
    id: 'deal-1',
    name: 'Zinger Burger Deal',
    description: 'Zinger Burger + Fries + Drink — the ultimate combo',
    price: 650,
    image: '/menu-assets/d5.png',
    tag: 'HOT DEAL',
    items: ['Zinger Burger', 'Fries', 'Soft Drink 350ml'],
  },
  {
    id: 'deal-2',
    name: 'Patty Burger Deal',
    description: 'Patty Burger + Fries + Drink — classic and satisfying',
    price: 550,
    image: '/menu-assets/d1.png',
    tag: 'VALUE',
    items: ['Patty Burger', 'Fries', 'Soft Drink 350ml'],
  },
  {
    id: 'deal-3',
    name: 'Cheesy Deal',
    description: 'Pizza + Sides + Drinks — perfect for cheesy cravings',
    price: 1700,
    image: '/menu-assets/d2.png',
    tag: 'POPULAR',
    items: ['Medium Pizza', 'Loaded Fries', 'Soft Drink 1 Ltr'],
  },
  {
    id: 'deal-4',
    name: 'Family Deal 1',
    description: 'Large pizza + appetizers + drinks for the whole family', // VERIFY
    price: 2700,
    image: '/menu-assets/d3.png',
    tag: 'FAMILY',
    items: ['Large Pizza', 'Wings', 'Fries', 'Soft Drink 1.5 Ltr'],
  },
  {
    id: 'deal-5',
    name: 'Family Deal 4',
    description: 'XL pizza + sides + multiple drinks — feeds everyone', // VERIFY
    price: 4000,
    image: '/menu-assets/d4.png',
    tag: 'MEGA',
    items: ['XL Pizza', 'Wings', 'Loaded Fries', '2x Soft Drink 1.5 Ltr'],
  },
];

export const BESTSELLERS = [
  {
    id: 'sig-1',
    name: 'Crown Crust',
    category: 'Signature Flavor',
    priceLabel: 'from Rs 1,400',
    badge: '👑 #1 Seller',
    image: '/menu-assets/18_crown_crust_pizza.png',
  },
  {
    id: 'sig-4',
    name: 'Cheesy Layers Special',
    category: 'Signature Flavor',
    priceLabel: 'from Rs 1,400',
    badge: '🔥 Fan Favorite',
    image: '/menu-assets/21_cheesy_layers_special_xtreme_pizza.png',
  },
  {
    id: 'sig-5',
    name: 'Xtreme 4 in One',
    category: 'Signature Flavor',
    priceLabel: 'Rs 2,500',
    badge: '⭐ Must Try',
    image: '/menu-assets/21_cheesy_layers_special_xtreme_pizza.png',
  },
  {
    id: 'burg-2',
    name: 'Zinger Burger',
    category: 'Burger',
    priceLabel: 'Rs 400',
    badge: '🍔 Top Pick',
    image: '/menu-assets/Zinger%20Burger.png',
  },
  {
    id: 'app-4',
    name: 'Loaded Fries',
    category: 'Appetizer',
    priceLabel: 'Rs 500',
    badge: '🍟 Crowd Fav',
    image: '/menu-assets/Loaded%20Fries.png',
  },
];

/** Helper: get all items flat */
export function getAllItems() {
  const items = [];
  Object.values(MENU_DATA).forEach((cat) => {
    cat.items.forEach((item) => items.push(item));
  });
  return items;
}

/** Helper: find item by id */
export function findItemById(id) {
  for (const cat of Object.values(MENU_DATA)) {
    const found = cat.items.find((item) => item.id === id);
    if (found) return found;
  }
  return null;
}

/** Helper: get popular items */
export function getPopularItems() {
  return getAllItems().filter(
    (item) => item.tags.includes('popular') || item.tags.includes('bestseller')
  );
}
