/* ==========================================================================
   Sudan National Results Portal — i18n engine
   Two languages: ar (RTL, default) and en (LTR). Every static string in the
   markup is looked up by key via data-i18n* attributes; dynamic/list content
   (news, FAQ, leaderboard, states...) is rendered by page scripts reading
   SNRP_LANG directly from data.js records' { ar, en } pairs.
   ========================================================================== */

const SNRP_I18N = {
  ar: {
    "meta.dir": "rtl",
    "meta.langName": "العربية",
    "meta.switchTo": "English",

    "brand.country": "جمهورية السودان",
    "brand.ministry": "وزارة التربية والتعليم",

    "nav.home": "الرئيسية",
    "nav.search": "الاستعلام عن النتيجة",
    "nav.top": "الأوائل",
    "nav.stats": "الإحصائيات",
    "nav.news": "الأخبار والإعلانات",
    "nav.inquiries": "الاستفسارات",
    "nav.menu": "القائمة",

    "footer.about": "البوابة الرسمية والوحيدة المعتمدة لاستخراج نتائج الشهادات القومية في السودان.",
    "footer.quicklinks": "روابط سريعة",
    "footer.support": "الدعم والمساندة",
    "footer.contactTitle": "تواصل معنا",
    "footer.faq": "الأسئلة الشائعة",
    "footer.terms": "شروط الاستخدام",
    "footer.privacy": "سياسة الخصوصية",
    "footer.address": "الخرطوم، السودان",
    "footer.rights": "جميع الحقوق محفوظة لوزارة التربية والتعليم - جمهورية السودان",
    "footer.devCredit": "تصميم وتطوير",
    "footer.devRole": "مطور ومؤسس المشروع",

    "skip.content": "الانتقال إلى المحتوى الرئيسي",

    "common.demo": "عرض تجريبي: البيانات المعروضة لأغراض التوضيح فقط",
    "common.back": "رجوع",
    "common.viewAll": "عرض الكل",

    "home.banner": "بدأ استقبال طلبات المراجعة حتى 30 أغسطس عبر بوابة الاستفسارات.",
    "home.hero.title": "نتائج امتحانات الشهادة الثانوية وشهادة الأساس",
    "home.hero.subtitle": "منصة رسمية موحّدة للاستعلام عن النتائج على مستوى جمهورية السودان",
    "home.badge.available": "متاحة",
    "home.cardA.title": "الشهادة الثانوية (السودانية)",
    "home.cardA.desc": "دفعة 2026 — النتيجة متاحة الآن بجميع ولايات السودان.",
    "home.cardB.title": "شهادة الأساس",
    "home.cardB.desc": "دفعة 2026 — تم رفع جميع النتائج للمراكز والولايات المعتمدة.",
    "home.cardCta": "الاستعلام عن النتيجة",
    "home.stats.total": "إجمالي المتقدمين",
    "home.stats.pass": "نسبة النجاح العامة",
    "home.stats.updated": "آخر تحديث للنظام",
    "home.guide.title": "دليل الاستخدام",
    "home.guide.step1": "أدخل رقم الجلوس الخاص بالطالب بشكل صحيح (بالأرقام الإنجليزية).",
    "home.guide.step2": "اختر العام الدراسي والولاية التابع لها الطالب من القوائم المنسدلة.",
    "home.guide.step3": "اضغط على \"عرض النتيجة\" للحصول على كشف الدرجات المعتمد مبدئياً.",
    "home.app.title": "تطبيق النتائج",
    "home.app.desc": "احصل على تنبيهات فورية عند صدور النتائج عبر تطبيق الوزارة الرسمي.",
    "home.app.cta": "تحميل التطبيق",
    "home.news.title": "آخر الأخبار والإعلانات",
    "home.top.title": "أوائل الجمهورية",

    "search.pageTitle": "الاستعلام عن النتيجة | بوابة النتائج - جمهورية السودان",
    "search.title": "الاستعلام عن النتيجة",
    "search.examChip": "الشهادة الثانوية 2026",
    "search.tab.seat": "رقم الجلوس",
    "search.tab.name": "الاسم الرباعي",
    "search.tab.national": "الرقم الوطني",
    "search.seat.label": "رقم الجلوس",
    "search.seat.placeholder": "أدخل 8 أرقام",
    "search.state.label": "الولاية",
    "search.state.placeholder": "اختر الولاية",
    "search.locality.label": "المحلية",
    "search.locality.placeholder": "اختر المحلية",
    "search.year.label": "سنة الامتحان",
    "search.name.label": "الاسم الرباعي",
    "search.name.placeholder": "أدخل اسم الطالب رباعياً كما هو في الاستمارة",
    "search.national.label": "الرقم الوطني",
    "search.national.hint": "يجب مطابقة الرقم الوطني الموجود بشهادة الميلاد",
    "search.captcha": "أنا لست برنامجاً آلياً",
    "search.submit": "عرض النتيجة",
    "search.loading": "جارِ البحث...",
    "search.help": "تواجه مشكلة؟ راجع",
    "search.help.guide": "دليل الاستعلام",
    "search.help.or": "أو",
    "search.help.contact": "تواصل مع إدارة الامتحانات",
    "search.error.seat": "يرجى إدخال رقم جلوس صحيح مكوّن من 8 أرقام.",
    "search.error.name": "يرجى إدخال الاسم الرباعي كاملاً.",
    "search.error.national": "يرجى إدخال رقم وطني صحيح.",
    "search.error.captcha": "يرجى تأكيد أنك لست برنامجاً آلياً.",

    "breadcrumb.home": "الرئيسية",
    "breadcrumb.search": "الاستعلام عن النتيجة",
    "breadcrumb.result": "عرض النتيجة",

    "result.pageTitle": "نتيجة الطالب | بوابة النتائج - جمهورية السودان",
    "result.print": "طباعة النسخة الرسمية",
    "result.pass": "ناجح",
    "result.fail": "راسب",
    "result.certTitle": "شهادة إتمام المرحلة الثانوية - الدور الأول",
    "result.seatLabel": "رقم الجلوس",
    "result.state": "الولاية",
    "result.locality": "المحلية",
    "result.school": "المدرسة",
    "result.section": "القسم",
    "result.year": "سنة الامتحان",
    "result.gender": "الجنس",
    "result.gender.m": "ذكر",
    "result.gender.f": "أنثى",
    "result.section.science": "علمي",
    "result.table.subject": "المادة",
    "result.table.score": "الدرجة",
    "result.table.max": "المجموع الكلي",
    "result.table.grade": "التقدير",
    "result.summary.total": "المجموع الكلي",
    "result.summary.percentage": "النسبة المئوية",
    "result.summary.overall": "التقدير العام",
    "result.rank.school": "الترتيب على المدرسة",
    "result.rank.state": "الترتيب على الولاية",
    "result.rank.national": "الترتيب القومي",
    "result.action.save": "حفظ النتيجة",
    "result.action.pdf": "تحميل PDF",
    "result.action.share": "مشاركة",
    "result.disclaimerLabel": "إخلاء مسؤولية:",
    "result.disclaimer": "هذه النتيجة استرشادية فقط ولا تعتبر مستنداً رسمياً للقبول الجامعي. للحصول على الشهادة الموثقة، يرجى مراجعة مكاتب وزارة التربية والتعليم.",
    "result.verification": "رمز التحقق",
    "result.analysis.title": "تحليل الأداء",
    "result.analysis.desc": "أداء الطالب في المواد العلمية يتفوق على متوسط أداء الولاية لهذا العام.",
    "result.analysis.cta": "عرض التحليل المفصل",
    "result.admission.title": "فرص القبول",
    "result.admission.descPass": "بناءً على النسبة المحرزة، يتأهل الطالب للتقديم في كليات مرموقة بالجامعات السودانية.",
    "result.admission.descFail": "يمكن للطالب التقديم للدور الثاني أو الالتحاق بمسارات التعليم الفني البديلة.",
    "result.admission.cta": "دليل القبول 2026",
    "result.verify.title": "توثيق الشهادة",
    "result.verify.desc": "يمكنك الآن البدء في إجراءات التوثيق الإلكتروني للشهادة عبر منصة \"سودان رقمي\" باستخدام رقم الجلوس الموضح أعلاه.",
    "result.verify.cta": "ابدأ التوثيق الآن",
    "result.newSearch": "استعلام جديد",
    "result.notFound.title": "لم يتم العثور على نتيجة",
    "result.notFound.desc": "تعذر العثور على نتيجة مطابقة لبيانات البحث. تأكد من صحة البيانات المدخلة أو حاول مرة أخرى.",

    "top.pageTitle": "الأوائل | بوابة النتائج - جمهورية السودان",
    "top.title": "أوائل الجمهورية",
    "top.subtitle": "الطلاب العشرة الأوائل على مستوى جمهورية السودان لدفعة 2026",
    "top.filter.all": "كل الولايات",
    "top.table.rank": "الترتيب",
    "top.table.name": "اسم الطالب",
    "top.table.seat": "رقم الجلوس",
    "top.table.school": "المدرسة",
    "top.table.state": "الولاية",
    "top.table.percentage": "النسبة",

    "stats.pageTitle": "الإحصائيات | بوابة النتائج - جمهورية السودان",
    "stats.title": "إحصائيات النتائج",
    "stats.subtitle": "نظرة عامة على نتائج الشهادة الثانوية لدفعة 2026 على مستوى الجمهورية",
    "stats.total": "إجمالي المتقدمين",
    "stats.passed": "إجمالي الناجحين",
    "stats.failed": "إجمالي الراسبين",
    "stats.passRate": "نسبة النجاح",
    "stats.byGender.title": "التوزيع حسب النوع",
    "stats.male": "ذكور",
    "stats.female": "إناث",
    "stats.byState.title": "نسبة النجاح حسب الولاية (أعلى 8 ولايات)",
    "stats.bySubject.title": "متوسط الدرجات حسب المادة",
    "stats.grades.title": "توزيع التقديرات العامة",

    "news.pageTitle": "الأخبار والإعلانات | بوابة النتائج - جمهورية السودان",
    "news.title": "الأخبار والإعلانات",
    "news.subtitle": "آخر المستجدات والإعلانات الرسمية من وزارة التربية والتعليم",
    "news.readMore": "قراءة المزيد",

    "inq.pageTitle": "الاستفسارات | بوابة النتائج - جمهورية السودان",
    "inq.title": "الاستفسارات والدعم",
    "inq.subtitle": "نجيب على أكثر الأسئلة شيوعاً، ويمكنك أيضاً مراسلتنا مباشرة",
    "inq.faq.title": "الأسئلة الشائعة",
    "inq.contact.title": "أرسل استفسارك",
    "inq.contact.name": "الاسم الكامل",
    "inq.contact.email": "البريد الإلكتروني",
    "inq.contact.type": "نوع الطلب",
    "inq.contact.type.general": "استفسار عام",
    "inq.contact.type.review": "مراجعة أوراق",
    "inq.contact.type.technical": "مشكلة تقنية",
    "inq.contact.subject": "الموضوع",
    "inq.contact.message": "الرسالة",
    "inq.contact.submit": "إرسال الطلب",
    "inq.contact.success": "تم إرسال استفسارك بنجاح، سيتم الرد عليك عبر البريد الإلكتروني خلال 3 أيام عمل.",
    "inq.info.title": "معلومات التواصل",
    "inq.info.email": "info@moe.gov.sd",
    "inq.info.hotline": "الخط الساخن",
    "inq.info.address": "مبنى الوزارة، الخرطوم، جمهورية السودان",
    "inq.info.hours": "الأحد - الخميس، 8:00 ص - 3:00 م"
  },

  en: {
    "meta.dir": "ltr",
    "meta.langName": "English",
    "meta.switchTo": "العربية",

    "brand.country": "Republic of Sudan",
    "brand.ministry": "Ministry of Education",

    "nav.home": "Home",
    "nav.search": "Check Result",
    "nav.top": "Top Students",
    "nav.stats": "Statistics",
    "nav.news": "News & Announcements",
    "nav.inquiries": "Inquiries",
    "nav.menu": "Menu",

    "footer.about": "The official and sole authorized portal for retrieving national certificate results in Sudan.",
    "footer.quicklinks": "Quick Links",
    "footer.support": "Support",
    "footer.contactTitle": "Contact Us",
    "footer.faq": "FAQ",
    "footer.terms": "Terms of Use",
    "footer.privacy": "Privacy Policy",
    "footer.address": "Khartoum, Sudan",
    "footer.rights": "All rights reserved to the Ministry of Education - Republic of Sudan",
    "footer.devCredit": "Designed & Developed by",
    "footer.devRole": "Developer & Founder of the Project",

    "skip.content": "Skip to main content",

    "common.demo": "Demo preview: the data shown is for illustration purposes only",
    "common.back": "Back",
    "common.viewAll": "View All",

    "home.banner": "Result review requests are now open until August 30 via the Inquiries portal.",
    "home.hero.title": "Secondary & Basic Certificate Examination Results",
    "home.hero.subtitle": "The official unified platform for checking examination results across the Republic of Sudan",
    "home.badge.available": "Available",
    "home.cardA.title": "Sudanese Secondary Certificate",
    "home.cardA.desc": "2026 batch — results are now available in all Sudanese states.",
    "home.cardB.title": "Basic Education Certificate",
    "home.cardB.desc": "2026 batch — all results have been uploaded for approved centers and states.",
    "home.cardCta": "Check Your Result",
    "home.stats.total": "Total Candidates",
    "home.stats.pass": "Overall Pass Rate",
    "home.stats.updated": "Last System Update",
    "home.guide.title": "How to Use",
    "home.guide.step1": "Enter the student's seat number correctly (using English digits).",
    "home.guide.step2": "Select the academic year and the student's state from the drop-down lists.",
    "home.guide.step3": "Click \"View Result\" to get the provisional grade report.",
    "home.app.title": "Results App",
    "home.app.desc": "Get instant alerts when results are released via the ministry's official app.",
    "home.app.cta": "Download the App",
    "home.news.title": "Latest News & Announcements",
    "home.top.title": "National Top Students",

    "search.pageTitle": "Check Result | Sudan National Results Portal",
    "search.title": "Check Your Result",
    "search.examChip": "Secondary Certificate 2026",
    "search.tab.seat": "Seat Number",
    "search.tab.name": "Full Name",
    "search.tab.national": "National ID",
    "search.seat.label": "Seat Number",
    "search.seat.placeholder": "Enter 8 digits",
    "search.state.label": "State",
    "search.state.placeholder": "Select State",
    "search.locality.label": "Locality",
    "search.locality.placeholder": "Select Locality",
    "search.year.label": "Exam Year",
    "search.name.label": "Full Name",
    "search.name.placeholder": "Enter the student's full name as on the form",
    "search.national.label": "National ID",
    "search.national.hint": "Must match the national ID on the birth certificate",
    "search.captcha": "I am not a robot",
    "search.submit": "View Result",
    "search.loading": "Searching...",
    "search.help": "Having trouble? Check the",
    "search.help.guide": "inquiry guide",
    "search.help.or": "or",
    "search.help.contact": "contact the examinations department",
    "search.error.seat": "Please enter a valid 8-digit seat number.",
    "search.error.name": "Please enter the full name.",
    "search.error.national": "Please enter a valid national ID.",
    "search.error.captcha": "Please confirm you are not a robot.",

    "breadcrumb.home": "Home",
    "breadcrumb.search": "Check Result",
    "breadcrumb.result": "View Result",

    "result.pageTitle": "Student Result | Sudan National Results Portal",
    "result.print": "Print Official Copy",
    "result.pass": "Pass",
    "result.fail": "Fail",
    "result.certTitle": "Secondary Stage Completion Certificate - First Round",
    "result.seatLabel": "Seat Number",
    "result.state": "State",
    "result.locality": "Locality",
    "result.school": "School",
    "result.section": "Section",
    "result.year": "Exam Year",
    "result.gender": "Gender",
    "result.gender.m": "Male",
    "result.gender.f": "Female",
    "result.section.science": "Science",
    "result.table.subject": "Subject",
    "result.table.score": "Score",
    "result.table.max": "Full Mark",
    "result.table.grade": "Grade",
    "result.summary.total": "Total Score",
    "result.summary.percentage": "Percentage",
    "result.summary.overall": "Overall Grade",
    "result.rank.school": "School Rank",
    "result.rank.state": "State Rank",
    "result.rank.national": "National Rank",
    "result.action.save": "Save Result",
    "result.action.pdf": "Download PDF",
    "result.action.share": "Share",
    "result.disclaimerLabel": "Disclaimer:",
    "result.disclaimer": "This result is provisional and is not an official document for university admission. For the certified certificate, please visit Ministry of Education offices.",
    "result.verification": "Verification Code",
    "result.analysis.title": "Performance Analysis",
    "result.analysis.desc": "The student's performance in science subjects exceeds this year's state average.",
    "result.analysis.cta": "View Detailed Analysis",
    "result.admission.title": "Admission Opportunities",
    "result.admission.descPass": "Based on the achieved percentage, the student qualifies to apply to prestigious faculties at Sudanese universities.",
    "result.admission.descFail": "The student may apply for the second round or enroll in alternative technical education tracks.",
    "result.admission.cta": "2026 Admission Guide",
    "result.verify.title": "Certificate Verification",
    "result.verify.desc": "You can now start the electronic verification process for the certificate via the \"Digital Sudan\" platform using the seat number shown above.",
    "result.verify.cta": "Start Verification",
    "result.newSearch": "New Search",
    "result.notFound.title": "No Result Found",
    "result.notFound.desc": "No result matching the search details could be found. Please make sure the entered data is correct, or try again.",

    "top.pageTitle": "Top Students | Sudan National Results Portal",
    "top.title": "National Top Students",
    "top.subtitle": "The top 10 students across the Republic of Sudan for the 2026 batch",
    "top.filter.all": "All States",
    "top.table.rank": "Rank",
    "top.table.name": "Student Name",
    "top.table.seat": "Seat Number",
    "top.table.school": "School",
    "top.table.state": "State",
    "top.table.percentage": "Percentage",

    "stats.pageTitle": "Statistics | Sudan National Results Portal",
    "stats.title": "Results Statistics",
    "stats.subtitle": "An overview of the 2026 Secondary Certificate results nationwide",
    "stats.total": "Total Candidates",
    "stats.passed": "Total Passed",
    "stats.failed": "Total Failed",
    "stats.passRate": "Pass Rate",
    "stats.byGender.title": "Distribution by Gender",
    "stats.male": "Male",
    "stats.female": "Female",
    "stats.byState.title": "Pass Rate by State (Top 8)",
    "stats.bySubject.title": "Average Score by Subject",
    "stats.grades.title": "Overall Grade Distribution",

    "news.pageTitle": "News & Announcements | Sudan National Results Portal",
    "news.title": "News & Announcements",
    "news.subtitle": "The latest updates and official announcements from the Ministry of Education",
    "news.readMore": "Read More",

    "inq.pageTitle": "Inquiries | Sudan National Results Portal",
    "inq.title": "Inquiries & Support",
    "inq.subtitle": "Answers to the most common questions, and you can also reach us directly",
    "inq.faq.title": "Frequently Asked Questions",
    "inq.contact.title": "Send Your Inquiry",
    "inq.contact.name": "Full Name",
    "inq.contact.email": "Email Address",
    "inq.contact.type": "Request Type",
    "inq.contact.type.general": "General Inquiry",
    "inq.contact.type.review": "Paper Review",
    "inq.contact.type.technical": "Technical Issue",
    "inq.contact.subject": "Subject",
    "inq.contact.message": "Message",
    "inq.contact.submit": "Send Request",
    "inq.contact.success": "Your inquiry has been sent successfully. You will receive a reply by email within 3 business days.",
    "inq.info.title": "Contact Information",
    "inq.info.email": "info@moe.gov.sd",
    "inq.info.hotline": "Hotline",
    "inq.info.address": "Ministry Building, Khartoum, Republic of Sudan",
    "inq.info.hours": "Sunday - Thursday, 8:00 AM - 3:00 PM"
  }
};

