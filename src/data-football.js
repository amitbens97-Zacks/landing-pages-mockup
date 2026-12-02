// ?demo=football: the demo user shared by all the mockups (Meetings_Summary/football-demo/persona.md).
// index.html maps ./data.js to this file; everything not set here comes from the base data.
// Every word and number is the one the coach already has in the earlier steps: the products
// and prices from "סל מוצרים", the name and colors from "שם ולוגו", the messages from
// "דף המסרים", the offer, bonuses, guarantee and objections from "בניית הצעה מנצחת".
export * from './data.js?base=1';

export const DEMO = 'football';

// Yoav asked to be addressed in the masculine; the gender switch doesn't apply to him.
export const GENDER = 'm';
export const g = (m) => m;

const PHOTO = (id) => `https://images.unsplash.com/${id}?w=900&h=1080&fit=crop&crop=faces&q=80`;

export const USER = {
  gender: 'm',
  firstName: 'יואב',
  fullName: 'יואב רז',
  slug: 'numberone',
  email: 'yoav@example.co.il',
  role: 'מאמן כדורגל אישי לילדים בני 9-13',
  photo: PHOTO('photo-1507003211169-0a1dd7228f2d'),
  business: 'נאמבר וואן',
  slogan: 'הופכים כישרון ליכולת',
  field: 'אימוני כדורגל אישיים וקבוצות טכניקה קטנות לילדים',
  audience: 'הורים לילדים בני 9-13 שמשחקים במחלקת נוער',
  phone: '052-7788120',
};

export const MESSAGES = {
  problem: 'ילדים שמתאמנים בקבוצה 3 פעמים בשבוע, ועדיין יושבים על הספסל.',
  promise: 'אני מאמן אותם אחד על אחד, עד שהם עולים למגרש בביטחון ונלחמים על מקום בהרכב.',
  pains: [
    'הוא מתאמן בקבוצה 3 פעמים בשבוע, ועדיין יושב על הספסל.',
    'אחרי כל משחק הוא חוזר מבואס, ומדבר על לעזוב.',
    'באימון הוא מצוין, ובמשחק בשבת הוא נעלם.',
  ],
  about: '8 שנים שיחקתי בליגה הלאומית, ו-6 שנים אימנתי במחלקת נוער. שם למדתי מה מאמנים בודקים כשהם בוחרים הרכב. היום אני מאמן ילדים בני 9-13 אחד על אחד ובקבוצות קטנות, בשיטה של שלושה דברים: טכניקה, החלטה, ביטחון.',
  tone: 'חם ומעודד, בגוף ראשון, מדבר אל ההורים',
};

export const OBJECTIONS = [
  { q: 'הוא כבר מתאמן בקבוצה 3 פעמים בשבוע. למה צריך עוד?', a: 'בקבוצה יש מאמן אחד לעשרים ילדים. באימון אישי עובדים רק על מה שעוצר אותו, ובודקים את זה במשחק של השבת.' },
  { q: 'יש לו בית ספר, קבוצה וחוגים. איך זה נכנס?', a: 'אימון אחד של שעה בשבוע, ועוד 15 דקות תרגול בבית. את השעה קובעים יחד, לפי הלו"ז שלו.' },
  { q: 'ניסינו מאמן פרטי ולא ראינו שינוי. מה שונה כאן?', a: 'בכל 4 שבועות יש מבחן יכולות קצר ודו"ח של עמוד אחד. רואים במספרים מה השתפר, ולא מנחשים.' },
  { q: 'כמה זה עולה?', a: '2,700 ₪ ל-12 אימונים, אפשר ב-3 תשלומים של 900 ₪. ואם אחרי האימון הראשון זה לא מתאים, מחזירים לכם את כל הכסף.' },
];

const U = (id) => `https://images.unsplash.com/${id}?w=1800&q=70&auto=format&fit=crop`;
export const BG_PHOTOS = [
  { id: 'kids', label: 'אימון ילדים', src: U('photo-1526232761682-d26e03ac148e') },
  { id: 'pitch', label: 'כדורים מול השער', src: U('photo-1551958219-acbc608c6377') },
  { id: 'match', label: 'משחק', src: U('photo-1543326727-cf6c39e8f84c') },
  { id: 'balls', label: 'כדורים על הדשא', src: U('photo-1518604666860-9ed391f76460') },
];
export const bgSrc = (bg) => (!bg ? null : BG_PHOTOS.find((b) => b.id === bg)?.src || bg);

