export interface Project {
  slug: string;
  name: string;
  category: string;
  description: string;
  categoryHe?: string;
  descriptionHe?: string;
  tags: string[];
  tagsHe?: string[];
  categories: string[];
  imagePlaceholder: string;
  type: 'case-study' | 'brand-study';
}

export const projects: Project[] = [
  {
    slug: 'braind',
    name: 'BRAIND',
    category: 'AI SaaS / UX/UI / Brand System',
    description: 'An AI-powered brand management platform for creating, managing and publishing brand-aligned assets, content and campaigns.',
    categoryHe: 'AI SaaS / UX/UI / מערכת מותג',
    descriptionHe: 'פלטפורמת ניהול מותג מבוססת AI ליצירה, ניהול ופרסום נכסים, תוכן וקמפיינים תואמי-מותג.',
    tags: ['AI', 'SaaS', 'UX/UI', 'Brand System'],
    tagsHe: ['AI', 'SaaS', 'UX/UI', 'מערכת מותג'],
    categories: ['UX/UI', 'SaaS'],
    imagePlaceholder: 'BRAIND - AI Brand Platform',
    type: 'case-study',
  },
  {
    slug: 'go-long',
    name: 'GO.LONG',
    category: 'Premium Outdoor Brand / Brand Identity',
    description: 'A premium Israeli outdoor brand inspired by local landscapes, tactical durability and the idea of going further with gear you can trust.',
    categoryHe: 'מותג אאוטדור פרימיום / זהות מותג',
    descriptionHe: 'מותג אאוטדור ישראלי פרימיום המשוחרר מנופי הארץ, עמידות טקטית ורוח ה״ללכת יותר רחוק״.',
    tags: ['Brand Identity', 'Outdoor', 'Premium', 'Visual System'],
    tagsHe: ['זהות מותג', 'אאוטדור', 'פרימיום', 'מערכת ויזואלית'],
    categories: ['Brand Identity', 'Clothing'],
    imagePlaceholder: 'GO.LONG - Outdoor Brand',
    type: 'brand-study',
  },
  {
    slug: 'lookin',
    name: 'LOOKIN',
    category: 'Advertising Agency / Brand Identity',
    description: 'A modern advertising agency brand built around examining every frame in today\'s visual world with creative precision.',
    categoryHe: 'סוכנות פרסום / זהות מותג',
    descriptionHe: 'מותג סוכנות פרסום מודרנית שנבנה סביב בחינת כל פריים בעולם הוויזואלי של היום בדיוק יצירתי.',
    tags: ['Advertising', 'Brand Identity', 'Art Direction'],
    tagsHe: ['פרסום', 'זהות מותג', 'כיוון אמנותי'],
    categories: ['Brand Identity'],
    imagePlaceholder: 'LOOKIN - Advertising Agency',
    type: 'brand-study',
  },
  {
    slug: 'allygie',
    name: 'Allygie',
    category: 'Mobile App / UX/UI / Health Tech',
    description: 'A mobile app for people with allergies, offering emergency actions, educational content and smart place filters based on allergy needs.',
    categoryHe: 'אפליקציית מובייל / UX/UI / טכנולוגיית בריאות',
    descriptionHe: 'אפליקציית מובייל לאנשים עם אלרגיות, עם פעולות חירום, תוכן חינוכי וסינון מקומות חכם לפי צרכי האלרגיה.',
    tags: ['UX/UI', 'Mobile App', 'Health Tech'],
    tagsHe: ['UX/UI', 'אפליקציית מובייל', 'טכנולוגיית בריאות'],
    categories: ['UX/UI', 'Apps'],
    imagePlaceholder: 'Allygie - Allergy App',
    type: 'case-study',
  },
  {
    slug: 'infinity-pets',
    name: 'Infinity Pets',
    category: 'Pet Products / Brand Identity / Packaging',
    description: 'A colorful, energetic and premium pet products brand with playful packaging and a polished international feel.',
    categoryHe: 'מוצרי חיות / זהות מותג / אריזות',
    descriptionHe: 'מותג מוצרי חיות מצבעוני, אנרגטי ופרימיום עם אריזות שובבות ותחושה בינלאומית מלוטשת.',
    tags: ['Packaging', 'Pet Products', 'Brand Identity'],
    tagsHe: ['אריזות', 'מוצרי חיות', 'זהות מותג'],
    categories: ['Brand Identity', 'Packaging'],
    imagePlaceholder: 'Infinity Pets - Pet Products',
    type: 'brand-study',
  },
  {
    slug: 'kobe-beef',
    name: 'Kobe Beef',
    category: 'Premium Butcher Shop / Brand Identity',
    description: 'A boutique butcher brand inspired by rich red beef, quality fat tones, bold typography and quiet premium confidence.',
    categoryHe: 'אטליז פרימיום / זהות מותג',
    descriptionHe: 'מותג אטליז בוטיק שנוצר בהשראת בשר אדום עשיר, גוני שומן איכותיים, טיפוגרפיה נועזת ובטחון פרימיום שקט.',
    tags: ['Brand Identity', 'Food', 'Premium'],
    tagsHe: ['זהות מותג', 'מזון', 'פרימיום'],
    categories: ['Brand Identity'],
    imagePlaceholder: 'Kobe Beef - Butcher Shop',
    type: 'brand-study',
  },
];