const SNRP_LANG_KEY = "snrp-lang";
const SNRP_THEME_KEY = "snrp-theme";

function snrpGetLang() {
  return localStorage.getItem(SNRP_LANG_KEY) || "ar";
}

function snrpT(key) {
  const lang = snrpGetLang();
  return (SNRP_I18N[lang] && SNRP_I18N[lang][key]) || (SNRP_I18N.ar[key] || key);
}

function snrpApplyTranslations(root) {
  const scope = root || document;
  const lang = snrpGetLang();
  const dict = SNRP_I18N[lang];

  scope.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) el.textContent = dict[key];
  });
  scope.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  });
  scope.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (dict[key] !== undefined) el.setAttribute("placeholder", dict[key]);
  });
  scope.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const key = el.getAttribute("data-i18n-aria");
    if (dict[key] !== undefined) el.setAttribute("aria-label", dict[key]);
  });
  scope.querySelectorAll("[data-i18n-title]").forEach((el) => {
    const key = el.getAttribute("data-i18n-title");
    if (dict[key] !== undefined) el.setAttribute("title", dict[key]);
  });

  const titleKey = document.body.getAttribute("data-page-title");
  if (titleKey) document.title = snrpT(titleKey);
}

function snrpSetLanguage(lang) {
  localStorage.setItem(SNRP_LANG_KEY, lang);
  const dir = SNRP_I18N[lang]["meta.dir"];
  document.documentElement.setAttribute("lang", lang);
  document.documentElement.setAttribute("dir", dir);
  snrpApplyTranslations(document);
  document.dispatchEvent(new CustomEvent("snrp:langchange", { detail: { lang, dir } }));
}

function snrpToggleLanguage() {
  const next = snrpGetLang() === "ar" ? "en" : "ar";
  snrpSetLanguage(next);
}

function snrpInitTheme() {
  const theme = localStorage.getItem(SNRP_THEME_KEY) || "light";
  document.documentElement.classList.toggle("dark", theme === "dark");
}

function snrpToggleTheme() {
  const isDark = document.documentElement.classList.toggle("dark");
  localStorage.setItem(SNRP_THEME_KEY, isDark ? "dark" : "light");
}

/* Apply language/dir as early as possible to avoid a flash of the wrong direction. */
(function snrpBootLang() {
  const lang = snrpGetLang();
  document.documentElement.setAttribute("lang", lang);
  document.documentElement.setAttribute("dir", SNRP_I18N[lang]["meta.dir"]);
  snrpInitTheme();
})();
