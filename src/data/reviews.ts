// Google Business reviews, copied as they appear on the profile (collected 2026-11-30).
// `date` is approximate (Google shows only relative time); it drives the "לפני X" label.
// `truncated` marks reviews Google cuts with "More" in the list view; the text is shown as it was copied.
export const googleProfile = {
  rating: 5.0,
  url: 'https://www.google.com/search?q=' + encodeURIComponent('רגינה דובינסקי').replace(/%20/g, '+') + '#lrd=0x151d4bc7c18b7b9f:0x3f435fbb078e8ad3,1,,,,',
};

export type Review = {
  name: string;
  date: string;
  text: string;
  reviews?: number;
  photos?: number;
  guide?: boolean;
  edited?: boolean;
  truncated?: boolean;
  note?: string;
  reply?: { text: string; date: string };
};

export const reviews: Review[] = [
  { name: 'אור לוי', reviews: 3, date: '2026-06', text: 'אחרי התנסויות עם כמה עורכי דין שונים, אני ממליץ בחום על עורכת הדין רגינה דובינסקי. קיבלתי ממנה שירות מקצועי ויסודי לאורך כל הדרך. היא הייתה זמינה לכל שאלה, העניקה יחס אישי והובילה את הטיפול בתיק במסירות רבה. בכל הזדמנות אני ממליץ על רגינה ללא ספק.' },
  { name: 'dafna reif', reviews: 6, date: '2026-06', edited: true, truncated: true, text: 'ממליצה בחום על משרדה של רגינה דובינסקי.\nמהרגע הראשון הרגשתי את הניסיון של גברת דובינסקי\nביחס האישי החם שלה.' },
  { name: 'שירה מזרחי', reviews: 1, date: '2026-06', text: 'עו״ד מקצועית , יסודית ומנוסה ברמות הגבוהות ביותר.\nהזמינות שלה הייתה מלאה, מענה מהיר וממוקד , והתוצאה הייתה בדיוק כפי שציפינו! ממליצה בחום לכל מי שמחפש ייצוג משפטי מוביל ישר והגון' },
  { name: 'נטלי אהרוני', reviews: 2, photos: 1, date: '2026-06', text: 'רוצה להמליץ על עו"ד דובינסקי על טיפול בתביעת ילד נכה בהצלחה.\nהטיפול היה אישי תוך תמיכה מלאה בתהליך עם השגת תוצאה מיטבית עד גיל 18.\nממליצה בחום!!!' },
  { name: 'נועה לוי', reviews: 5, date: '2026-06', text: 'עו״ד דובינסקי נותנת יחס אישי ומקצועי מאוד! בכל נושא משפטי שאתם צריכים הייתי ממליצה לפנות רק אליה', reply: { text: 'תודה רבה', date: '2026-06' } },
  { name: 'יפי אורנשטיין', reviews: 6, date: '2026-06', text: 'ממליצה על עו"ד רגינה : מקצועית מאוד בעלת ידע רב בכל תחומי הביטוח הלאומי , כל הגמלאות , נזקי גוף וייפוי כוח מתמשך- מקצועית מאוד, מטפלת באחריות כדי למקסם ללקוחות את הפיצויים - כשמגיעים לרגינה יודעים שנמצאים בידיים טובות ומקצועיות' },
  { name: 'Alexandra Vizel', reviews: 3, date: '2026-06', text: 'ממליצה בחום על עו"ד רגינה דובינסקי ! שירות מקצועי ביותר, נחישות וידע מעמיק לצד היחס האישי, המסירות והאכפתיות- עשה את כל ההבדל במיצוי הזכויות שלנו מול הביטוח לאומי. תודה !' },
  { name: 'Or Gershon', reviews: 6, date: '2025-11', truncated: true, text: 'פניתי לעו״ד רגינה דובינסקי בעקבות תאונת דרכים בדרך לעבודה וקיבלתי שירות מקצועי! היא ליוותה אותי לאורך הדרך והתוצאות היו מרשימות מאוד ואפשרו לי את השיקום ללא לחץ' },
  { name: 'Ela Aghov', reviews: 3, date: '2025-11', text: 'משרד סופר מקצועי עם ליווי אישי והמון אכפתיות, אנושיות ומסירות אין קץ.\nלעו"ד דובינסקי הבנה מעמיקה ומרשימה ביותר בתחום הנזיקין המובילה למיצוי זכויות מקסימלי ברמה הכי גבוהה שיש.\nממליצה בחום!!!' },
  { name: 'אור ישי', reviews: 1, date: '2025-11', truncated: true, text: 'אני רוצה להביע את תודתי והערכתי לעורכת הדין רגינה דובינסקי ולמשרד שלה על טיפול מקצועי ומסור. פניתי אליה בנוגע לנושא מול משרד הביטחון, וקיבלתי יחס אישי, זמינות מלאה ומענה יסודי לכל שאלה. מעבר לכך, גם יזמה פנייה לביטוח הלאומי ובזכות ההתנהלות' },
  { name: 'Юлия Царёва', reviews: 5, date: '2025-11', text: 'Amazing lawyer and person. She was helping my son with getting disability status because of autism. She made impossible possible. It took her less than 2 months to finish all the process. She was supporting us on every level . I highly recommend Regina not only as a professional, but also as supportive person' },
  { name: 'Michal', guide: true, reviews: 98, photos: 32, date: '2023-11', edited: true, text: 'רגינה טיפלה לנו גם בהסכם הזוגיות וגם בקבלת צו הורות. שני הדברים נעשו במהירות שיא, יעילות ומחיר הוגן מאוד עם יחס אישי מהמם. לא יכולנו לבקש טוב יותר והיא תמשיך ללוות אותנו בכל נושא שיעלה בהמשך הדרך. ממליצה בחום' },
  { name: 'Tom Bayez', reviews: 6, date: '2023-11', text: 'רגינה סופר מקסימה ומקצועית. טיפלה בצו הורות שלנו בטיקטוק וביסודיות. הגיעה, פגשה, הסבירה הכול בצורה פשוטה ותמחרה באופן הוגן. הכול עם חיוך ואוירה טובה. ממליצות עליה בחום רב!' },
  { name: 'Rana Hanna', guide: true, reviews: 99, photos: 323, date: '2023-11', text: 'מקצועית ברמה גבוה ביותר ! ממקסמת את כל הזכויות של הלקוחות שלה . תותחית ומענה מיידי לכל הלקוחות\nנזיקין וביטוח לאומי ברמה גבוה וכמובן ייפוי כח מתמשך\nמומלצת בחום מנסיון' },
  { name: 'עומר דור', reviews: 2, date: '2023-11', text: 'מהרגע שדיברתי עם רגינה ידעתי שאני במקום טוב ובטוח! התחיל מיחס אישי ומענה אנושי, המשיך להתענינות והכי חשוב מקצועיות! אני ממליץ בחום על רגינה!' },
  { name: 'Idit פרטי', reviews: 2, date: '2023-11', text: 'הגעתי להתייעצות לגבי מיצוי זכויות.\nקיבלתי ייעוץ כולל ומקיף בהרבה רמות מעל מה שדמיינתי.\nאמפטית, כנה וסופר מקצועית.\nממליצה בחום רב.' },
  { name: 'חיה קדוש', reviews: 5, date: '2023-11', text: 'רגינה עזרה לי רבות, היתה זמינה לכל שאלה\nענתה בצורה נעימה וברורה\nמומלצת מאוד!!' },
  { name: 'Secrontory', reviews: 1, date: '2025-11', text: 'עבודה מקצועית ומסורה, פניתי בעקבות תאונת עבודה, ויכול לומר שאני סומך על רגינה בעיניים עצומות. תודה רבה!! 🙏🙏' },
  { name: 'Yael Sellam', guide: true, reviews: 26, photos: 26, date: '2023-11', text: 'שירותיות מאוד גבוהה, עזרה לנו מאוד, יעילות שיא בניהול התיק. אין הרבה מקצועניות בארץ כמוהה.' },
  { name: 'רמי ניניו', reviews: 2, photos: 19, date: '2023-11', text: 'פניתי לעו" דובינסקי אחרי פציעה ועקב אובדן כושר עבודה, אחרי שנואשתי להיתמודד מול הביטוח הלאומי ושאר הביטוחים.\nעזרה לי באופן מקצועי, יסודי, ומסביר פנים.\nממליץ בחום.' },
  { name: 'בן אופק', reviews: 4, date: '2026-01', text: 'מקצוענית בצורה בלתי רגילה, אנושית ורגישה!', reply: { text: 'תודה רבה!', date: '2026-01' } },
  { name: 'Hanan Amitai', guide: true, reviews: 14, photos: 5, date: '2023-11', text: 'יחס אישי\nשרות מקצועי מאד\nתוצאות מוכחות של החזרים גבוהים עבורי' },
  { name: 'Nir Amitai', guide: true, reviews: 24, photos: 19, date: '2023-11', text: 'מצויינת בנזיקין! עזרת לי מאוד\nתודה' },
  { name: 'Guy Amitai', guide: true, reviews: 22, photos: 113, date: '2023-11', text: 'Great service\nVery professional' },
  { name: 'boris shor', reviews: 3, date: '2025-11', note: 'תורגם על ידי Google מרוסית', text: 'Highly qualified specialist' },
];

/** Hebrew relative time, the way Google shows it ("לפני 5 חודשים"). */
export function ago(date: string, now = new Date()): string {
  const [y, m] = date.split('-').map(Number);
  const months = (now.getFullYear() - y) * 12 + (now.getMonth() + 1 - m);
  if (months < 1) return 'החודש';
  if (months === 1) return 'לפני חודש';
  if (months === 2) return 'לפני חודשיים';
  if (months < 12) return `לפני ${months} חודשים`;
  const years = Math.floor(months / 12);
  if (years === 1) return 'לפני שנה';
  if (years === 2) return 'לפני שנתיים';
  return `לפני ${years} שנים`;
}
