import { ProductItem, SubscriptionPlan, DeliveryShipment } from './types';

export const COMPANY_INFO = {
  name: "CUSS FUSION PVT LTD",
  regNo: "0293431",
  location: "Plot #48-B, Industrial Estate, Hayatabad, Peshawar, KP, Pakistan",
  phone: "+92 302 9443537",
  whatsapp: "+92 302 9443537",
  email: "care@cussfusion.com",
  established: "2023",
  tagline: "We Bottle Your Brand With Pride • Pure Mineral Water & Custom Private Labeling",
  standards: [
    "PSQCA Certified (CM/L-1842)",
    "ISO 22000 & HACCP Compliant",
    "PCRWR Lab Tested & Verified",
    "Halal Certified & Ozone Sterilized"
  ],
};

export const PESHAWAR_AREAS = [
  "Hayatabad (Phases 1 - 7)",
  "University Road & Campus",
  "Saddar & Peshawar Cantt",
  "Gulbahar & Nishtarabad",
  "Warsak Road & Defense",
  "Ring Road & Pajaggi",
  "Kohat Road & City Center",
  "Charsadda Road & Dalazak",
  "Board Bazaar & Tehkal",
  "Dabgari & Yakatoot",
];

export const PRODUCTS_DATA: ProductItem[] = [
  {
    id: "zeyno",
    name: "ZEYNO Pure Mineral Water",
    urduName: "زینو خالص منرل واٹر",
    tagline: "Purity You Can Trust • Purity Perfected Mineral Water",
    urduTagline: "قابلِ اعتماد شفافیت • روزمرہ صحت اور تروتازگی کے لیے بہترین انتخاب",
    status: "active",
    badge: "Bestselling in Peshawar",
    urduBadge: "پشاور میں سب سے زیادہ فروخت",
    description: "Extracted from subterranean natural aquifers and enriched with optimal essential electrolytes. ZEYNO features an iconic crystalline diamond-twist bottle designed for maximum freshness, superior cellular hydration, and vibrant family wellness.",
    urduDescription: "قدرتی زیر زمین چشموں سے حاصل کردہ اور ضروری معدنیات سے مالا مال۔ زینو کا ہر گھونٹ آپ کے جسم کو قدرتی تروتازگی اور صحت بخش قوت فراہم کرتا ہے۔",
    image: "/src/assets/images/zeyno_bottle_1787208952464.jpg",
    phLevel: "7.6 Balanced",
    tdsLevel: "135 - 150 mg/L",
    packagingTypes: [
      { size: "500 ml", pack: "Carton of 24 Diamond Bottles", price: 960, popular: true },
      { size: "1.5 Litre", pack: "Pack of 6 Family Bottles", price: 540, popular: true },
      { size: "6.0 Litre", pack: "Single Dispenser Gallon", price: 220, popular: false },
      { size: "19 Litre", pack: "Office & Home Refill Bottle", price: 300, popular: true },
    ],
    keyBenefits: [
      { en: "100% Pure & Safe with Multi-Stage Ozone Sterilization", ur: "سو فیصد خالص، محفوظ اور جدید اوزون ٹیکنالوجی سے سینیٹائزڈ" },
      { en: "Naturally Refreshing with pristine subterranean alpine mineral taste", ur: "قدرتی پہاڑی چشموں کا فرحت بخش اور میٹھا ذائقہ" },
      { en: "Essential Minerals: Balanced Calcium, Magnesium & Potassium", ur: "ضروری معدنیات: ہڈیوں اور دل کے لیے کیلشیم و میگنیشیم" },
      { en: "Better Hydration for athletic performance and daily vitality", ur: "بہترین ہائیڈریشن اور توانائی کی فوری بحالی" },
      { en: "Healthier Tomorrows for you and your family", ur: "آپ اور آپ کے اہل خانہ کے لیے صحت مند اور روشن کل" },
    ],
    mineralProfile: [
      { mineral: "Calcium (Ca)", amount: "32.4 mg/L", benefit: "Supports Bone Density & Muscle Tone" },
      { mineral: "Magnesium (Mg)", amount: "14.8 mg/L", benefit: "Enhances Energy Metabolism & Heart Rhythm" },
      { mineral: "Potassium (K)", amount: "2.6 mg/L", benefit: "Electrolyte Balance & Blood Pressure" },
      { mineral: "Bicarbonates", amount: "115.0 mg/L", benefit: "Soothes Digestion & Balances Acidity" },
      { mineral: "Silica (SiO₂)", amount: "18.2 mg/L", benefit: "Promotes Radiant Skin & Joint Elasticity" },
      { mineral: "Low Sodium (Na)", amount: "< 8.5 mg/L", benefit: "Safe for Hypertension & Kidney Health" },
    ]
  },
  {
    id: "elora",
    name: "ELORA Premium Mineral Water",
    urduName: "ایلورا پریمیم منرل واٹر",
    tagline: "The Essence of Purity • Luxury Alkaline Bio-Hydration",
    urduTagline: "شفافیت کا اصل جوہر • اعلیٰ ترین کوالٹی، خوبصورت بوتل اور الکلائن ہائیڈریشن",
    status: "upcoming",
    badge: "Upcoming Luxury Launch",
    urduBadge: "عنقریب لگژری لانچ",
    description: "The Essence of Purity. Engineered for elite hospitality, executive dining, and active wellness. ELORA features a royal blue arched signature crest on sculptured crystal-clear bottles, delivering smooth pH 8.8+ bio-hydration infused with essential ionic minerals.",
    urduDescription: "شفافیت کا نیا معیار! جدید ترین فارمولے کے ساتھ تیار کردہ ایلورا پریمیم منرل واٹر آپ کے جسم کے پی ایچ لیول کو متوازن کرتا ہے اور عام پانی سے دگنی رفتار سے جذب ہو کر تھکاوٹ دور کرتا ہے۔",
    image: "/src/assets/images/aloura_bottle_1787208965764.jpg",
    phLevel: "8.8+ Super Alkaline",
    tdsLevel: "180 - 210 mg/L",
    packagingTypes: [
      { size: "330 ml", pack: "Luxury Dining Contour (12-pack)", price: 1800, popular: true },
      { size: "500 ml", pack: "Artisanal Executive Bottle (12-pack)", price: 1200, popular: true },
      { size: "750 ml", pack: "Fine Dining Prestige Bottle (6-pack)", price: 1500, popular: false },
      { size: "1.5 Litre", pack: "Grand Reserve Family Bottle", price: 420, popular: false },
    ],
    keyBenefits: [
      { en: "The Essence of Purity with pristine royal arched presentation", ur: "پریمیم ڈیزائن اور شاہی انداز میں خالص ترین پانی" },
      { en: "High Alkaline pH 8.8+ to neutralize systemic metabolic acidity", ur: "جسمانی تیزابیت کو کم کرنے کے لیے 8.8+ ہائی الکلائن پی ایچ" },
      { en: "Micro-Clustered H₂O molecules for 2x faster cellular absorption", ur: "خلیات کے اندر تک فوری ہائیڈریشن کے لیے مائیکرو کلسٹر ٹیکنالوجی" },
      { en: "Ionic Himalayan Trace Minerals for superior stamina & glow", ur: "قدرتی منرلز کے ساتھ الیکٹرولائٹس کا پریمیم امتزاج" },
      { en: "VIP Launch Priority & Exclusive Reserve allocation for members", ur: "ممبرز کے لیے لانچ کے وقت خصوصی رعایت اور ترجیحی ڈلیوری" },
    ],
    mineralProfile: [
      { mineral: "Active pH", amount: "8.8 - 9.2", benefit: "Antioxidant & Anti-Acidity" },
      { mineral: "Ionic Magnesium", amount: "28.5 mg/L", benefit: "Neuromuscular Recovery & Sleep Quality" },
      { mineral: "Natural Calcium", amount: "45.0 mg/L", benefit: "Structural Cellular Strength" },
      { mineral: "Trace Electrolytes", amount: "12+ Minerals", benefit: "Superior Hydration & Athletic Stamina" },
    ]
  }
];

