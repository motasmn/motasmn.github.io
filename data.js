/* ===== محتوى الموقع — عدّل من هون بس ===== */

/* الفيديوهات (مونتاج وموشن) — مرفوعة على يوتيوب «غير مُدرج»
   id    = رمز فيديو يوتيوب
   type  = "edit" مونتاج  |  "motion" موشن
   shape = "wide" عرضي 16:9  |  "tall" طولي 9:16
   thumb = صورة الغلاف (assets/video)
   الفيديو الأول بالقائمة = الفيديو المميز بأول الصفحة */
const VIDEOS = [
  { id: "yQipXUzvnKc", type: "motion", shape: "tall", thumb: "v12", ar: "عطور لوڤال — ريل إعلاني", en: "Le Val Perfumes — Ad Reel", roleAr: "تجريبي • ثلاثي أبعاد • موشن • دافنشي", roleEn: "Concept • 3D • Motion • DaVinci" },
  { id: "t9VaxxdT0nM", type: "motion", shape: "tall", thumb: "v11", ar: "من الضجيج للهدوء — إعلان Liberty 4 NC", en: "From Noise to Silence — Liberty 4 NC Ad", roleAr: "إعلان تجريبي • ثلاثي أبعاد • موشن • تصميم صوت", roleEn: "Concept ad • 3D • Motion • Sound Design" },
  { id: "2AV8903PLe8", type: "motion", shape: "tall", thumb: "v10", ar: "قضية الموناليزا", en: "The Mona Lisa Case", roleAr: "قصة • موشن • دافنشي", roleEn: "Story • Motion • DaVinci" },
  { id: "HQ2PxLEpoos", type: "edit", shape: "tall", thumb: "v9", ar: "الثقة — ريل حماسي", en: "Confidence — Hype Reel", roleAr: "مونتاج • موشن • دافنشي", roleEn: "Edit • Motion • DaVinci" },
  { id: "0jJU2IRVMc8", type: "motion", shape: "tall", thumb: "v8", ar: "نشامى الفجر", en: "Dawn Heroes", roleAr: "سلسلة سردّاد • موشن جرافيك", roleEn: "Sarddaad series • Motion Graphics" },
  { id: "RNFH9c0QHDE", type: "motion", shape: "tall", thumb: "v7", ar: "الرف اللي قدّام عينك", en: "The Shelf in Front of Your Eyes", roleAr: "سلسلة سردّاد • موشن جرافيك", roleEn: "Sarddaad series • Motion Graphics" },
  { id: "8CToh3Jvgwg", type: "motion", shape: "tall", thumb: "v6", ar: "ليش الأسعار بتخلص بـ99؟", en: "Why Prices End in .99", roleAr: "سلسلة سردّاد • موشن جرافيك", roleEn: "Sarddaad series • Motion Graphics" },
  { id: "aLlZvtC4z5c", type: "motion", shape: "tall", thumb: "v4", ar: "مراحل المونتاج — الحلقة ١", en: "Editing Stages — Ep. 1", roleAr: "كتابة • مونتاج • موشن", roleEn: "Script • Edit • Motion" },
  { id: "O2lhqY7skkA", type: "motion", shape: "tall", thumb: "v2", ar: "افهم قبل ما تقص", en: "Understand Before You Cut", roleAr: "مونتاج • موشن جرافيك", roleEn: "Edit • Motion Graphics" },
  { id: "HkuNkc4wdu8", type: "edit",   shape: "tall", thumb: "v3", ar: "لستَ مطالباً بالكمال", en: "You Don't Have to Be Perfect", roleAr: "تصوير • مونتاج", roleEn: "Filming • Edit" },
  { id: "hRDvojTwt6A", type: "motion", shape: "tall", thumb: "v1", ar: "ريل أدوات المونتاج", en: "Editing Tools Reel", roleAr: "موشن جرافيك", roleEn: "Motion Graphics" },
  { id: "XlvsiSecJ5U", type: "motion", shape: "tall", thumb: "v5", ar: "مش مطلوب منك تكون كامل", en: "Nobody Expects Perfect", roleAr: "مونتاج • موشن جرافيك", roleEn: "Edit • Motion Graphics" },
];

