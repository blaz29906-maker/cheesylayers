import { redirect } from 'next/navigation';

import { MENU_CATEGORIES, MENU_DATA } from '@/data/menu';

export default async function MenuPage({ searchParams }) {
  const params = await searchParams;
  const requestedCategory = params?.cat;
  const activeTab = MENU_DATA[requestedCategory] ? requestedCategory : MENU_CATEGORIES[0].key;
  const destination = activeTab === MENU_CATEGORIES[0].key
    ? '/#full-menu'
    : `/?cat=${activeTab}#full-menu`;

  redirect(destination);
}
