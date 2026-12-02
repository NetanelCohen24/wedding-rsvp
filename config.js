// ===== הגדרות: זה הקובץ היחיד שצריך לערוך =====
window.RSVP_CONFIG = {
  // הכתובת שמקבלים מ-Google Apps Script (Deploy > Web app URL).
  // כל עוד ריק, האתר עובד במצב הדגמה: התשובות נשמרות רק בדפדפן שלך.
  scriptUrl: "",

  // קובץ ההזמנה בצרפתית, באותה תיקייה. תמונה (jpg/png/webp) או PDF.
  invitation: "invitation.jpg",

  // שמות הזוג כפי שיופיעו בראש הדף (בצרפתית). אפשר להשאיר ריק.
  couple: "",

  // תאריך אחרון לאישור, בצרפתית. למשל: "avant le 15 mars 2027". אפשר להשאיר ריק.
  deadline: "",

  // שאלות נוספות בטופס (true = להציג, false = להסתיר)
  askDiet: true,          // העדפה תזונתית ואלרגיות
  askAccommodation: true, // האם צריכים עזרה בלינה או הסעה
  askPhone: true,         // טלפון / וואטסאפ

  maxPerGuest: 10         // מקסימום אנשים בתשובה אחת
};
