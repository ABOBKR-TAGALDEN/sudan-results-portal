/* Shared mock data for the portal demo. Every record carries { ar, en } pairs
   so a single source can render in whichever language is active. */

const SNRP_STATES = [
  { id: "khartoum", ar: "الخرطوم", en: "Khartoum" },
  { id: "gezira", ar: "الجزيرة", en: "Al Jazirah" },
  { id: "river-nile", ar: "نهر النيل", en: "River Nile" },
  { id: "northern", ar: "الشمالية", en: "Northern" },
  { id: "red-sea", ar: "البحر الأحمر", en: "Red Sea" },
  { id: "kassala", ar: "كسلا", en: "Kassala" },
  { id: "gedaref", ar: "القضارف", en: "Gedaref" },
  { id: "sennar", ar: "سنار", en: "Sennar" },
  { id: "white-nile", ar: "النيل الأبيض", en: "White Nile" },
  { id: "blue-nile", ar: "النيل الأزرق", en: "Blue Nile" },
  { id: "n-kordofan", ar: "شمال كردفان", en: "North Kordofan" },
  { id: "s-kordofan", ar: "جنوب كردفان", en: "South Kordofan" },
  { id: "w-kordofan", ar: "غرب كردفان", en: "West Kordofan" },
  { id: "n-darfur", ar: "شمال دارفور", en: "North Darfur" },
  { id: "s-darfur", ar: "جنوب دارفور", en: "South Darfur" },
  { id: "e-darfur", ar: "شرق دارفور", en: "East Darfur" },
  { id: "w-darfur", ar: "غرب دارفور", en: "West Darfur" },
  { id: "c-darfur", ar: "وسط دارفور", en: "Central Darfur" }
];

const SNRP_LOCALITIES = {
  khartoum: [
    { ar: "الخرطوم", en: "Khartoum" },
    { ar: "بحري", en: "Bahri" },
    { ar: "أم درمان", en: "Omdurman" },
    { ar: "كرري", en: "Karari" },
    { ar: "جبل أولياء", en: "Jabal Awlia" }
  ],
  gezira: [
    { ar: "ود مدني الكبرى", en: "Greater Wad Madani" },
    { ar: "الكاملين", en: "Al Kamlin" },
    { ar: "المناقل", en: "Al Managil" }
  ]
};

const SNRP_SUBJECTS = [
  { ar: "التربية الإسلامية", en: "Islamic Education", max: 50 },
  { ar: "اللغة العربية", en: "Arabic Language", max: 100 },
  { ar: "اللغة الإنجليزية", en: "English Language", max: 100 },
  { ar: "الرياضيات المتخصصة", en: "Advanced Mathematics", max: 100 },
  { ar: "الفيزياء", en: "Physics", max: 100 },
  { ar: "الكيمياء", en: "Chemistry", max: 100 },
  { ar: "الأحياء", en: "Biology", max: 100 }
];

const SNRP_NAME_POOL = [
  { ar: "أحمد محمد المصطفى عثمان", en: "Ahmed Mohamed Al-Mustafa Osman" },
  { ar: "فاطمة عبدالله الطيب حامد", en: "Fatima Abdullah Al-Tayeb Hamid" },
  { ar: "محمد الحسن إبراهيم آدم", en: "Mohamed Al-Hassan Ibrahim Adam" },
  { ar: "مريم عثمان الفاتح بشير", en: "Mariam Osman Al-Fatih Bashir" },
  { ar: "عمر جعفر النور الشيخ", en: "Omar Jaafar Al-Nour Al-Sheikh" },
  { ar: "آلاء صديق كمال الدين", en: "Alaa Siddig Kamal Al-Din" },
  { ar: "خالد إدريس حسن يوسف", en: "Khalid Idris Hassan Youssef" },
  { ar: "سارة الطاهر محجوب زين العابدين", en: "Sara Al-Taher Mahjoub Zain Al-Abideen" }
];

