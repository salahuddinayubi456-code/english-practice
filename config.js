// ===== Site settings =====
// Paste the Google Apps Script Web App URL into API_URL.
// While API_URL is empty, the site runs in DEMO mode (data is saved only on this computer).
window.APP_CONFIG = {
  API_URL: "https://script.google.com/macros/s/AKfycbw-s1viJ6Wb-egepfAR5g10i2-7dZQ6ElkpDA9UQMeDji1ZG8ktUuiwuL6gzHHNPfQF/exec",

  // Names and ids must match the "Students" tab in the Google Sheet.
  STUDENTS: [
    { id: "s1", name: "Sotuda Jan" },
    { id: "s2", name: "Marwa Jan" },
    { id: "s3", name: "Adila Jan" },
    { id: "s4", name: "Farwah Jan" }
  ],

  // Demo mode only. In live mode, PINs are stored in the Google Sheet.
  DEMO_PINS: { s1: "1111", s2: "2222", s3: "3333", s4: "4444" },
  DEMO_ADMIN_PIN: "9999",

  DAILY_GOAL_MINUTES: 30,

  // Score needed on a lesson to open the next one.
  LESSON_PASS_SCORE: 0.8,
  // Max new lessons per day (0 = no limit: they can study as much as they can pass).
  NEW_LESSONS_PER_DAY: 0,

  // Lessons per level before the final exam opens (exam needs 70% to pass).
  LESSONS_PER_LEVEL: 60,

  // Days off: 0 = Sunday ... 5 = Friday, 6 = Saturday. Days off do not break the streak.
  REST_DAYS: [5]
};
