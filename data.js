// =========================================================
// ملف البيانات الرئيسي لمتجر Sigma (سيجما)
// عدّل أي قسم أو عرض أو رابط أو كود خصم من هنا بسهولة فقط
// =========================================================

window.SIGMA_DATA = {
  brand: {
    nameEn: "Sigma",
    nameAr: "سيجما",
    regionAr: "الكويت",
    regionEn: "Kuwait",
    // استبدل هذا البريد أو الحساب بقناتك الرسمية
    contactEmail: "hello@example.com",
    contactInstagram: "@sigma.kw",
  },

  // كود ورابط Temu — استبدل الرابط برابط الإحالة الخاص بك من حساب Temu
  temu: {
    code: "rfd667655",
    url: "https://www.temu.com/",
    titleAr: "تسوق على Temu",
    titleEn: "Shop on Temu",
    descAr: "استخدم الكود عند التسجيل للاستفادة من عروض Temu للمستخدمين الجدد.",
    descEn: "Use the code at sign-up for eligible new-user offers on Temu.",
  },

  // الأقسام السبعة (بدون أي تكرار أو تداخل)
  categories: [
    { id: "fashion", labelAr: "أزياء", labelEn: "Fashion", hintAr: "ملابس نسائية ورجالية", hintEn: "Women & men apparel" },
    { id: "sports", labelAr: "أحذية ورياضة", labelEn: "Shoes & Sports", hintAr: "أحذية جري ومستلزمات تمرين", hintEn: "Running shoes & workout gear" },
    { id: "beauty", labelAr: "عطور وجمال", labelEn: "Beauty", hintAr: "عطور وعناية يومية", hintEn: "Fragrances & daily care" },
    { id: "electronics", labelAr: "إلكترونيات", labelEn: "Electronics", hintAr: "سماعات وتقنية ذكية", hintEn: "Audio & smart tech" },
    { id: "home", labelAr: "المنزل", labelEn: "Home", hintAr: "تنظيم ومطبخ وديكور", hintEn: "Organizers, kitchen & decor" },
    { id: "kids", labelAr: "الأطفال", labelEn: "Kids", hintAr: "كتب وألعاب وأنشطة", hintEn: "Books, toys & activities" },
    { id: "gifts", labelAr: "هدايا وإكسسوارات", labelEn: "Gifts & Tech", hintAr: "ساعات وهدايا وكماليات", hintEn: "Watches, gifts & accessories" },
  ],

  // العروض — أضف أو احذف أي منتج من هنا وضع رابط العمولة الخاص بك في url
  offers: [
    {
      id: "sneakers",
      category: "sports",
      partner: "AliExpress",
      titleAr: "حذاء رياضي خفيف للجري والمشي",
      titleEn: "Lightweight Running & Walking Sneakers",
      priceUsd: "9.79",
      url: "https://www.aliexpress.com/",
      icon: "shoe",
    },
    {
      id: "earbuds",
      category: "electronics",
      partner: "AliExpress",
      titleAr: "سماعات بلوتوث لاسلكية بعزل ضوضاء",
      titleEn: "Wireless ANC Bluetooth Earbuds",
      priceUsd: "8.72",
      url: "https://www.aliexpress.com/",
      icon: "audio",
    },
    {
      id: "perfume",
      category: "beauty",
      partner: "AliExpress",
      titleAr: "عطر عربي للرجال — 100 مل",
      titleEn: "Arabic Eau de Parfum for Men — 100ml",
      priceUsd: "13.99",
      url: "https://www.aliexpress.com/",
      icon: "perfume",
    },
    {
      id: "spice-rack",
      category: "home",
      partner: "AliExpress",
      titleAr: "منظم رف توابل عملي للمطبخ",
      titleEn: "Kitchen Spice Rack Organizer",
      priceUsd: "6.99",
      url: "https://www.aliexpress.com/",
      icon: "home",
    },
    {
      id: "kids-book",
      category: "kids",
      partner: "AliExpress",
      titleAr: "كتاب أنشطة تعليمية للأطفال",
      titleEn: "Kids Educational Activity Book",
      priceUsd: "7.46",
      url: "https://www.aliexpress.com/",
      icon: "book",
    },
    {
      id: "hoodie",
      category: "fashion",
      partner: "AliExpress",
      titleAr: "هودي شتوي مبطن للرجال",
      titleEn: "Men's Lined Winter Hoodie",
      priceUsd: "17.87",
      url: "https://www.aliexpress.com/",
      icon: "hoodie",
    },
    {
      id: "bands",
      category: "sports",
      partner: "AliExpress",
      titleAr: "طقم أحزمة مقاومة للتمرين (11 قطعة)",
      titleEn: "11-Piece Resistance Bands Set",
      priceUsd: "7.25",
      url: "https://www.aliexpress.com/",
      icon: "fitness",
    },
    {
      id: "smartwatch",
      category: "gifts",
      partner: "AliExpress",
      titleAr: "ساعة ذكية AMOLED بمكالمات بلوتوث",
      titleEn: "AMOLED Smartwatch with Bluetooth Calls",
      priceUsd: "10.48",
      url: "https://www.aliexpress.com/",
      icon: "watch",
    },
  ],

  // الأسئلة الشائعة (مختصرة ومباشرة)
  faqs: [
    {
      qAr: "هل أشتري من Sigma مباشرة؟",
      qEn: "Do I buy directly from Sigma?",
      aAr: "لا. Sigma يعرض لك الصفقات فقط، والشراء والدفع يتمان مباشرة على موقع AliExpress أو Temu.",
      aEn: "No. Sigma curates partner deals; checkout and payment happen directly on AliExpress or Temu.",
    },
    {
      qAr: "هل يزيد السعر إذا اشتريت عبر الرابط؟",
      qEn: "Does using these links increase the price?",
      aAr: "لا، تدفع نفس السعر المعلن لدى الشركة الشريكة دون أي تكلفة إضافية.",
      aEn: "No, you pay the exact same partner price at no extra cost.",
    },
    {
      qAr: "من المسؤول عن الشحن والاسترجاع؟",
      qEn: "Who handles shipping and returns?",
      aAr: "الشركة الشريكة التي اشتريت منها (AliExpress أو Temu) وفق سياساتها المعلنة.",
      aEn: "The partner store you bought from (AliExpress or Temu) under their stated policies.",
    },
    {
      qAr: "هل أحتاج حساباً للتصفح؟",
      qEn: "Do I need an account to browse?",
      aAr: "لا، التصفح مجاني وفوري بدون تسجيل دخول أو جمع بيانات شخصية.",
      aEn: "No, browsing is instant and requires no sign-in or personal data collection.",
    },
  ],
};