// From "שם ולוגו": the logo (two players and a ball) and its colors: navy, red, blue.
export const BRAND = {
  logo: 'assets/user/logo-football.png',
  primary: '#2f346f',
  accent: '#b73833',
  swatches: ['#2f346f', '#b73833', '#3f5792', '#1d2150'],
};

export const SUBDOMAIN = USER.slug;
const ROOT = 'flowbiz.co.il';
export const pageUrl = (slug) => `${SUBDOMAIN}.${ROOT}${slug ? `/${slug}` : ''}`;

// The basket, core product first. The core's includes are the 5 parts of the offer (step 8).
export const PRODUCTS = [
  { id: 'p1', name: 'השחקן הבא: 12 אימונים אישיים', short: 'השחקן הבא', price: 2700, terms: 'אפשר ב-3 תשלומים של 900 ₪', tier: 'המוצר המרכזי', slug: 'hashahkan-haba',
    desc: '12 שבועות, אימון אישי בכל שבוע ותוכנית כתובה לפי העמדה שלו. בסוף הוא עולה למגרש בביטחון ונלחם על מקום בהרכב.',
    includes: [
      'בדיקת השחקן: אימון של 60 דקות, וצפייה במשחק ליגה שלו',
      'התוכנית של השחקן הבא: תוכנית כתובה, שמתעדכנת אחרי כל משחק',
      '12 שבועות על המגרש: אימון אישי בכל שבוע, ומענה להורים בוואטסאפ עד 20:00',
      '15 דקות בחצר: תוכנית תרגול לבית, עם סרטון לכל תרגיל',
      'הדו"ח החודשי: מבחן יכולות ודו"ח של עמוד אחד, כל 4 שבועות',
    ],
    title: 'השחקן הבא: 12 שבועות לשחקני נוער', cta: 'לאימון היכרות' },
  { id: 'b1', name: 'מחנה חופשה: 4 בקרים', short: 'מחנה חופשה', price: 890, terms: 'תשלום אחד', tier: 'מוצר מעבר', slug: 'mahane',
    desc: '4 בקרים של כדורגל בקבוצה קטנה, בחופשה: טכניקה, משחקים, ותרגיל אחד שלוקחים הביתה.',
    includes: ['4 בקרים, 8:30 עד 12:30', 'עד 12 ילדים, לפי גיל ורמה', 'ארוחת בוקר קלה ומים', 'סרטון קצר של כל ילד בסוף המחנה'],
    title: 'ארבעה בקרים של כדורגל בחופשה', cta: 'להרשמה למחנה' },
  { id: 'r1', name: 'קבוצת טכניקה שבועית (עד 6 ילדים)', short: 'קבוצת טכניקה', price: 320, terms: 'מנוי חודשי, אפשר לעצור בכל חודש', tier: 'מתמשך', slug: 'kvutza',
    desc: 'אימון של שעה בכל שבוע, בקבוצה של עד 6 ילדים באותה רמה. כל ילד מקבל תשומת לב, ותרגיל לבית.',
    includes: ['אימון של 60 דקות בכל שבוע', 'עד 6 ילדים, לפי גיל ורמה', 'תרגיל אחד לבית אחרי כל אימון', 'עדכון קצר להורים בסוף החודש'],
    title: 'שעה בשבוע, עד 6 ילדים במגרש', cta: 'לשיחת היכרות' },
  { id: 'e1', name: 'אימון היכרות ובדיקת יכולות (45 דק׳)', short: 'אימון היכרות', price: 150, terms: 'תשלום אחד', tier: 'כניסה', slug: 'heikerut',
    desc: '45 דקות על המגרש, אחד על אחד. בסוף יודעים מה הדבר האחד שעוצר אותו.',
    includes: ['45 דקות על מגרש סינטטי', 'בדיקה של 5 יכולות: מסירה, קבלת כדור, רגל חלשה, מהירות והחלטה', 'שיחה של 10 דקות עם ההורים בסוף', 'המלצה כתובה: מה לתרגל עכשיו'],
    title: 'מה עוצר אותו? בודקים ב-45 דקות', cta: 'לקביעת אימון היכרות' },
];