export const CUSTOM_BRANDING_DATA = {
  title: "WE BOTTLE YOUR BRAND WITH PRIDE",
  urduTitle: "ہم آپ کے برانڈ کو فخر کے ساتھ بوتل بند کرتے ہیں",
  subtitle: "CUSTOM BOTTLED MINERAL WATER WITH YOUR BRAND, YOUR IDENTITY",
  urduSubtitle: "آپ کا اپنا برانڈ، آپ کی شناخت، معیاری منرل واٹر کے ساتھ",
  targetOffer: "SPECIAL OFFER FOR RESTAURANTS, OFFICES, WEDDING HALLS & BUSINESSES",
  urduTargetOffer: "ریسٹورنٹس، دفاتر، شادی ہالز اور تمام کاروباروں کے لیے خصوصی پیشکش",
  description: "Cuss Fusion Pvt Ltd now offers customized mineral water bottles with your brand name and logo. From logo design to final product and delivery – we handle everything for you!",
  urduDescription: "کَس فیوژن پرائیویٹ لمیٹڈ اب پیش کرتا ہے آپ کے اپنے برانڈ نام اور لوگو کے ساتھ کسٹمائزڈ منرل واٹر بوتلیں۔ لوگو ڈیزائننگ سے لے کر فیکٹری پروڈکشن اور ڈلیوری تک، ہم سب کچھ سنبھالتے ہیں!",
  slogan: "YOUR BRAND. YOUR IDENTITY. OUR RESPONSIBILITY.",
  urduSlogan: "آپ کا برانڈ • آپ کی شناخت • ہماری ذمہ داری",
  subSlogan: "LET US REPRESENT YOUR BRAND IN THE PUREST WAY POSSIBLE. FROM CONCEPT TO CREATION – WE MAKE IT EASY!",
  urduSubSlogan: "اپنے برانڈ کو خالص ترین انداز میں پیش کریں۔ خیال سے تکمیل تک، ہم سب کچھ آسان بناتے ہیں!",
  
  services: [
    {
      id: "logo-design",
      icon: "PenTool",
      title: "LOGO DESIGN",
      urduTitle: "پروفیشنل لوگو اور لیبل ڈیزائننگ",
      desc: "Our creative graphics team crafts bespoke, high-resolution waterproof bottle labels featuring your logo, color palette, and business details.",
      urduDesc: "ہماری ماہر ڈیزائنرز کی ٹیم آپ کے برانڈ کے لیے واٹر پروف اور خوبصورت لیبل تیار کرتی ہے۔"
    },
    {
      id: "bottle-styles",
      icon: "Bottle",
      title: "CUSTOM BOTTLE STYLES & SIZES",
      urduTitle: "مختلف سائز اور دلکش ڈیزائنز",
      desc: "Comprehensive selection of modern ergonomic bottle geometries from compact 330ml dining bottles up to 19L office dispensers.",
      urduDesc: "330 ملی لیٹر سے لے کر 19 لیٹر تک کے مختلف اور جدید بوتلوں کے سائزز دستیاب ہیں۔"
    },
    {
      id: "quality-production",
      icon: "Factory",
      title: "QUALITY PRODUCTION & HYGIENIC PROCESS",
      urduTitle: "اعلیٰ کوالٹی پروڈکشن اور حفظانِ صحت",
      desc: "Automated cleanroom bottling with multi-stage RO, UV, and Ozone sterilization complying with PSQCA & PCRWR standards.",
      urduDesc: "جدید خودکار پلانٹ میں بغیر ہاتھ لگائے جراثیم سے پاک فلنگ اور حکومتی معیار کے مطابق تیاری۔"
    },
    {
      id: "doorstep-delivery",
      icon: "Truck",
      title: "SAFE DELIVERY AT YOUR DOORSTEP",
      urduTitle: "آپ کی دہلیز پر بروقت ڈلیوری",
      desc: "Direct fleet delivery across Peshawar, Khyber Pakhtunkhwa, and nationwide to your restaurants, banquets, or corporate offices.",
      urduDesc: "پشاور اور خیبر پختونخوا میں آپ کے ریسٹورنٹ، آفس یا شادی ہال تک محفوظ اور فوری ڈلیوری۔"
    }
  ],

  bottleSizes: [
    { size: "330ml", label: "330ml Dining", recommended: "Cafes & Airline Dining", minOrder: "15 Cartons", height: "15cm" },
    { size: "500ml", label: "500ml Everyday", recommended: "Restaurants & Wedding Halls", minOrder: "20 Cartons", height: "20cm", popular: true },
    { size: "750ml", label: "750ml Premium", recommended: "Luxury Banquets & VIP Dining", minOrder: "15 Cartons", height: "23cm" },
    { size: "1.5 Ltr", label: "1.5 Litre Family", recommended: "Family Restaurants & Catering", minOrder: "10 Packs", height: "29cm", popular: true },
    { size: "2 Ltr", label: "2.0 Litre Jumbo", recommended: "Events & Bulk Tables", minOrder: "10 Packs", height: "32cm" },
    { size: "5 Ltr", label: "5.0 Litre Dispenser", recommended: "Offices & Guest Houses", minOrder: "10 Gallons", height: "36cm" },
    { size: "19 Ltr", label: "19 Litre Commercial", recommended: "Corporate HQ & Clinics", minOrder: "5 Bottles", height: "48cm" },
  ],

  targetBusinesses: [
    { id: "restaurant", name: "Restaurants & Cafes", icon: "UtensilsCrossed", exampleName: "Royal Charcoal BBQ & Grill" },
    { id: "wedding", name: "Wedding Halls & Banquets", icon: "PartyPopper", exampleName: "Grand Palace Wedding Hall" },
    { id: "corporate", name: "Corporate Offices & Banks", icon: "Building2", exampleName: "Apex Tech Enterprises" },
    { id: "hotel", name: "Hotels & Resorts", icon: "Hotel", exampleName: "Serena Heights Luxury Hotel" },
    { id: "hospital", name: "Hospitals & Medical Centers", icon: "HeartPulse", exampleName: "Shifa Specialist Hospital" },
    { id: "gym", name: "Fitness Clubs & Sports Arenas", icon: "Dumbbell", exampleName: "Titan Elite Fitness Center" },
  ],

  guarantees: [
    { title: "100% QUALITY GUARANTEE", urdu: "سو فیصد کوالٹی گارنٹی", icon: "ShieldCheck" },
    { title: "100% HYGIENE ASSURANCE", urdu: "سو فیصد حفظانِ صحت کی ضمانت", icon: "Droplets" },
    { title: "PREPARED WITH TOP IMPORTED MINERALS IN PAKISTAN", urdu: "امپورٹڈ قدرتی معدنیات سے تیار کردہ", icon: "Sparkles" },
    { title: "PROUDLY MADE IN PAKISTAN", urdu: "پاکستان میں فخر کے ساتھ تیار کردہ", icon: "Flag" },
  ]
};

