// ===== הגדרות: זה הקובץ היחיד שצריך לערוך =====
window.RSVP_CONFIG = {
  // הכתובת שמקבלים מ-Google Apps Script (Deploy > Web app URL).
  // כל עוד ריק, האתר עובד במצב הדגמה: התשובות נשמרות רק בדפדפן שלך.
  scriptUrl: "https://script.google.com/macros/s/AKfycbwN8nB1JgsdBHMlrDX8OQIIEIDc_qRieR5zG_uruX4Plp1hON5mGIoDG_QAiPufIXrpAQ/exec",

  // ריק = ההזמנה בצרפתית שבנויה בתוך הדף (מומלץ, חדה בכל טלפון).
  // אפשר במקום זה לשים שם של קובץ תמונה באותה תיקייה, למשל "invitation.jpg".
  invitation: "",

  // שמות הזוג (מופיעים בדף הניהול ובהודעת הוואטסאפ)
  couple: "Ambre & Aviel",

  // תאריך אחרון לאישור, בצרפתית. למשל: "avant le 15 février 2027". אפשר להשאיר ריק.
  deadline: "",

  // שאלות נוספות בטופס (true = להציג, false = להסתיר)
  askDiet: true,          // העדפה תזונתית ואלרגיות
  askAccommodation: true, // האם צריכים עזרה בלינה או הסעה בישראל
  askPhone: true,         // טלפון / וואטסאפ

  maxPerGuest: 10         // מקסימום אנשים בתשובה אחת
};