export const SOURCES = [
  { id: 'logo', label: 'לוגו וצבעי המותג', from: 'שם ולוגו', step: 6, icon: 'palette' },
  { id: 'name', label: 'שם העסק והסלוגן', from: 'שם ולוגו', step: 6, icon: 'type', value: `${USER.business} · ${USER.slogan}` },
  { id: 'message', label: 'המסר המרכזי', from: 'דף המסרים', step: 7, icon: 'message-square-quote', value: `${MESSAGES.problem} ${MESSAGES.promise}` },
  { id: 'pains', label: 'מה כואב ללקוחות', from: 'דף המסרים', step: 7, icon: 'circle-help', value: MESSAGES.pains.join(' · ') },
  { id: 'about', label: '"נעים להכיר"', from: 'דף המסרים', step: 7, icon: 'user-round', value: MESSAGES.about },
  { id: 'tone', label: 'הטון שלך', from: 'דף המסרים', step: 7, icon: 'mic', value: MESSAGES.tone },
  { id: 'services', label: 'השירותים והמחירים', from: 'סל מוצרים', step: 3, icon: 'package', value: '4 מוצרים, מ-150 ₪ עד 2,700 ₪' },
  { id: 'offer', label: 'ההצעה, הבונוסים וההבטחה', from: 'בניית הצעה מנצחת', step: 8, icon: 'gift', value: 'השחקן הבא · 4 בונוסים בשווי 720 ₪ · האימון הראשון עלינו' },
  { id: 'faq', label: 'התנגדויות ותשובות', from: 'בניית הצעה מנצחת', step: 8, icon: 'messages-square', value: OBJECTIONS.map((o) => o.q).join(' · ') },
];

export const SEO_DESC = 'אימוני כדורגל אישיים וקבוצות טכניקה קטנות לילדים בני 9-13. רמת השרון, הרצליה ורעננה.';

const SERVICES = [
  { id: 'p1', name: 'השחקן הבא: 12 אימונים אישיים', desc: 'אימון אישי בכל שבוע, תוכנית כתובה ודו"ח להורים כל 4 שבועות.', price: '2,700 ₪ · 3 תשלומים של 900 ₪' },
  { id: 'r1', name: 'קבוצת טכניקה שבועית', desc: 'שעה בשבוע, עד 6 ילדים באותה רמה.', price: '320 ₪ לחודש' },
  { id: 'b1', name: 'מחנה חופשה: 4 בקרים', desc: 'כדורגל בקבוצה קטנה בחופשות.', price: '890 ₪' },
  { id: 'e1', name: 'אימון היכרות ובדיקת יכולות', desc: '45 דקות אחד על אחד, ובסוף יודעים מה עוצר אותו.', price: '150 ₪' },
];

const COMMON = {
  pain: { title: 'מכירים את זה?', items: MESSAGES.pains },
  band: { kicker: MESSAGES.problem, text: MESSAGES.promise },
  about: {
    title: `נעים להכיר, ${USER.firstName}`,
    text: MESSAGES.about,
    creds: ['8 שנים בליגה הלאומית', 'מאמן מוסמך, וינגייט', '6 שנים מאמן במחלקת נוער'],
  },
  testimonials: { title: 'מה אומרים ההורים', items: [] },
  faq: { title: 'שאלות נפוצות', items: OBJECTIONS },
  contact: { title: 'בואו נדבר', sub: 'משאירים פרטים, ואני חוזר אליכם תוך יום.', cta: 'שליחה', wa: 'או בוואטסאפ' },
};