const SNRP_NEWS = [
  {
    date: "2026-06-15",
    tag: { ar: "إعلان رسمي", en: "Official Notice" },
    title: { ar: "صدور نتائج الشهادة الثانوية للدورة 2026", en: "2026 Secondary Certificate Results Released" },
    excerpt: {
      ar: "أعلنت وزارة التربية والتعليم عن صدور نتائج امتحانات الشهادة الثانوية للدورة الحالية، ويمكن للطلاب الاستعلام عنها فوراً عبر البوابة.",
      en: "The Ministry of Education has announced the release of this year's Secondary Certificate results. Students can check their results immediately through the portal."
    }
  },
  {
    date: "2026-06-10",
    tag: { ar: "إرشادات", en: "Guidance" },
    title: { ar: "دليل تقديم طلبات المراجعة والتظلمات", en: "Guide to Submitting Review & Grievance Requests" },
    excerpt: {
      ar: "تفاصيل خطوات تقديم طلب مراجعة الأوراق الامتحانية عبر بوابة الاستفسارات، والمهلة النهائية لاستقبال الطلبات.",
      en: "Steps for submitting an exam-paper review request via the Inquiries portal, along with the final deadline for submissions."
    }
  },
  {
    date: "2026-06-02",
    tag: { ar: "شهادة الأساس", en: "Basic Certificate" },
    title: { ar: "رفع نتائج شهادة الأساس لجميع الولايات", en: "Basic Education Certificate Results Now Live Nationwide" },
    excerpt: {
      ar: "تم الانتهاء من رفع نتائج شهادة الأساس لكافة المراكز والولايات المعتمدة، مع دعم كامل للاستعلام بالاسم أو الرقم الوطني.",
      en: "Basic Education Certificate results have been uploaded for all approved centers and states, with full support for name or national-ID lookup."
    }
  },
  {
    date: "2026-05-20",
    tag: { ar: "تنبيه أمني", en: "Security Notice" },
    title: { ar: "تحذير من المواقع الوهمية المنتحلة للبوابة", en: "Warning Against Fraudulent Look-Alike Result Sites" },
    excerpt: {
      ar: "تحذر الوزارة الطلاب وأولياء الأمور من التعامل مع أي موقع غير البوابة الرسمية للاستعلام عن النتائج.",
      en: "The Ministry warns students and parents against using any site other than this official portal to check results."
    }
  },
  {
    date: "2026-05-05",
    tag: { ar: "الأوائل", en: "Top Students" },
    title: { ar: "تكريم الأوائل على مستوى الجمهورية", en: "National Honoring Ceremony for Top-Ranking Students" },
    excerpt: {
      ar: "أقامت الوزارة حفلاً لتكريم الطلاب الأوائل على مستوى الولايات والجمهورية بحضور كبار المسؤولين.",
      en: "The Ministry held a ceremony honoring the top-ranking students at state and national levels, attended by senior officials."
    }
  },
  {
    date: "2026-04-28",
    tag: { ar: "تطبيق الجوال", en: "Mobile App" },
    title: { ar: "إطلاق النسخة الجديدة من تطبيق النتائج", en: "New Version of the Results Mobile App Launched" },
    excerpt: {
      ar: "يتيح التطبيق الجديد تنبيهات فورية بصدور النتائج، وحفظ كشوف الدرجات دون الحاجة للاتصال بالإنترنت.",
      en: "The new app provides instant alerts when results are released and lets you save grade reports for offline access."
    }
  }
];

const SNRP_FAQ = [
  {
    q: { ar: "كيف يمكنني الاستعلام عن نتيجتي؟", en: "How can I check my result?" },
    a: {
      ar: "توجه إلى صفحة \"الاستعلام عن النتيجة\" واختر إحدى طرق البحث (رقم الجلوس، الاسم الرباعي، أو الرقم الوطني)، ثم أدخل البيانات المطلوبة واضغط على زر عرض النتيجة.",
      en: "Go to the \"Check Result\" page, choose a search method (seat number, full name, or national ID), enter the required details, then press View Result."
    }
  },
  {
    q: { ar: "هل النتيجة الظاهرة في الموقع رسمية؟", en: "Is the result shown on the site official?" },
    a: {
      ar: "النتيجة استرشادية ومبدئية لتسهيل الاطلاع السريع، وتُعتمد الشهادة الرسمية الموثقة من مكاتب وزارة التربية والتعليم.",
      en: "The result shown is provisional and intended for quick reference. The officially certified document is issued by Ministry of Education offices."
    }
  },
  {
    q: { ar: "نسيت رقم الجلوس، ماذا أفعل؟", en: "I forgot my seat number, what should I do?" },
    a: {
      ar: "يمكنك الاستعلام باستخدام الاسم الرباعي أو الرقم الوطني من خلال التبويبات المتاحة في صفحة الاستعلام.",
      en: "You can search using your full name or national ID instead, from the tabs available on the Check Result page."
    }
  },
  {
    q: { ar: "كيف أقدم طلب مراجعة للأوراق الامتحانية؟", en: "How do I submit an exam-paper review request?" },
    a: {
      ar: "عبر صفحة \"الاستفسارات\"، يمكنك تعبئة نموذج التواصل وتحديد نوع الطلب كـ\"مراجعة أوراق\" مع ذكر رقم الجلوس والمواد المطلوبة.",
      en: "On the \"Inquiries\" page, fill out the contact form, select \"Paper Review\" as the request type, and include your seat number and the subjects concerned."
    }
  },
  {
    q: { ar: "متى يتم تحديث الإحصائيات؟", en: "When are the statistics updated?" },
    a: {
      ar: "تُحدَّث صفحة الإحصائيات آلياً كل 24 ساعة خلال فترة إعلان النتائج الرسمية.",
      en: "The statistics page is refreshed automatically every 24 hours during the official results period."
    }
  },
  {
    q: { ar: "هل يمكنني تحميل كشف الدرجات كملف PDF؟", en: "Can I download the grade report as a PDF?" },
    a: {
      ar: "نعم، بعد عرض النتيجة يمكنك استخدام زر \"تحميل PDF\" أو زر الطباعة للحصول على نسخة قابلة للحفظ.",
      en: "Yes, once your result is displayed you can use the \"Download PDF\" or Print button to get a savable copy."
    }
  }
];

