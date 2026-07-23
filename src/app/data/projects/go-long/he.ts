// go-long - HE content
// Matches the rebuilt page structure exactly (Hero → Meta → Brief → Process →
// Philosophy → Discovery → Identity → Color System → Logo Animation → Applications → Campaign → Outcome)

import type { GoLongContent } from '../types';

const he: GoLongContent = {
  // Hero
  heroEyebrow: 'מותג אאוטדור פרימיום · 2024',
  heroTagline: 'מעבר לכל אופק - מותג אאוטדור ישראלי פרימיום שנבנה על השטח החורפי הגולמי של הר החרמון.',
  tags: ['זהות מותג', 'אאוטדור', 'פרימיום', 'מערכת חזותית'],

  // Meta row
  meta: [
    { label: 'תפקיד', value: 'זהות מותג · בימוי אומנותי · מערכת חזותית' },
    { label: 'שנה', value: '2024' },
    { label: 'תעשייה', value: 'אאוטדור פרימיום · ביגוד' },
    { label: 'סטטוס', value: 'בהפקה' },
  ],

  // The Brief
  briefLabel: 'הבריף',
  briefTitle: 'לבנות את מותג האאוטדור הפרימיום הישראלי הראשון באמת.',
  briefBody1: 'כל מטייל רציני בישראל לובש ציוד שנבנה לאלפים, לאפלצ׳ים או לרוקיז. שום דבר מהם לא תוכנן לשטח הוולקני של הר החרמון, ליובש הסדוק של הנגב או לרכסים החשופים של הגולן. היה כאן חסר - ולחסר הזה היה גם ממד חזותי.',
  briefBody2: 'הבריף היה לבנות את GO.LONG מהיסוד: זהות מותג מלאה לחברת אאוטדור פרימיום ישראלית - אחת שתוכל לעמוד על המדף לצד The North Face ולהרגיש בדיוק באותה סמכותיות, אבל מושרשת בנוף שהמותגים האלה לא ראו מעולם.',
  briefDeliverablesLabel: 'תוצרים מרכזיים',
  briefDeliverables: [
    'מערכת זהות מותג מלאה',
    'גרסאות סימן לוגו ו-wordmark',
    'מערכת צבעים מהשטח הישראלי',
    'כיוון צילום לקמפיין',
    'טווח מלא של יישומי מוצר',
  ],

  // The Process
  processLabel: 'התהליך',
  processSteps: [
    {
      num: '01',
      title: 'מחקר שטח',
      body: 'חקר השפה החזותית של ארבעה נופים ישראליים מובחנים כדי לבנות אוצר מילים צבעי ומרקמי המושרש בגאוגרפיה אמיתית.',
    },
    {
      num: '02',
      title: 'פיתוח הסימן',
      body: 'חיפוש כיווני לוגו שמשלבים דיוק טקטי עם תחושת אופק - שטח ישראלי, לא קלישאות אאוטדור גנריות.',
    },
    {
      num: '03',
      title: 'בניית המערכת',
      body: 'הרחבת הסימן למערכת מותג מלאה: wordmark, פלטת צבעים, יישומי מוצר וכיוון צילום לקמפיין.',
    },
  ],

  // Philosophy
  philosophyLabel: 'פילוסופיה',
  philosophyTitle: 'נבנה ללכת רחוק.',
  philosophyPillars: [
    { num: '01', title: 'טקטי', body: 'ציוד שמהונדס לשטח אמיתי. כל מוצר מצדיק את משקלו, לכל שכבה יש תפקיד.' },
    { num: '02', title: 'טכני', body: 'חומרים, בנייה ופרטים שנשאלו מציוד אאוטדור מקצועי, מעודנים לשימוש יומיומי.' },
    { num: '03', title: 'עתידני', body: 'שפת עיצוב שנשאבת מממשקים ומכלי מדידה - מדויקת, מודולרית, נבנתה להיקרא במהירות.' },
  ],

  // Discovery
  discoveryLabel: 'תגלית',
  discoveryTagline: 'מותגים גלובליים החזיקו בציוד. אף אחד לא החזיק בשטח.',
  discoveryMarketPositioningLabel: 'מיקום בשוק',
  discoveryGapLabel: 'הפער שמילאנו',
  discoveryStats: [
    { stat: '4', label: 'נופים ישראליים מובחנים שעיצבו כל החלטה חזותית וצבעית' },
    { stat: '0', label: 'מותגי אאוטדור פרימיום עם זהות עיצובית ישראלית אמיתית' },
    { stat: '3', label: 'עמודי תווך מותגיים שהוגדרו לפני סקיצת לוגו אחת: טקטי, מקומי, עתידני' },
    { stat: '1', label: 'אמת פשוטה שמניבה הכול: ציוד נהדר מצדיק סימן נהדר' },
  ],

  // Identity (Logo Loop)
  identityLabel: 'זהות',
  identityTitle: 'מערכת הלוגו',
  identityBody: 'לוגוטייפ פיקסלי-טיפוגרפי מודולרי שתוכנן להקשרים מבוססי-תנועה, בשילוב סימן מותאם אישית בהשראת פסגות הרים.',

  // Color System
  colorLabel: 'מערכת צבעים',
  colorTitle1: 'הפלטה הגיעה מ',
  colorTitleAccent: 'המקום שבו הציוד נמצא בשימוש.',
  colorBody: 'תצלומים של השטחים המאתגרים ביותר בישראל הופחתו למוזאיקות - ואז נדגמו לטונים הדומיננטיים שלהם. כל אזור הניב תת-פלטה. כל קו מוצרים הותאם לנוף שלמענו נבנה.',
  colorMethodLabel: 'השיטה',
  colorStep1Label: 'שלב 01',
  colorStep1Title: 'צילום',
  colorStep1Body: 'תצלומים אמיתיים של שטח ישראלי',
  colorStep2Label: 'שלב 02',
  colorStep2Title: 'מוזאיקה',
  colorStep2Body: 'הפחתה לבלוקים של צבע ממוצע',
  colorStep3Label: 'שלב 03',
  colorStep3Title: 'דגימה',
  colorStep3Body: 'הטונים הדומיננטיים הופכים למותג',
  colorLandscapesNote: 'ארבעה נופים · ארבע פלטות · מערכת אחת',
  colorSourceLabel: 'מקור',
  colorMosaicLabel: 'מוזאיקה',
  colorPowersLabel: 'מתאים ל',
  colorClosingPart1: 'מעיל הוא לא רק כחול. הוא',
  colorClosingHermonBlue: 'כחול חרמון.',
  colorClosingPart2: 'נעל הוא לא רק חום. היא',
  colorClosingRamonBrown: 'חום רמון.',
  landscapes: [
    { key: 'hermon', name: 'הר החרמון', region: 'צפון ישראל', elevation: '2,236 מ׳', product: 'ציוד שלג · ביגוד לקור' },
    { key: 'golan', name: 'רמת הגולן', region: 'צפון ישראל', elevation: '1,200 מ׳', product: 'ביגוד שטח · מערכות טיולים' },
    { key: 'ramon', name: 'מכתש רמון', region: 'מדבר הנגב', elevation: '500 מ׳', product: 'ציוד מדבר · מערכות שמש' },
    { key: 'deadsea', name: 'ים המלח', region: 'מדבר יהודה', elevation: '-430 מ׳', product: 'ציוד חופי · עמיד למלח' },
  ],

  // Applications
  applicationsLabel: 'יישומים',
  applicationsTitle: 'מערכת מוצרים',
  applicationsBody: 'השפה החזותית מתפרשת על פני ביגוד, אביזרים וציוד - כל פריט נושא את אותו DNA פיקסלי-טקטי. לחצו על תמונה כדי לצפות בפרטים.',

  // Campaign
  campaignLabel: 'קמפיין',
  campaignTitle: 'מעבר לכל אופק',
  campaignBody: 'נרטיב חזותי שנבנה סביב הר החרמון - הפסגה הגבוהה בישראל - שתורגם לקמפיין גליצ׳י-קולנועי שמרגיש משודר מהקצה.',

  // Outcome
  outcomeLabel: 'תוצאה',
  outcomeTitle: 'תוצאה',
  outcomeBody: 'מערכת זהות מותג מלאה שמציבה את GO.LONG כמותג אאוטדור שמגדיר קטגוריה - נבנה ליוצרים, מטפסים ולכל מי שהולך מעבר לכל אופק.',
};

export default he;
