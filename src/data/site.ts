export const site = {
  name: 'רגינה דובינסקי, משרד עורכי דין',
  shortName: 'עו"ד רגינה דובינסקי',
  url: 'https://nezikin-lawoffice.com',
  phone: '054-503-7800',
  phoneIntl: '+972545037800',
  whatsapp: '972545037800',
  email: 'rdubinsky.adv@gmail.com',
  fax: '153-74-7715281',
  street: "אברהם פצ'ורניק 5",
  city: 'נס ציונה',
  address: "אברהם פצ'ורניק 5, נס ציונה",
};

type NavItem = { href: string; label: string };
type NavGroup = { label: string; children: NavItem[] };

// No dedicated page yet for hostile-act victims, so it opens the contact form with the subject selected
const contactAbout = (subject: string) => '/צור-קשר/?subject=' + encodeURIComponent(subject);

export const nav: (NavItem | NavGroup)[] = [
  { href: '/', label: 'ראשי' },
  {
    label: 'ביטוח לאומי',
    children: [
      { href: '/תביעות-ביטוח-לאומי/עורך-דין-נכות-כללית/', label: 'נכות כללית' },
      { href: '/תביעות-ביטוח-לאומי/עורך-דין-לענייני-תאונות-עבודה/', label: 'תאונות עבודה' },
      { href: '/תביעות-ביטוח-לאומי/ילד-נכה/', label: 'ילד נכה' },
      { href: contactAbout('נפגעי פעולות איבה'), label: 'איבה' },
      { href: '/תביעות-ביטוח-לאומי/מחשבון-נכות-כללית/', label: 'מחשבון נכות כללית' },
    ],
  },
  { href: '/משרד-הביטחון/קצין-תגמולים/', label: 'קצין תגמולים' },
  { href: '/משרד-הביטחון/דיני-צבא/', label: 'משרד הביטחון / דיני צבא' },
  { href: '/אודות/', label: 'אודות' },
  { href: '/צור-קשר/', label: 'צור קשר' },
];

export const navLinks: NavItem[] = nav.flatMap((n) => ('children' in n ? n.children : [n]));

export const subjects = [
  'קצין תגמולים / פוסט טראומה',
  'תאונת עבודה',
  'גמלת ילד נכה',
  'נכות כללית',
  'נפגעי פעולות איבה',
  'תביעת סיעוד',
  'שירותים מיוחדים',
  'הסדרת מעמד צבאי / גיוס',
  'אחר',
];