export const PURIFICATION_STEPS = [
  {
    step: "01",
    name: "Subterranean Aquifer Extraction",
    urduName: "زیر زمین شفاف چشموں سے اخراج",
    desc: "Sourced from 350ft deep pristine geological aquifers in the foothills of Khyber Pakhtunkhwa, protected from all industrial pollutants.",
    urduDesc: "خیبر پختونخوا کے قدرتی اور آلودگی سے پاک 350 فٹ گہرے چشموں سے قدرتی پانی حاصل کیا جاتا ہے۔"
  },
  {
    step: "02",
    name: "Multi-Media Sand & Carbon Filtration",
    urduName: "ملٹی میڈیا ریت اور کاربن فلٹریشن",
    desc: "High-grade activated carbon adsorbs organic impurities, odors, and turbidity while preserving delicate base mineral ions.",
    urduDesc: "اعلیٰ معیار کا ایکٹیویٹڈ کاربن تمام نامیاتی مادوں اور بو کو ختم کر کے شفافیت دیتا ہے۔"
  },
  {
    step: "03",
    name: "Precision Micron Micro-Filtration",
    urduName: "مائیکرون فلٹریشن (0.2 مائیکرون)",
    desc: "Series of 5-micron, 1-micron, and 0.2-micron pharmaceutical filters eliminate all microscopic particulates and sediment.",
    urduDesc: "باریک ترین فلٹرز کے ذریعے ریت یا مٹی کے ذرات کا مکمل خاتمہ۔"
  },
  {
    step: "04",
    name: "Reverse Osmosis (RO) Membrane Desalination",
    urduName: "ریورس اوسموسس (RO) ممبرین",
    desc: "Dow FilmTec semi-permeable membranes systematically balance total dissolved solids (TDS) and strip harmful heavy metals.",
    urduDesc: "جدید جھلیوں کے ذریعے پانی میں موجود نقصان دہ نمکیات کو فلٹر کیا جاتا ہے۔"
  },
  {
    step: "05",
    name: "Natural Mineral Re-Balancing",
    urduName: "قدرتی معدنیات کا متوازن امتزاج",
    desc: "Infusion of pure food-grade Calcium, Magnesium, and Potassium to reconstitute the crisp alpine mineral profile.",
    urduDesc: "صحت بخش کیلشیم، میگنیشیم اور پوٹاشیم کا ملاپ جو ذائقہ اور قوت فراہم کرتا ہے۔"
  },
  {
    step: "06",
    name: "Dual UV Sterilization & Pure Ozonation",
    urduName: "یو وی شعاعیں اور اوزونیشن",
    desc: "Intense ultraviolet irradiation followed by micro-bubble ozone disinfection ensures 100% biological sterility without chemicals.",
    urduDesc: "بغیر کسی کیمیکل کے بیکٹیریا اور وائرس کا سو فیصد خاتمہ۔"
  },
  {
    step: "07",
    name: "Automated Cleanroom Bottling (Class 10,000)",
    urduName: "خودکار اور جراثیم سے پاک پیکنگ",
    desc: "Bottles are sanitized, filled, and sealed in an automated positive-pressure cleanroom without human touch, meeting PSQCA standards.",
    urduDesc: "مکمل خودکار مشینوں سے حفظان صحت کے اصولوں کے مطابق بغیر چھوئے بوتل بندی۔"
  }
];