/* Mock national statistics for the Statistics page. */
const SNRP_STATS = {
  total: 612430,
  passed: 437275,
  failed: 175155,
  male: 318830,
  female: 293600,
  byState: [
    { state: SNRP_STATES[0], rate: 78.2 },
    { state: SNRP_STATES[1], rate: 74.6 },
    { state: SNRP_STATES[4], rate: 72.9 },
    { state: SNRP_STATES[2], rate: 71.4 },
    { state: SNRP_STATES[5], rate: 69.8 },
    { state: SNRP_STATES[8], rate: 68.3 },
    { state: SNRP_STATES[6], rate: 66.1 },
    { state: SNRP_STATES[13], rate: 58.7 }
  ],
  bySubject: [
    { subject: SNRP_SUBJECTS[0], avg: 82 },
    { subject: SNRP_SUBJECTS[1], avg: 74 },
    { subject: SNRP_SUBJECTS[2], avg: 68 },
    { subject: SNRP_SUBJECTS[3], avg: 65 },
    { subject: SNRP_SUBJECTS[4], avg: 70 },
    { subject: SNRP_SUBJECTS[5], avg: 63 },
    { subject: SNRP_SUBJECTS[6], avg: 76 }
  ],
  grades: [
    { key: { ar: "ممتاز", en: "Excellent" }, pct: 14, color: "#006e27" },
    { key: { ar: "جيد جداً", en: "Very Good" }, pct: 22, color: "#7cdb84" },
    { key: { ar: "جيد", en: "Good" }, pct: 28, color: "#cea72c" },
    { key: { ar: "مقبول", en: "Pass" }, pct: 21, color: "#a70025" },
    { key: { ar: "راسب", en: "Fail" }, pct: 15, color: "#5c3f3f" }
  ]
};

/* Ranked mock leaderboard, sorted by percentage descending. */
const SNRP_TOP_STUDENTS = [
  { rank: 1, seat: "2201455", name: SNRP_NAME_POOL[1], state: SNRP_STATES[0], school: { ar: "مدرسة الفاروق الثانوية", en: "Al-Farouk Secondary School" }, percentage: 97.8 },
  { rank: 2, seat: "2245012", name: SNRP_NAME_POOL[4], state: SNRP_STATES[1], school: { ar: "ثانوة الجزيرة النموذجية", en: "Gezira Model Secondary" }, percentage: 97.2 },
  { rank: 3, seat: "2298734", name: SNRP_NAME_POOL[3], state: SNRP_STATES[0], school: { ar: "مدرسة الخرطوم الأهلية", en: "Khartoum National School" }, percentage: 96.9 },
  { rank: 4, seat: "2213890", name: SNRP_NAME_POOL[6], state: SNRP_STATES[5], school: { ar: "ثانوية كسلا الشرقية", en: "East Kassala Secondary" }, percentage: 96.5 },
  { rank: 5, seat: "2276541", name: SNRP_NAME_POOL[5], state: SNRP_STATES[2], school: { ar: "ثانوية عطبرة النموذجية", en: "Atbara Model Secondary" }, percentage: 96.1 },
  { rank: 6, seat: "2254890", name: SNRP_NAME_POOL[0], state: SNRP_STATES[0], school: { ar: "مدرسة النيل النموذجية", en: "Al-Nile Model School" }, percentage: 95.8 },
  { rank: 7, seat: "2231099", name: SNRP_NAME_POOL[7], state: SNRP_STATES[4], school: { ar: "ثانوية بورتسودان الأهلية", en: "Port Sudan National Secondary" }, percentage: 95.4 },
  { rank: 8, seat: "2267123", name: SNRP_NAME_POOL[2], state: SNRP_STATES[8], school: { ar: "ثانوية ربك الحكومية", en: "Rabak Government Secondary" }, percentage: 95.0 },
  { rank: 9, seat: "2288456", name: SNRP_NAME_POOL[1], state: SNRP_STATES[6], school: { ar: "ثانوية القضارف النموذجية", en: "Gedaref Model Secondary" }, percentage: 94.7 },
  { rank: 10, seat: "2219087", name: SNRP_NAME_POOL[4], state: SNRP_STATES[9], school: { ar: "ثانوية الدمازين", en: "Al-Damazin Secondary" }, percentage: 94.3 }
];
