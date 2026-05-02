const features = {
  rosters: {
    tab: "قوائم طلاب المواد",
    icon: "👥",
    badge: "الخطوة الأولى",
    title: "قوائم طلاب المواد قبل توليد البرنامج",
    description:
      "يرفع المسؤول طلاب كل مادة كمستجدين وحملة، ثم يحدد القائمة كجاهزة. يستخدمها النظام لاكتشاف تعارضات الطلاب قبل إنشاء البرنامج الرسمي.",
    cards: [
      ["قوائم جاهزة", "18", "bg-emerald"],
      ["إجمالي الطلاب", "615", "bg-blue"],
      ["طلاب حملة", "87", "bg-amber"],
    ],
    bullets: ["استيراد Excel", "تمييز مستجد/حملة", "منع التكرار", "حالة جاهزة/مستخدمة"],
    summary: "رفع الطلاب المستجدين والحملة قبل توليد البرنامج لمنع التعارضات الحقيقية.",
  },
  generator: {
    tab: "توليد البرنامج الامتحاني",
    icon: "📅",
    badge: "مسودة ذكية",
    title: "توليد البرنامج الامتحاني حسب قواعد الكلية",
    description:
      "يختار المسؤول الفترة الامتحانية، أيام العطل، عدد الفترات اليومية، ويشاهد الرزنامة الأسبوعية قبل تثبيت المسودة.",
    cards: [
      ["مواد مجدولة", "18", "bg-emerald"],
      ["تعارضات حرجة", "0", "bg-emerald"],
      ["مواد أساسية صباحًا", "6", "bg-indigo"],
    ],
    bullets: ["منع تعارض الطالب", "مواد مشتركة", "مواد أساسية صباحًا", "اعتماد المسودة"],
    summary: "توليد مسودة ذكية حسب الكلية، العطل، الفترات اليومية، المواد الأساسية والمشتركة.",
  },
  students: {
    tab: "توزيع الطلاب على القاعات",
    icon: "🏫",
    badge: "بعد اعتماد البرنامج",
    title: "توزيع شامل للطلاب على القاعات حسب الكلية",
    description:
      "بعد إنشاء البرامج الرسمية، يتم توزيع الطلاب على القاعات المستخدمة فقط، مع تقرير واضح للعجز أو الطلاب غير الموزعين.",
    cards: [
      ["الطلاب الموزعون", "615", "bg-emerald"],
      ["غير موزعين", "0", "bg-emerald"],
      ["القاعات المستخدمة", "9", "bg-blue"],
    ],
    bullets: ["توزيع حسب الموعد", "تقارير غير الموزعين", "كشف العجز", "PDF و Excel"],
    summary: "توزيع شامل حسب الكلية مع كشف الطلاب غير الموزعين والعجز في السعة.",
  },
  invigilators: {
    tab: "توزيع المراقبين",
    icon: "🧑‍🏫",
    badge: "بعد توزيع الطلاب",
    title: "توزيع المراقبين على القاعات المستخدمة فعليًا",
    description:
      "يوزع النظام رئيس قاعة، أمين سر، مراقب عادي واحتياط حسب إعدادات كل كلية وخصائص كل مراقب.",
    cards: [
      ["مراقبون متاحون", "42", "bg-blue"],
      ["احتياج القاعات", "31", "bg-indigo"],
      ["نقص", "0", "bg-emerald"],
    ],
    bullets: ["حسب اليوم", "حسب القاعة", "حسب المراقب", "تقرير نقص مفصل"],
    summary: "توزيع رؤساء القاعات وأمناء السر والمراقبين حسب القاعات المستخدمة فعليًا.",
  },
  lookup: {
    tab: "استعلام الطلاب والمراقبين",
    icon: "🔎",
    badge: "واجهة عامة",
    title: "استعلام سريع للطلاب والمراقبين",
    description:
      "يدخل الطالب رقمه الامتحاني أو يدخل المراقب رقم هاتفه، فتظهر المعلومات المسموح بها حسب إعدادات الظهور من لوحة التحكم.",
    cards: [
      ["صفحة الطلاب", "/students", "bg-sky"],
      ["صفحة المراقبين", "/invigilators", "bg-purple"],
      ["ظهور مضبوط", "30-180 دقيقة", "bg-amber"],
    ],
    bullets: ["مناسب للجوال", "بدون تسجيل دخول", "حسب مدة الظهور", "خصوصية عالية"],
    summary: "صفحات عامة سريعة لمعرفة القاعة أو المراقبة حسب إعدادات الظهور.",
  },
  reports: {
    tab: "التقارير والأمان",
    icon: "📄",
    badge: "إدارة وأمان",
    title: "تقارير رسمية وسجل نشاطات",
    description:
      "تقارير تحمل شعار الجامعة واسم الكلية، مع حذف أرقام الهواتف من تقارير المراقبين، وسجل نشاطات لمعرفة من نفذ كل عملية.",
    cards: [
      ["PDF رسمي", "✓", "bg-emerald"],
      ["سجل نشاطات", "IP + مستخدم", "bg-slate"],
      ["PIN", "6 أرقام", "bg-red"],
    ],
    bullets: ["تقرير الطلاب", "تقرير المراقبين", "سجل التغييرات", "حماية PIN"],
    summary: "تقارير PDF/Excel رسمية مع سجل نشاطات و PIN لحماية لوحة التحكم.",
  },
};

let current = "generator";

const tabsEl = document.getElementById("tabs");
const badgeEl = document.getElementById("featureBadge");
const titleEl = document.getElementById("featureTitle");
const descEl = document.getElementById("featureDescription");
const bulletsEl = document.getElementById("featureBullets");
const cardsEl = document.getElementById("featureCards");
const summaryEl = document.getElementById("featureSummary");

function renderTabs() {
  tabsEl.innerHTML = Object.entries(features)
    .map(([key, feature]) => {
      const active = key === current ? "active" : "";
      return `<button class="${active}" data-key="${key}">${feature.icon} ${feature.tab}</button>`;
    })
    .join("");

  tabsEl.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      current = button.dataset.key;
      render();
    });
  });
}

function renderFeature() {
  const feature = features[current];

  badgeEl.textContent = feature.badge;
  titleEl.textContent = feature.title;
  descEl.textContent = feature.description;

  bulletsEl.innerHTML = feature.bullets
    .map((item) => `<div>✅ ${item}</div>`)
    .join("");

  cardsEl.innerHTML = feature.cards
    .map(
      ([label, value, colorClass]) => `
        <div class="${colorClass}">
          <small>${label}</small>
          <strong>${value}</strong>
        </div>
      `
    )
    .join("");

  summaryEl.textContent = feature.summary;
}

function render() {
  renderTabs();
  renderFeature();
}

render();