/* السلايدر بأول الصفحة — أقوى ٤ أعمال
   kind: "video" (ref = id فيديو) | "graphic" (ref = id تصميم) | "brand" (هوية كاملة: cover + gallery)
   ar/en اختياري = عنوان بديل للسلايد */
const FEATURED = [
  { kind: "video", ref: "0jJU2IRVMc8", ar: "نشامى الفجر", en: "Dawn Heroes" },
  { kind: "video", ref: "HQ2PxLEpoos", ar: "الثقة — ريل حماسي", en: "Confidence — Hype Reel" },
  /* join: "rtl" = ملزّقة من اليمين لليسار، لأن المدينة تحت بتكمل بين الشرائح */
  { kind: "brand", join: "rtl", cover: "shahiq-cover", gallery: ["shahiq-cover", "shahiq-1", "shahiq-2", "shahiq-3", "shahiq-4", "shahiq-5", "shahiq-6", "shahiq-7", "shahiq-8", "shahiq-9", "shahiq-10", "shahiq-11", "shahiq-12", "shahiq-13", "shahiq-14"],
    ar: "شاهِق", en: "Shahiq",
    roleAr: "هوية كاملة لشركة عقارات (مشروع تخيّلي): شعار • كاروسيل • مطبوعات • سوشال", roleEn: "Full real-estate identity (concept project): Logo • Carousel • Stationery • Social" },
  { kind: "brand", tall: true, cover: "glass-cover", gallery: ["glass-cover", "glass-1", "glass-2", "glass-3", "glass-4", "glass-5", "glass-6"],
    ar: "تحت الزجاج", en: "Under Glass",
    roleAr: "هوية بصرية كاملة: ٦ تصاميم • 3D • فوتوشوب", roleEn: "Full visual identity: 6 posters • 3D • Photoshop" },
  { kind: "brand", join: true, cover: "darza-cover", gallery: ["darza-cover", "darza-1", "darza-2", "darza-3", "darza-4", "darza-5", "darza-6", "darza-7", "darza-8", "darza-9", "darza-10", "darza-11", "darza-12", "darza-13", "darza-14", "darza-15", "darza-16", "darza-17", "darza-18", "darza-19", "darza-20", "darza-21", "darza-22"],
    ar: "دَرْزة", en: "Darza",
    roleAr: "هوية كاملة لأتيليه أزياء (مشروع تخيّلي): شعار • كاروسيل • تغليف • مطبوعات", roleEn: "Full fashion atelier identity (concept project): Logo • Carousel • Packaging • Stationery" },
  /* join = الشرائح ملزّقة ومن اليسار لليمين، لأن الخط الأحمر بيكمل بينهم */
  { kind: "brand", join: true, cover: "madda-cover", gallery: ["madda-cover", "madda-1", "madda-2", "madda-3", "madda-4", "madda-5", "madda-6"],
    ar: "المَدّة", en: "Al-Madda",
    roleAr: "هوية بصرية: خط واحد بـ ٦ تصاميم • فوتوشوب", roleEn: "Full visual identity: one line through 6 designs • Photoshop" },
  { kind: "brand", cover: "rc-logo", gallery: ["rc-logo", "rc-1", "rc-5", "rc-2", "rc-3", "rc-4"],
    ar: "Roast & Craft", en: "Roast & Craft",
    roleAr: "هوية كاملة لمقهى: شعار • بوستات • كاروسيل", roleEn: "Full café identity: Logo • Posts • Carousels" },
  { kind: "brand", cover: "nabd-logo", gallery: ["nabd-logo", "nabd-1", "nabd-2", "nabd-3", "nabd-4", "nabd-5", "nabd-6"],
    ar: "نبض تك", en: "Nabd Tech",
    roleAr: "هوية حملة إطلاق لتطبيق مالي: شعار • بوستات • كاروسيل", roleEn: "Fintech app launch identity: Logo • Posts • Carousel" },
];