export const INITIAL_SUBSCRIPTIONS: SubscriptionPlan[] = [
  {
    id: "sub-family",
    title: "Family Vitality Pack",
    urduTitle: "فیملی وائٹلٹی پلان",
    bottleType: "19L Dispenser Bottles + 1.5L Packs",
    quantityPerDelivery: 4,
    frequency: "weekly",
    monthlyPrice: 3800,
    savingsPercent: 20,
    freeDispenser: true,
    recommendedFor: "Households of 4-6 Persons",
    urduRecommendedFor: "4 سے 6 افراد کے گھرانوں کے لیے"
  },
  {
    id: "sub-corporate",
    title: "Corporate & Clinic Hub",
    urduTitle: "کارپوریٹ و کلینک پلان",
    bottleType: "19L Heavy-Duty Dispensers",
    quantityPerDelivery: 10,
    frequency: "weekly",
    monthlyPrice: 8500,
    savingsPercent: 30,
    freeDispenser: true,
    recommendedFor: "Offices, Clinics & Institutions in Peshawar",
    urduRecommendedFor: "دفاتر، ہسپتال اور تعلیمی ادارے"
  },
  {
    id: "sub-fitness",
    title: "Fitness & Personal Starter",
    urduTitle: "ذاتی و فٹنس پیک",
    bottleType: "1.5L x 12 Bottles + 500ml 24-pack",
    quantityPerDelivery: 2,
    frequency: "bi-weekly",
    monthlyPrice: 2200,
    savingsPercent: 15,
    freeDispenser: false,
    recommendedFor: "Athletes, Gym Goers & Singles",
    urduRecommendedFor: "ایتھلیٹس اور روزانہ ورزش کرنے والوں کے لیے"
  }
];

