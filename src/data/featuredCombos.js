import { findItemById } from './menu';

const COMBO_BLUEPRINTS = [
  {
    id: 'combo-solo-burger-bite',
    label: 'value combo',
    title: 'Solo Burger Bite',
    image: '/Solo Burger Bite.png',
    imageStyle: { scale: 1.25, x: 2, y: 2 },
    description: 'A quick everyday burger combo with fries and a chilled drink.',
    supportLine: '3 items included',
    accentStyle: 'soft',
    placeholderImage: '',
    ctaLabel: 'Order Now',
    items: [
      { itemId: 'burg-1', displayName: 'Patty Burger' },
      { itemId: 'app-1', displayName: 'Regular Fries' },
      { itemId: 'drink-1', displayName: '350 ml Drink' },
    ],
  },
  {
    id: 'combo-zinger-crunch',
    label: 'favorite combo',
    title: 'Zinger Crunch Combo',
    image: '/Zinger Crunch Combo.png',
    imageStyle: { scale: 1.25, x: 2, y: 2 },
    description: 'Crispy zinger, classic fries, and a cold drink.',
    supportLine: '3 items included',
    accentStyle: 'accent',
    placeholderImage: '',
    ctaLabel: 'Order Now',
    items: [
      { itemId: 'burg-2', displayName: 'Zinger Burger' },
      { itemId: 'app-1', displayName: 'Regular Fries' },
      { itemId: 'drink-1', displayName: '350 ml Drink' },
    ],
  },
  {
    id: 'combo-cheesy-roll-snack',
    label: 'snack combo',
    title: 'Cheesy Roll Snack',
    image: '/Cheesy Roll Snack.png',
    imageStyle: { scale: 1.3, x: 0, y: 5 },
    description: 'A cheesy snack combo built for quick bites.',
    supportLine: '3 items included',
    accentStyle: 'cream',
    placeholderImage: '',
    ctaLabel: 'Order Now',
    items: [
      { itemId: 'app-5', displayName: 'Cheesy Layer Rolls' },
      { itemId: 'app-1', displayName: 'Regular Fries' },
      { itemId: 'drink-1', displayName: '350 ml Drink' },
    ],
  },
  {
    id: 'combo-loaded-fries-box',
    label: 'loaded combo',
    title: 'Loaded Fries Box',
    image: '/Loaded Fries Box.png',
    imageStyle: { scale: 1.25, x: 0, y: 5 },
    description: 'Loaded fries, crispy nuggets, and a cold drink.',
    supportLine: '3 items included',
    accentStyle: 'accent',
    placeholderImage: '',
    ctaLabel: 'Order Now',
    items: [
      { itemId: 'app-4', displayName: 'Loaded Fries' },
      { itemId: 'app-7', sizeLabel: '5 pcs', displayName: 'Nuggets 5 pcs' },
      { itemId: 'drink-1', displayName: '350 ml Drink' },
    ],
  },
  {
    id: 'combo-pasta-comfort',
    label: 'comfort combo',
    title: 'Pasta Comfort Combo',
    image: '/Pasta Comfort Combo.png',
    imageStyle: { scale: 1.25, x: 0, y: 5 },
    description: 'Baked pasta, cheesy bites, and a cold drink.',
    supportLine: '3 items included',
    accentStyle: 'soft',
    placeholderImage: '',
    ctaLabel: 'Order Now',
    items: [
      { itemId: 'pasta-1', displayName: 'Cheese Oven Baked' },
      { itemId: 'app-6', sizeLabel: '5 pcs', displayName: 'Chicken Cheese Balls 5 pcs' },
      { itemId: 'drink-2', displayName: '500 ml Drink' },
    ],
  },
  {
    id: 'combo-supreme-pizza',
    label: 'pizza combo',
    title: 'Supreme Pizza Combo',
    image: '/Supreme Pizza Combo.png',
    imageStyle: { scale: 1.4, x: -5, y: 10 },
    description: 'A personal pizza, nuggets, and a drink.',
    supportLine: 'Starts with S pizza',
    accentStyle: 'cream',
    placeholderImage: '',
    ctaLabel: 'Order Now',
    items: [
      { itemId: 'trad-3', sizeLabel: 'S', displayName: 'Supreme Chicken Deluxe Pizza (S)' },
      { itemId: 'app-7', sizeLabel: '5 pcs', displayName: 'Nuggets 5 pcs' },
      { itemId: 'drink-2', displayName: '500 ml Drink' },
    ],
  },
  {
    id: 'combo-crown-crust-signature',
    label: 'signature combo',
    title: 'Crown Crust Combo',
    image: '/Crown Crust Combo.png',
    imageStyle: { scale: 1.05, x: 5, y: 5 },
    description: 'Signature pizza, regular fries, and a full drink pairing.',
    supportLine: 'Starts with M pizza',
    accentStyle: 'accent',
    placeholderImage: '',
    ctaLabel: 'Order Now',
    items: [
      { itemId: 'sig-1', sizeLabel: 'M', displayName: 'Crown Crust Pizza (M)' },
      { itemId: 'app-1', displayName: 'Regular Fries' },
      { itemId: 'drink-3', displayName: '1 Ltr Drink' },
    ],
  },
  {
    id: 'combo-house-special',
    label: 'house combo',
    title: 'House Special Combo',
    image: '/house-special-combo-v2.png',
    imageStyle: { scale: 1.4, x: -5, y: 10 },
    description: 'House special pizza paired with fries and a drink.',
    supportLine: 'Starts with M pizza',
    accentStyle: 'soft',
    placeholderImage: '',
    ctaLabel: 'Order Now',
    items: [
      { itemId: 'sig-4', sizeLabel: 'M', displayName: 'Cheesy Layers Special Pizza (M)' },
      { itemId: 'app-1', displayName: 'Regular Fries' },
      { itemId: 'drink-2', displayName: '500 ml Drink' },
    ],
  },
];

function resolveMenuEntry(entry) {
  const item = findItemById(entry.itemId);

  if (!item) {
    throw new Error(`Featured combo item "${entry.itemId}" was not found in the menu.`);
  }

  const size = entry.sizeLabel
    ? item.sizes.find((candidate) => candidate.label === entry.sizeLabel)
    : item.sizes.find((candidate) => typeof candidate.price === 'number') ?? item.sizes[0];

  if (!size || typeof size.price !== 'number') {
    throw new Error(
      `Featured combo item "${entry.itemId}" is missing a priced size for "${entry.sizeLabel ?? 'default'}".`,
    );
  }

  return {
    itemId: item.id,
    itemName: item.name,
    sizeLabel: size.label,
    price: size.price,
    displayName: entry.displayName ?? item.name,
  };
}

export const FEATURED_COMBOS = COMBO_BLUEPRINTS.map((combo) => {
  const resolvedItems = combo.items.map(resolveMenuEntry);
  const total = resolvedItems.reduce((sum, item) => sum + item.price, 0);

  return {
    id: combo.id,
    label: combo.label,
    title: combo.title,
    description: combo.description,
    includedItems: resolvedItems.map((item) => item.displayName),
    originalTotal: total,
    displayPrice: total,
    supportLine: combo.supportLine,
    placeholderImage: combo.placeholderImage,
    image: combo.image,
    imageStyle: combo.imageStyle || {},
    accentStyle: combo.accentStyle,
    ctaLabel: combo.ctaLabel,
    lineItems: resolvedItems,
  };
});