/* الجرافيك ديزاين — من Behance */
const BEHANCE = "https://www.behance.net/motasamnemrawei";
const GRAPHIC = [
  /* مرتبة من الأقوى للأضعف — shape "tall" = غلاف ريل، video = بيشغّل الريل */
  { id: "shahiq-cover", shape: "post", bg: "#1D1C1A", ar: "شاهِق — الغلاف", en: "Shahiq — Cover" },
  { id: "shahiq-1", shape: "post", bg: "#1D1C1A", ar: "شاهِق — ضوّ واحد", en: "Shahiq — One Light" },
  { id: "shahiq-2", shape: "post", bg: "#E8E2D5", ar: "شاهِق — الاسم", en: "Shahiq — The Name" },
  { id: "shahiq-3", shape: "post", bg: "#E8E2D5", ar: "شاهِق — عرض الشقة", en: "Shahiq — Apartment Offer" },
  { id: "shahiq-4", shape: "post", bg: "#E8E2D5", ar: "شاهِق — بناء الشعار", en: "Shahiq — Logo Grid" },
  { id: "shahiq-5", shape: "post", bg: "#1D1C1A", ar: "شاهِق — خطة الدفع", en: "Shahiq — Payment Plan" },
  { id: "shahiq-6", shape: "post", bg: "#E8E2D5", ar: "شاهِق — حجر البلد", en: "Shahiq — Local Stone" },
  { id: "shahiq-7", shape: "post", bg: "#E8E2D5", ar: "شاهِق — سياج الموقع", en: "Shahiq — Site Hoarding" },
  { id: "shahiq-8", shape: "post", bg: "#1D1C1A", ar: "شاهِق — الختام", en: "Shahiq — Closing" },
  { id: "shahiq-9", shape: "post", bg: "#1D1C1A", ar: "شاهِق — السوشال", en: "Shahiq — Social" },
  { id: "shahiq-10", shape: "post", bg: "#E8E2D5", ar: "شاهِق — المطبوعات", en: "Shahiq — Stationery" },
  { id: "shahiq-11", shape: "post", bg: "#E8E2D5", ar: "شاهِق — الألوان", en: "Shahiq — Color" },
  { id: "shahiq-12", shape: "post", bg: "#E8E2D5", ar: "شاهِق — الخط", en: "Shahiq — Type" },
  { id: "shahiq-13", shape: "post", bg: "#E8E2D5", ar: "شاهِق — الأيقونات", en: "Shahiq — Icons" },
  { id: "shahiq-14", shape: "post", bg: "#1D1C1A", ar: "شاهِق — الهوية كاملة", en: "Shahiq — The Full Identity" },
  { id: "glass-cover", shape: "post", bg: "#061033", ar: "تحت الزجاج — الهوية كاملة", en: "Under Glass — The Full Identity" },
  { id: "glass-1", shape: "post", bg: "#1F46F5", ar: "تحت الزجاج — شاشة", en: "Under Glass — Screen" },
  { id: "glass-2", shape: "post", bg: "#061033", ar: "تحت الزجاج — كبسة", en: "Under Glass — Key Press" },
  { id: "glass-3", shape: "post", bg: "#DCEBFA", ar: "تحت الزجاج — عدسة", en: "Under Glass — Lens" },
  { id: "glass-4", shape: "post", bg: "#061033", ar: "تحت الزجاج — معالج", en: "Under Glass — Processor" },
  { id: "glass-5", shape: "post", bg: "#1F46F5", ar: "تحت الزجاج — كليك", en: "Under Glass — Click" },
  { id: "glass-6", shape: "post", bg: "#DCEBFA", ar: "تحت الزجاج — صوت", en: "Under Glass — Sound" },
  { id: "darza-cover", shape: "post", bg: "#1B1612", ar: "دَرْزة — الغلاف", en: "Darza — Cover" },
  { id: "darza-1", shape: "post", bg: "#F2EDE3", ar: "دَرْزة — بدلتك بتبلّش من هون", en: "Darza — Your Suit Starts Here" },
  { id: "darza-2", shape: "post", bg: "#F2EDE3", ar: "دَرْزة — مش من الرف", en: "Darza — Not Off the Rack" },
  { id: "darza-3", shape: "post", bg: "#F2EDE3", ar: "دَرْزة — رسمة وواقع", en: "Darza — Sketch to Suit" },
  { id: "darza-4", shape: "post", bg: "#1B1612", ar: "دَرْزة — التفصيلة بتفرق", en: "Darza — The Detail" },
  { id: "darza-5", shape: "post", bg: "#B8975C", ar: "دَرْزة — قماش أولاً", en: "Darza — Fabric First" },
  { id: "darza-6", shape: "post", bg: "#3A2233", ar: "دَرْزة — ولإلك", en: "Darza — For Her" },
  { id: "darza-7", shape: "post", bg: "#3A2233", ar: "دَرْزة — صار حقيقي", en: "Darza — Made Real" },
  { id: "darza-8", shape: "post", bg: "#F2EDE3", ar: "دَرْزة — فستان", en: "Darza — The Dress" },
  { id: "darza-9", shape: "post", bg: "#1B1612", ar: "دَرْزة — تلات قصّات", en: "Darza — Three Cuts" },
  { id: "darza-10", shape: "post", bg: "#F2EDE3", ar: "دَرْزة — الرحلة", en: "Darza — The Journey" },
  { id: "darza-11", shape: "post", bg: "#3A2233", ar: "دَرْزة — احجز قياسك", en: "Darza — Book a Fitting" },
  { id: "darza-12", shape: "post", bg: "#1B1612", ar: "دَرْزة — الشعار", en: "Darza — Logo" },
  { id: "darza-13", shape: "post", bg: "#F2EDE3", ar: "دَرْزة — الليبل", en: "Darza — Woven Label" },
  { id: "darza-14", shape: "post", bg: "#F2EDE3", ar: "دَرْزة — الكيس", en: "Darza — Shopping Bag" },
  { id: "darza-15", shape: "post", bg: "#F2EDE3", ar: "دَرْزة — كرت العمل", en: "Darza — Business Card" },
  { id: "darza-16", shape: "post", bg: "#F2EDE3", ar: "دَرْزة — الورقيات", en: "Darza — Stationery" },
  { id: "darza-17", shape: "post", bg: "#B8975C", ar: "دَرْزة — الختم", en: "Darza — Seal" },
  { id: "darza-18", shape: "post", bg: "#F2EDE3", ar: "دَرْزة — السوشال", en: "Darza — Social" },
  { id: "darza-19", shape: "post", bg: "#F2EDE3", ar: "دَرْزة — الشعار وألوانه", en: "Darza — Logo Colors" },
  { id: "darza-20", shape: "post", bg: "#1B1612", ar: "دَرْزة — الخط", en: "Darza — Type" },
  { id: "darza-21", shape: "post", bg: "#F2EDE3", ar: "دَرْزة — الأيقونات", en: "Darza — Icons" },
  { id: "darza-22", shape: "post", bg: "#1B1612", ar: "دَرْزة — الهوية كاملة", en: "Darza — The Full Identity" },
  { id: "madda-cover", shape: "post", bg: "#1C0509", ar: "المَدّة — الهوية كاملة", en: "Al-Madda — The Full Identity" },
  { id: "madda-1", shape: "post", bg: "#1C0509", ar: "المَدّة — التراتبية", en: "Al-Madda — Hierarchy" },
  { id: "madda-2", shape: "post", bg: "#F1E6DA", ar: "المَدّة — الفراغ", en: "Al-Madda — Space" },
  { id: "madda-3", shape: "post", bg: "#4A0B1F", ar: "المَدّة — الخط", en: "Al-Madda — Type" },
  { id: "madda-4", shape: "post", bg: "#F1E6DA", ar: "المَدّة — اللون", en: "Al-Madda — Color" },
  { id: "madda-5", shape: "post", bg: "#1C0509", ar: "المَدّة — التكوين", en: "Al-Madda — Composition" },
  { id: "madda-6", shape: "post", bg: "#F1E6DA", ar: "المَدّة — التشطيب", en: "Al-Madda — Finish" },
  { id: "nabd-logo", ar: "نبض تك — الشعار", en: "Nabd Tech — Logo" },
  { id: "nabd-1", shape: "post", bg: "#0B192C", ar: "نبض تك — بوست الإطلاق", en: "Nabd Tech — Launch Post" },
  { id: "nabd-3", shape: "post", bg: "#F8FAFC", ar: "نبض تك — صفر رسوم", en: "Nabd Tech — Zero Fees" },
  { id: "rc-logo", ar: "Roast & Craft — الشعار", en: "Roast & Craft — Logo" },
  { id: "rc-1", shape: "post", bg: "#F6EFE6", ar: "Roast & Craft — بوست الافتتاح", en: "Roast & Craft — Launch Post" },
  { id: "rc-5", shape: "post", bg: "#F6EFE6", ar: "Roast & Craft — بوست منتج", en: "Roast & Craft — Product Post" },
  { id: "hosh", gallery: ["hosh-1", "hosh-2", "hosh-3", "hosh-4", "hosh-5", "hosh-6", "hosh-7", "hosh-8"], ar: "حوش — قالب منيو مطعم خاص", en: "Hosh — Personal Restaurant Menu Template" },
  { id: "raghwa", gallery: ["raghwa-1", "raghwa-2", "raghwa-3", "raghwa-4", "raghwa-5", "raghwa-6", "raghwa-7", "raghwa-8"], ar: "رغوة — قالب منيو كافيه خاص", en: "Raghwa — Personal Café Menu Template" },
  { id: "sard-fajr-1", shape: "tall", video: "0jJU2IRVMc8", ar: "غلاف ريل — نشامى الفجر", en: "Reel Cover — Dawn Heroes" },
  { id: "sard-ep01-1", shape: "tall", video: "8CToh3Jvgwg", ar: "غلاف ريل — دماغك شاف 9", en: "Reel Cover — Your Brain Saw 9" },
  { id: "251559283", slug: "_",    ar: "كراج تصليح السيارات",        en: "Car Repair Garage" },
  { id: "252242653", slug: "_",    ar: "مانجا طبيعي",                en: "Natural Mango" },
  { id: "rc-2", shape: "post", bg: "#F6EFE6", ar: "Roast & Craft — كاروسيل ١", en: "Roast & Craft — Carousel 1" },
  { id: "rc-3", shape: "post", bg: "#F6EFE6", ar: "Roast & Craft — كاروسيل ٢", en: "Roast & Craft — Carousel 2" },
  { id: "rc-4", shape: "post", bg: "#F6EFE6", ar: "Roast & Craft — كاروسيل ٣", en: "Roast & Craft — Carousel 3" },
  { id: "nabd-2", shape: "post", bg: "#F8FAFC", ar: "نبض تك — كاروسيل ١", en: "Nabd Tech — Carousel 1" },
  { id: "nabd-4", shape: "post", bg: "#0B192C", ar: "نبض تك — البطاقة", en: "Nabd Tech — The Card" },
  { id: "nabd-5", shape: "post", bg: "#F8FAFC", ar: "نبض تك — حمّل التطبيق", en: "Nabd Tech — Get the App" },
  { id: "nabd-6", shape: "post", bg: "#0B192C", ar: "نبض تك — الأمان", en: "Nabd Tech — Security" },
  { id: "252201773", slug: "_",    ar: "ميلك شيك",                   en: "Milkshake" },
  { id: "251873503", slug: "Iced-latte", ar: "آيس لاتيه",           en: "Iced Latte" },
  { id: "sard-ep01-2", shape: "tall", video: "8CToh3Jvgwg", ar: "غلاف ريل — الدماغ عليه سعر", en: "Reel Cover — A Price on the Brain" },
  { id: "247653955", slug: "Burger-Restaurant-Social-Media-Visual-Identity", ar: "هوية مطعم برجر", en: "Burger Restaurant Identity" },
  { id: "248387591", slug: "_",    ar: "موجودين بكل مكان",           en: "We're Everywhere" },
  { id: "sard-ep01-3", shape: "tall", video: "8CToh3Jvgwg", ar: "غلاف ريل — إيد وسعر", en: "Reel Cover — Hand & Price" },
  { id: "251874543", slug: "_",    ar: "يلا نروق",                   en: "Let's Chill" },
  { id: "248387501", slug: "_",    ar: "أكيد جوعان",                 en: "You Must Be Hungry" },
  { id: "252201793", slug: "_",    ar: "هوية بصرية",                 en: "Visual Identity" },
  { id: "252605089", slug: "(-)",  ar: "مخاطرة",                     en: "Risk" },
  { id: "248387745", slug: "_",    ar: "بوستر مباراة أتلتيكو وبرشلونة", en: "Atlético vs Barcelona Poster" },
  { id: "252605225", slug: "_",    ar: "خطوتك الأولى نحو التداول",   en: "Your First Step into Trading" },
  { id: "253841933", slug: "_",    ar: "دفتر تخرج",                 en: "Graduation Book" },
  { id: "248387551", slug: "_",    ar: "تحذير: في قنبلة",            en: "Warning: Bomb Inside" },
  { id: "252605203", slug: "-(-)", ar: "التحليل الفني",              en: "Technical Analysis" },
  { id: "248387627", slug: "_",    ar: "تصميم سوشل ميديا",           en: "Social Media Design" },
  { id: "252228069", slug: "-3",   ar: "إعلان بداية الصيف",          en: "Summer Kickoff Ad" },
];