export const INITIAL_SHIPMENT: DeliveryShipment = {
  id: "CF-ORD-9428",
  orderNumber: "#CF-9428",
  productName: "ZEYNO 19L Dispenser (x3) + 1.5L Carton",
  bottleCount: "3 Dispensers + 1 Carton",
  currentStatus: "out_for_delivery",
  estimatedArrival: "Today by 03:30 PM",
  deliveryArea: "Phase 4, Hayatabad, Peshawar",
  driverName: "Muhammad Tariq Khan",
  driverPhone: "+92 312 8876543",
  vanNumber: "Peshawar-LE-8422 (Cuss Fusion Fleet #04)",
  lastUpdated: "12 mins ago",
  milestones: [
    {
      title: "Order Placed & Scheduled",
      urduTitle: "آرڈر تصدیق شدہ",
      time: "08:15 AM",
      completed: true,
      description: "Monthly subscription replenishment activated automatically."
    },
    {
      title: "Lab Quality Checked & Sanitized",
      urduTitle: "لیب ٹیسٹنگ اور سینیٹائزیشن",
      time: "09:30 AM",
      completed: true,
      description: "Batch #ZEY-88 passed TDS 142 ppm & microbiological purity check."
    },
    {
      title: "Dispatched from Hayatabad Factory",
      urduTitle: "فیکٹری سے روانگی",
      time: "11:10 AM",
      completed: true,
      description: "Loaded onto temperature-controlled delivery van."
    },
    {
      title: "Out for Express Delivery",
      urduTitle: "ڈلیوری کے لیے روانہ",
      time: "01:20 PM",
      completed: true,
      current: true,
      description: "Driver is on Ring Road heading towards Phase 4 Hayatabad."
    },
    {
      title: "Delivered & Dispenser Checked",
      urduTitle: "کامیاب ہوم ڈلیوری",
      time: "Estimated 03:30 PM",
      completed: false,
      description: "Contactless delivery with sanitized seal verification."
    }
  ]
};