export function businessContent() {
  return {
    hero: {
      eyebrow: `${USER.business} · ${USER.fullName}`,
      title: USER.slogan,
      sub: 'אימוני כדורגל אישיים וקבוצות קטנות לילדים בני 9-13 שמשחקים במחלקת נוער. רמת השרון, הרצליה ורעננה.',
      cta: 'לאימון היכרות',
    },
    pain: { ...COMMON.pain, items: [...COMMON.pain.items] },
    band: { ...COMMON.band, cta: 'לאימון היכרות' },
    method: {
      title: 'טכניקה, החלטה, ביטחון',
      sub: 'שלושת הדברים שמאמן בודק כשהוא בוחר הרכב. כל אחד מהם מאמנים.',
      steps: [
        { t: 'טכניקה', d: 'נגיעה ראשונה, רגל חלשה ומסירה מדויקת.' },
        { t: 'החלטה', d: 'יודע מה לעשות עם הכדור, עוד לפני שהוא מגיע.' },
        { t: 'ביטחון', d: 'מבקש את הכדור, במקום להתחבא.' },
      ],
    },
    services: { title: 'איך אפשר להתאמן יחד', sub: 'מאימון היכרות אחד ועד תוכנית אישית מלאה.', items: SERVICES.map((s) => ({ ...s })) },
    about: { ...COMMON.about, creds: [...COMMON.about.creds] },
    testimonials: { title: COMMON.testimonials.title, items: [] },
    faq: { ...COMMON.faq, items: COMMON.faq.items.map((i) => ({ ...i })) },
    contact: { ...COMMON.contact },
  };
}

export function offerContent(productId) {
  const p = PRODUCTS.find((x) => x.id === productId) || PRODUCTS[0];
  const core = p.id === 'p1';
  return {
    hero: { eyebrow: core ? 'התוכנית המרכזית' : p.name, title: p.title, sub: p.desc, cta: p.cta },
    pain: { ...COMMON.pain, items: [...COMMON.pain.items] },
    band: { ...COMMON.band, cta: p.cta },
    offer: {
      title: core ? 'מה כלול בתוכנית' : 'מה מקבלים',
      includes: [...p.includes],
      bonus: core ? 'בונוסים: אימון חבר, הודעת שישי לשחקן, התוכנית לשבועות חריגים ובוקר במחנה החופשה, בשווי 720 ₪' : '',
      price: p.price,
      terms: p.terms,
      guarantee: core ? 'האימון הראשון עלינו: אם אחרי האימון הראשון תרגישו שזה לא מתאים, נחזיר לכם את כל הכסף.' : '',
      seats: { on: false, n: 7, month: 'דצמבר' },
    },
    process: {
      title: 'איך זה עובד',
      steps: core
        ? ['אימון היכרות ובדיקת השחקן', 'תוכנית כתובה לפי העמדה שלו', 'אימון אישי בכל שבוע, ו-15 דקות בבית', 'מבחן יכולות ודו"ח כל 4 שבועות', 'סיכום ותוכנית להמשך']
        : ['משאירים פרטים', 'שיחה קצרה עם ההורים', 'קובעים מועד', 'נפגשים על המגרש', 'עדכון קצר להורים'],
    },
    about: { ...COMMON.about, creds: [...COMMON.about.creds] },
    testimonials: { title: COMMON.testimonials.title, items: [] },
    faq: { ...COMMON.faq, items: COMMON.faq.items.map((i) => ({ ...i })) },
    contact: { ...COMMON.contact, title: 'רוצים לבדוק התאמה?', sub: 'שיחה של 10 דקות עם ההורים, בלי התחייבות.' },
  };
}

export const DEFAULT_BG = { business: 'kids', p1: 'match', b1: 'balls', r1: 'pitch', e1: 'pitch' };

export const ALTERNATIVES = {
  hero: [
    { title: 'לא עוד אימון. אימון אחר', sub: 'בקבוצה יש מאמן אחד לעשרים ילדים. אצלי עובדים רק על מה שעוצר אותו.' },
    { title: 'עולה למגרש בביטחון, כל שבת', sub: 'אימון אישי לילדים בני 9-13: טכניקה, החלטה וביטחון, ב-12 שבועות.' },
  ],
  pain: [
    { title: 'נשמע מוכר?', items: ['הוא חוזר מהמשחק מבואס, ושותק כל הדרך הביתה.', 'הוא מתאמן הרבה, ולא רואים שינוי.', 'הוא כבר מדבר על לעזוב את הקבוצה.'] },
  ],
  about: [
    { title: 'מי אני', text: `אני ${USER.firstName}. שיחקתי 8 שנים בליגה הלאומית, ואימנתי 6 שנים במחלקת נוער. שם ראיתי מה מאמנים בודקים כשהם בוחרים הרכב, ואת זה אני מאמן: טכניקה, החלטה וביטחון.` },
  ],
  band: [
    { kicker: 'עוד אימון בקבוצה לא ישנה את התמונה.', text: 'אימון אחד על אחד, במשך 12 שבועות, כן.' },
  ],
};