/* القوالب للشراء. حط رابط دفع (https) بـ buy وبيطلع زر «اشتري الآن»؛ فاضي = «قريباً».
   colors = لون لكل صورة <id>-c1..c5. ملفات البيع نفسها ما بتنرفع على الموقع أبداً. */
const TEMPLATES = [
  { id: "hosh", price: 15, buy: "https://payhip.com/b/Yv91Z", colors: ["#3a1231", "#123a60", "#641226", "#26331f", "#222023"],
    ar: "حوش — قالب منيو مطعم", en: "Hosh — Restaurant Menu Template",
    descAr: "منيو وعروض ببلاط نابلسي، بتغيّر الأسماء والأسعار والألوان وبتطبع.", descEn: "Menu and offers with Nablus cement tiles: change names, prices and colours, then print.",
    ptsAr: ["ملفات PSD عربية لفوتوشوب", "منيو A4 وبوستات وستوري", "5 ألوان جاهزة، أو ألوان مطعمك", "خطوط ودليل استخدام"],
    ptsEn: ["Arabic Photoshop PSD files", "A4 menu, posts and stories", "5 ready palettes, or your own colours", "Fonts and a user guide"] },
  { id: "raghwa", price: 15, buy: "", colors: ["#3a150f", "#1f3d22", "#5a0f35", "#2c1c55", "#2a1c15"],
    ar: "رغوة — قالب منيو كافيه", en: "Raghwa — Café Menu Template",
    descAr: "منيو كافيه مرسوم، ومعه بطاقة ولاء وعروض للسوشال.", descEn: "An illustrated café menu with a loyalty card and social offers.",
    ptsAr: ["ملفات PSD عربية لفوتوشوب", "منيو وبطاقة ولاء وبوستات وستوري", "5 ألوان جاهزة، أو ألوان الكافيه", "خطوط ودليل استخدام"],
    ptsEn: ["Arabic Photoshop PSD files", "Menu, loyalty card, posts and stories", "5 ready palettes, or your own colours", "Fonts and a user guide"] },
];

/* أدوات دافنشي مخفية لحد ما تنعتمد (القائمة القديمة محفوظة في git، commit 0095e68) */
const PRODUCTS = [];

/* التواصل */
const CONTACT = {
  whatsapp: "962785730069",
  email: "motasmahmadnamrawei2004@gmail.com",
};
