// Single source of truth for all 7 fixed Panda Hub Page Types (Task 1 - 0:56 Fathom Full-Screen Fixes)
// Zero em-dashes or en-dashes. Customer-first Panda Hub Certified / Partner framing throughout.

export const PAGE_TABS = [
  {
    id: "home",
    label: "Home",
    path: "pandahub.com/",
    liveUrl: "https://www.pandahub.com/",
    fixNote: "Centered 1280px grid + compact 900px above-the-fold booking deck + zero header clipping",
  },
  {
    id: "state",
    label: "State",
    path: "pandahub.com/state/california",
    liveUrl: "https://www.pandahub.com/state/california",
    fixNote: "H1, Price Estimator, and California Relief Map stay visible simultaneously on 1440px and 1920px+",
  },
  {
    id: "city",
    label: "City",
    path: "pandahub.com/car-detailing/los-angeles-ca",
    liveUrl: "https://www.pandahub.com/car-detailing/los-angeles-ca",
    fixNote: "Balanced 1280px split + clickable LA districts + Low-Pro City Reviews fallback toggle",
  },
  {
    id: "blog",
    label: "Blog",
    path: "pandahub.com/blog",
    liveUrl: "https://www.pandahub.com/blog",
    fixNote: "Topical Map category tree expands across the full 1280px width on large screens (no shrinking)",
  },
  {
    id: "blog-post",
    label: "Blog Post",
    path: "pandahub.com/blog/what-does-car-detailing-mean",
    liveUrl: "https://www.pandahub.com/blog/what-does-car-detailing-mean",
    fixNote: "Centered 1280px ATF template switcher + interactive Cloth & Leather seat cleaning checklist",
  },
  {
    id: "about",
    label: "About",
    path: "pandahub.com/about",
    liveUrl: "https://www.pandahub.com/about",
    fixNote: "Full-screen 1280px Live Network Dashboard + 3-step visual flow (no window shrinking needed)",
  },
  {
    id: "contact",
    label: "Contact",
    path: "pandahub.com/contact",
    liveUrl: "https://www.pandahub.com/contact",
    fixNote: "Zero clipped status pills under sticky nav + balanced full-screen Fastest Route & hourly chart",
  },
];

export const VIEWPORT_MODES = [
  { id: "full", label: "Full Screen", widthLabel: "100% (1920px+)", maxWidth: "100%" },
  { id: "desktop", label: "Desktop", widthLabel: "1440px", maxWidth: "1440px" },
  { id: "tablet", label: "Tablet", widthLabel: "834px", maxWidth: "834px" },
  { id: "mobile", label: "Mobile", widthLabel: "390px", maxWidth: "390px" },
];

export const FULLSCREEN_FIX_AUDIT = [
  {
    area: "Viewport Shell (0:38)",
    before: "Desktop & Mobile preview frames pinned hard-left with up to 75% blank void on wide screens",
    after: "Centered 1280px container inside Full Screen 1920px+ and centered Tablet/Mobile device frames",
  },
  {
    area: "Sticky Navbar (1:20)",
    before: "Sticky header clipped over H1 titles, dark coverage cards, and Contact status pills",
    after: "Unified sticky spacing with safe top clearance and live pandahub.com dropdown parity",
  },
  {
    area: "Home Above-the-Fold (2:15)",
    before: "Booking estimator expanded too tall, pushing the $149 estimate bar and KPIs below the fold",
    after: "Compact 2-column above-the-fold composition keeping H1, estimator, CTA, and visual together",
  },
  {
    area: "State - California (13:49)",
    before: "Oversized map pushed H1 off-screen so selected cities could not be viewed beside the estimator",
    after: "Proportional 560px / 640px grid fitting H1 + Estimator + clickable California pins in one screen",
  },
  {
    area: "Blog Topical Tree (32:02)",
    before: "Interactive category tree shrank too small on large screens instead of spanning the grid",
    after: "Full-width 1280px 4-column interactive Topical Map explorer with instant subgroup drill-down",
  },
  {
    area: "About & Contact (35:30)",
    before: "Both pages required dragging the browser window to half-width to display properly",
    after: "Balanced full-screen 1280px dashboards with responsive 4-column KPIs and hourly reply chart",
  },
];

export const HOME_DATA = {
  categories: [
    { id: "detailing", title: "Detailing", sub: "Clean & protect", base: 149 },
    { id: "maintenance", title: "Maintenance", sub: "Oil, brakes, fluids", base: 119 },
    { id: "repair", title: "Repair", sub: "Diagnose & fix", base: 135 },
    { id: "tires", title: "Tires & glass", sub: "Roadside help", base: 99 },
  ],
  servicesByCategory: {
    detailing: ["Full detailing", "Interior detailing", "Exterior detailing", "Ceramic protection"],
    maintenance: ["Synthetic oil service", "Brake inspection", "Battery replacement", "Fluid flush"],
    repair: ["Engine diagnostic", "Alternator service", "AC recharge", "Starter replacement"],
    tires: ["Mobile tire rotation", "Chip windshield repair", "Flat tire rescue", "TPMS sensor"],
  },
  vehicles: [
    { id: "sedan", label: "Sedan", mult: 1.0 },
    { id: "suv", label: "SUV", mult: 1.18 },
    { id: "truck", label: "Truck", mult: 1.28 },
  ],
  popularTags: ["Interior detailing", "Ceramic protection", "Pet hair removal", "Odor removal"],
  kpis: [
    {
      id: "jobs",
      label: "VERIFIED JOBS",
      value: "12,400+",
      sub: "Completed across North America",
      trendTitle: "Verified mobile detailing jobs (2022 - 2026)",
      trendNote: "Steady year-over-year demand across 46 US and Canadian metro hubs.",
      points: [
        { year: "2022", val: "1,850" },
        { year: "2023", val: "4,200" },
        { year: "2024", val: "7,100" },
        { year: "2025", val: "9,950" },
        { year: "2026", val: "12,400+" },
      ],
      delta: "+2,450 jobs in 2026",
    },
    {
      id: "pros",
      label: "CERTIFIED PROS",
      value: "380",
      sub: "Background & quality vetted",
      trendTitle: "Panda Hub Certified pros on the platform",
      trendNote: "Every partner passes multi-step vetting, equipment checks, and insurance review.",
      points: [
        { year: "2022", val: "40" },
        { year: "2023", val: "120" },
        { year: "2024", val: "210" },
        { year: "2025", val: "310" },
        { year: "2026", val: "380" },
      ],
      delta: "+70 certified pros in 2026",
    },
    {
      id: "cities",
      label: "CITIES SERVED",
      value: "46",
      sub: "US and Canadian metro hubs",
      trendTitle: "Active North American service markets",
      trendNote: "Expanding across California, Texas, Florida, Ontario, and British Columbia.",
      points: [
        { year: "2022", val: "8" },
        { year: "2023", val: "18" },
        { year: "2024", val: "29" },
        { year: "2025", val: "38" },
        { year: "2026", val: "46" },
      ],
      delta: "+8 metro markets in 2026",
    },
    {
      id: "response",
      label: "AVG RESPONSE",
      value: "< 2 h",
      sub: "Direct booking confirmation",
      trendTitle: "Median support & dispatch confirmation time",
      trendNote: "Live dispatch teams confirm bookings and arrival windows in under 2 hours.",
      points: [
        { year: "2022", val: "4.2 h" },
        { year: "2023", val: "3.1 h" },
        { year: "2024", val: "2.4 h" },
        { year: "2025", val: "1.9 h" },
        { year: "2026", val: "1.5 h" },
      ],
      delta: "48% faster than 2023",
    },
  ],
  eeatChunks: [
    {
      id: "pricing",
      label: "Pricing Logic",
      body: "Every Panda Hub Certified detailer carries dedicated purified water tanks, compact power units, pH-neutral shampoos, and commercial hot-water extraction tools directly to your home or workplace driveway. Pricing is standardized across Panda X, Revive, and Black tiers based on vehicle class (sedan, two-row SUV, or three-row SUV and truck) so you compare transparent upfront quotes before confirming a slot.",
      more: "Unlike legacy auto shops that add surprise surcharges after drop-off, Panda Hub locks your package rate online before dispatch. Travel inside 25 miles is included at zero extra cost, optional condition add-ons like heavy pet hair extraction or engine bay degreasing are itemized cleanly up front, and members on Panda One save up to 25% across recurring seasonal bookings in 46 North American cities.",
    },
    {
      id: "vetting",
      label: "Vetting Standards",
      body: "Before joining the platform, every Panda Hub Partner completes a documented commercial equipment audit, interior fabric and matte leather safety test, paint-safe two-bucket wash inspection, and background verification. Only top-scoring local operators earn the Panda Hub Certified badge displayed on city and state coverage pages.",
      more: "Quality monitoring continues after every appointment through verified customer photo reviews, on-time arrival tracking, and median response audits. Detailers who maintain 4.8+ verified ratings receive priority dispatch across high-demand neighborhoods in Los Angeles, Toronto, Austin, Miami, and San Diego.",
    },
    {
      id: "guarantee",
      label: "Quality Guarantee",
      body: "Every booking carries zero upfront deposit until your Panda Hub Certified detailer formally accepts the appointment window. If weather shifts or your plans change, you can move or cancel your booking directly from your customer dashboard at zero fee over 24 hours ahead.",
      more: "After completion, every Panda X, Revive, and Black detail is backed by the 48-hour Panda Hub Quality Guarantee and dedicated human support Mon through Sat from 08:00 to 20:00. If any seam, glass panel, or carpet section falls short of the published checklist, our quality assurance team coordinates a priority touch-up review at no additional cost.",
    },
  ],
  servicesCatalog: [
    { name: "Full Car Detailing", cat: "Detailing", price: "$149", duration: "2.5 - 3.5 h", pros: 312, desc: "Complete interior vacuum, steam sanitation, hand wash, clay decontamination, and sealant." },
    { name: "Interior Deep Clean", cat: "Interior", price: "$119", duration: "1.5 - 2.5 h", pros: 298, desc: "Hot-water seat extraction, leather conditioning, vent brushing, and stain neutralization." },
    { name: "Exterior Wash & Wax", cat: "Detailing", price: "$99", duration: "1 - 1.5 h", pros: 284, desc: "Scratch-free foam bath, wheel barrel clean, tire dressing, and hydrophobic paint protection." },
    { name: "Ceramic Paint Sealant", cat: "Protection", price: "$249", duration: "3 - 4 h", pros: 176, desc: "Multi-month SiO2 gloss barrier shielding clear coat from UV rays, road film, and water spots." },
    { name: "Pet Hair & Odor Reset", cat: "Interior", price: "$139", duration: "2 - 3 h", pros: 241, desc: "Multi-stage fur extraction combined with enzyme odor neutralizer for family and pet vehicles." },
    { name: "Engine Bay Detail", cat: "Specialty", price: "$79", duration: "45 min", pros: 194, desc: "Safe low-pressure degreasing, delicate electrical masking, and matte plastic dressing." },
  ],
  faqs: [
    {
      q: "Do Panda Hub Certified detailers bring their own water and electricity?",
      a: "Yes. Mobile detailers arrive fully equipped with onboard purified water tanks, compact power units, pH-neutral shampoos, and hot-water extractors so your vehicle can be detailed in your driveway, apartment lot, or office parking area without hookups.",
    },
    {
      q: "What is the difference between Panda X, Revive, and Black packages?",
      a: "Panda X is our fast maintenance refresh for lightly driven vehicles, Revive adds deep carpet extraction and leather conditioning for family cars, and Black delivers our most thorough multi-stage interior and exterior restoration.",
    },
    {
      q: "How quickly can I book a same-day detail in my city?",
      a: "Across major US and Canadian metros like Los Angeles, Austin, and Toronto, the median first available slot opens the same day, with booking confirmation in under 2 hours.",
    },
    {
      q: "What if I need to reschedule due to weather?",
      a: "You can move your appointment to another day directly from your dashboard at zero fee whenever weather or schedule changes occur over 24 hours ahead.",
    },
  ],
};

export const CALIFORNIA_CITIES = [
  { id: "sacramento", name: "Sacramento", pros: 22, median: 124, rating: "4.88", reviews: 412, slot: "Today 3 PM", rx: 45, ry: 22, recent: "Interior deep clean booked 14 min ago" },
  { id: "san-francisco", name: "San Francisco", pros: 29, median: 139, rating: "4.92", reviews: 620, slot: "Today 2 PM", rx: 25, ry: 34, recent: "Full detail booked 6 min ago" },
  { id: "san-jose", name: "San Jose", pros: 33, median: 135, rating: "4.91", reviews: 540, slot: "Today 1 PM", rx: 32, ry: 46, recent: "Ceramic sealant booked 11 min ago" },
  { id: "fresno", name: "Fresno", pros: 11, median: 115, rating: "4.86", reviews: 188, slot: "Tomorrow 9 AM", rx: 50, ry: 50, recent: "Paint correction booked in Clovis" },
  { id: "los-angeles", name: "Los Angeles", pros: 88, median: 129, rating: "4.94", reviews: 1240, slot: "Today 2 PM", rx: 51, ry: 67, recent: "Full detail booked 3 min ago in Santa Monica" },
  { id: "long-beach", name: "Long Beach", pros: 17, median: 125, rating: "4.89", reviews: 264, slot: "Today 4 PM", rx: 44, ry: 77, recent: "Exterior wash booked 19 min ago" },
  { id: "irvine", name: "Irvine", pros: 18, median: 132, rating: "4.93", reviews: 315, slot: "Today 3 PM", rx: 68, ry: 77, recent: "Leather conditioning booked 9 min ago" },
  { id: "san-diego", name: "San Diego", pros: 41, median: 128, rating: "4.92", reviews: 780, slot: "Today 1 PM", rx: 61, ry: 88, recent: "Full detail booked 5 min ago in La Jolla" },
];

export const STATE_SERVICES = [
  { id: "interior", label: "Interior", base: 129, range: "$105 to $168" },
  { id: "exterior", label: "Exterior", base: 99, range: "$85 to $139" },
  { id: "full", label: "Full detail", base: 209, range: "$163 to $288" },
  { id: "ceramic", label: "Ceramic", base: 349, range: "$289 to $460" },
];

export const LA_DISTRICTS = [
  { id: "los-angeles", name: "Los Angeles", pros: 88, reply: "1 h 48", median: 129, slot: "Today 2 PM", pro: "Marco R.", proReviews: 412, from: 119 },
  { id: "santa-monica", name: "Santa Monica", pros: 14, reply: "1 h 12", median: 139, slot: "Today 1 PM", pro: "Elena V.", proReviews: 289, from: 129 },
  { id: "burbank", name: "Burbank", pros: 11, reply: "1 h 35", median: 124, slot: "Today 3 PM", pro: "Devon K.", proReviews: 194, from: 115 },
  { id: "pasadena", name: "Pasadena", pros: 16, reply: "1 h 24", median: 132, slot: "Today 2 PM", pro: "Luis M.", proReviews: 326, from: 122 },
  { id: "beverly-hills", name: "Beverly Hills", pros: 19, reply: "58 min", median: 149, slot: "Today 12 PM", pro: "Sophia T.", proReviews: 451, from: 139 },
];

export const CUSTOMER_REVIEWS = [
  {
    name: "Daniel K.",
    city: "Santa Monica, CA",
    car: "Tesla Model Y - Full Detail",
    rating: "5.0",
    quote: "Booked at 9 AM and our Panda Hub Certified detailer arrived on time with water and power. White vegan leather seats and trunk carpet look factory fresh.",
  },
  {
    name: "Priya N.",
    city: "Pasadena, CA",
    car: "Honda CR-V - Interior + Pet Hair",
    rating: "5.0",
    quote: "Two golden retrievers left hair in every seam. Three hours later in our own driveway, zero hair remained and the cabin smelled completely neutral.",
  },
  {
    name: "Marcus H.",
    city: "Burbank, CA",
    car: "BMW X5 - Ceramic Sealant",
    rating: "4.9",
    quote: "Upfront price matched checkout to the dollar. Having a vetted Panda Hub Partner handle everything while I worked from home saved my whole Saturday.",
  },
];

export const BLOG_CLUSTERS = [
  {
    id: "interior",
    title: "Interior Care",
    count: "38 guides",
    summary: "Seats, leather, smoke odor, pet hair, and carpet extraction",
    subtopics: [
      { title: "How to Clean Cloth & Leather Car Seats", reads: "14,200 reads", time: "7 min" },
      { title: "Getting Smoke Smell Out of a Car Permanently", reads: "8,700 reads", time: "8 min" },
      { title: "Removing Embedded Pet Hair Without Scratching Trim", reads: "6,400 reads", time: "5 min" },
      { title: "Safe Dashboard & Infotainment Screen Cleaning", reads: "4,900 reads", time: "4 min" },
    ],
  },
  {
    id: "paint",
    title: "Paint & Ceramic",
    count: "34 guides",
    summary: "Wax vs ceramic coating, water spots, clay bar, swirl removal",
    subtopics: [
      { title: "Ceramic Coating vs Car Wax: Real Durability Breakdown", reads: "11,200 reads", time: "6 min" },
      { title: "How to Remove Hard Water Spots From Clear Coat", reads: "5,100 reads", time: "5 min" },
      { title: "Clay Bar Decontamination Step-by-Step Guide", reads: "4,300 reads", time: "6 min" },
      { title: "Preventing Micro-Swirls During Driveway Washes", reads: "3,800 reads", time: "5 min" },
    ],
  },
  {
    id: "cost",
    title: "Cost & Pricing",
    count: "26 guides",
    summary: "Sedan vs SUV rates, mobile vs in-shop value, tip etiquette",
    subtopics: [
      { title: "Car Detailing Cost Guide by Vehicle Size (2026)", reads: "16,800 reads", time: "6 min" },
      { title: "Mobile Car Detailing vs In-Shop Detailing Compared", reads: "9,100 reads", time: "5 min" },
      { title: "How Often Should You Detail a Daily Driver?", reads: "7,600 reads", time: "4 min" },
      { title: "Why Certain Detailing Packages Cost More", reads: "4,200 reads", time: "5 min" },
    ],
  },
  {
    id: "parts",
    title: "Car Parts & Engine",
    count: "42 guides",
    summary: "Engine bay degreasing, oxidized headlights, wheels, rubber trim",
    subtopics: [
      { title: "Safe Engine Bay Cleaning Without Damaging Sensors", reads: "6,900 reads", time: "6 min" },
      { title: "Restoring Cloudy Headlights for Night Visibility", reads: "5,700 reads", time: "5 min" },
      { title: "Brake Dust Removal for Painted Alloy Wheels", reads: "4,100 reads", time: "4 min" },
      { title: "Protecting Exterior Black Trim From UV Fading", reads: "3,500 reads", time: "4 min" },
    ],
  },
];

export const BLOG_POSTS_GRID = [
  {
    title: "Getting Smoke Smell Out of a Car",
    desc: "Why air fresheners fail and what removes the odor source from headliners and vents.",
    meta: "8 min read  |  8,700 reads",
    image: "/images/hero-detailing.jpg",
    tag: "Interior Care",
  },
  {
    title: "Cleaning Leather Seats Safely",
    desc: "pH-neutral cleaners that lift oils while preserving factory matte leather texture.",
    meta: "5 min read  |  3,900 reads",
    image: "/images/ceramic-macro.jpg",
    tag: "Interior Care",
  },
  {
    title: "How to Remove Water Spots",
    desc: "Spotting mineral etching versus surface deposits and the safest correction method.",
    meta: "5 min read  |  3,400 reads",
    image: "/images/ceramic-macro.jpg",
    tag: "Paint & Ceramic",
  },
  {
    title: "What a Mobile Detailer Needs",
    desc: "Water, power, driveway clearance, and what happens when apartment parking is tight.",
    meta: "4 min read  |  2,800 reads",
    image: "/images/hero-detailing.jpg",
    tag: "Booking Guide",
  },
];

export const BLOG_QUICK_ANSWERS = [
  { q: "How often should a car be detailed?", a: "Every 4 to 6 months for a daily driver, or every 3 months if parked outdoors year-round." },
  { q: "Is ceramic coating worth it?", a: "It lasts 2 to 5 years against 2 to 3 months for carnauba wax, paying off if you keep the car." },
  { q: "How long does a full detail take?", a: "2.5 to 4 hours for a sedan, and 3.5 to 5 hours for a three-row SUV or truck." },
  { q: "Does detailing remove deep scratches?", a: "Light clear-coat swirls are removed via polishing; deep scratches through primer need touch-up paint." },
];

export const BLOG_POST_TYPES = [
  { id: "how-to", title: "How-to guide", sub: "Steps the reader can tick off", icon: "wrench" },
  { id: "cost", title: "Cost guide", sub: "Live price estimator", icon: "dollar" },
  { id: "comparison", title: "Comparison", sub: "Verdict finder & lifespan chart", icon: "scale" },
  { id: "definition", title: "Definition", sub: "Knowledge panel and stages", icon: "book" },
  { id: "brand", title: "Brand comparison", sub: "Head to head with repair data", icon: "vs" },
  { id: "car-part", title: "Car part", sub: "Clickable car diagram", icon: "car" },
  { id: "engine", title: "Engine topic", sub: "Engine layout explorer", icon: "cog" },
];

export const BLOG_POST_TEMPLATES = {
  "how-to": {
    breadcrumb: "Home / Blog / Interior Care / How to clean car seats",
    badge: "HOW-TO GUIDE",
    title: "How to Clean Car Seats: Cloth, Leather and Stain Removal",
    shortLabel: "SHORT ANSWER",
    shortAnswer: "Clean car seats by vacuuming first, treating stains by type, then cleaning by material: shampoo and extraction for cloth, a pH-neutral cleaner and conditioner for leather. Let seats dry fully before driving.",
    readTime: "7 min read | Updated Dec 2026",
    specs: [
      { k: "PRO TIME", v: "2 to 3 h" },
      { k: "PRO PRICE", v: "from $99" },
      { k: "SEARCHES", v: "110,000/mo" },
      { k: "COVERS", v: "Cloth, leather" },
    ],
    tools: ["Vacuum", "Upholstery cleaner", "Stiff brush", "Wet vac", "Microfiber towels"],
    plans: {
      cloth: [
        { title: "Vacuum seats and seams", desc: "Crevice tool along every seam and under the seat." },
        { title: "Pre-treat stains by type", desc: "Food, ink, and coffee each need their own cleaner." },
        { title: "Shampoo the fabric", desc: "Work upholstery cleaner in with a stiff brush." },
        { title: "Extract with a wet vac", desc: "Pull the dirty solution back out of the foam." },
        { title: "Air-dry fully", desc: "Windows open; no driving until the seats are dry." },
      ],
      leather: [
        { title: "Soft-brush and vacuum creases", desc: "Lift grit out of perforated holes before adding moisture." },
        { title: "Apply pH-neutral leather foam", desc: "Spray onto a microfiber applicator, never directly on pores." },
        { title: "Agitate gently in circles", desc: "Use a horsehair brush to lift body oils and dye transfer." },
        { title: "Wipe clean with damp towel", desc: "Buff off residue until leather shows a natural matte finish." },
        { title: "Condition and UV-protect", desc: "Seal with non-greasy leather conditioner to prevent cracking." },
      ],
    },
    ctaEyebrow: "RATHER HAVE A PRO DO IT?",
    ctaTitle: "Interior detail from $99, 2 to 3 h at your door",
    ctaBtn: "Find detailers",
  },
  cost: {
    breadcrumb: "Home / Blog / Costs and Value / Car detailing cost",
    badge: "COST GUIDE",
    title: "Car Detailing Cost: Average Prices by Package, Vehicle Size and City",
    shortLabel: "SHORT ANSWER",
    shortAnswer: "A full car detail costs $209 on average, with a range from $149 to $289. An SUV costs about 22% more than a sedan and a truck about 34% more.",
    readTime: "6 min read | Updated Dec 2026",
    specs: [
      { k: "FULL DETAIL", v: "$209 avg" },
      { k: "RANGE", v: "$149 to $289" },
      { k: "INTERIOR", v: "from $99" },
      { k: "EXTERIOR", v: "from $89" },
    ],
    estimator: {
      services: [
        { id: "full", label: "Full detail", sedan: 209, suv: 255, truck: 280, min: 149, max: 289 },
        { id: "interior", label: "Interior", sedan: 129, suv: 158, truck: 175, min: 99, max: 199 },
        { id: "exterior", label: "Exterior", sedan: 99, suv: 119, truck: 135, min: 89, max: 159 },
      ],
    },
    ctaEyebrow: "EXACT QUOTE IN 20 SECONDS",
    ctaTitle: "Travel and water included, $0 deposit",
    ctaBtn: "Get my quote",
  },
  comparison: {
    breadcrumb: "Home / Blog / Exterior and Paint / Wax vs ceramic coating",
    badge: "COMPARISON",
    title: "Wax vs Ceramic Coating: Protection, Cost and Lifespan Compared",
    shortLabel: "SHORT VERDICT",
    shortAnswer: "Choose a ceramic coating for a car that stays outside or that you plan to keep, because it lasts 2 to 5 years. Choose wax if you are happy to renew it every 3 to 6 months or plan to sell soon, because it costs far less.",
    readTime: "5 min read | Updated Dec 2026",
    optionA: { label: "OPTION A", name: "Wax", life: "Lasts 3 to 6 months", note: "Far lower cost" },
    optionB: { label: "OPTION B", name: "Ceramic coating", life: "Lasts 2 to 5 years", note: "$749 average" },
    ctaEyebrow: "COMPARE PROS",
    ctaTitle: "Ceramic certified detailers, $749 average",
    ctaBtn: "Compare pros",
  },
  definition: {
    breadcrumb: "Home / Blog / Detailing Basics / What is car detailing",
    badge: "DEFINITION",
    title: "What Is Car Detailing: Definition, Stages and How It Differs From a Wash",
    shortLabel: "DEFINITION",
    shortAnswer: "Car detailing is the thorough cleaning, restoration, and finishing of a vehicle's interior and exterior. A full detail covers both and follows a 50 point checklist, which is what sets it apart from a car wash.",
    readTime: "5 min read | Updated Dec 2026",
    stages: [
      { num: 1, name: "Wash", desc: "A hand wash with the two-bucket method lifts dirt without scratching the paint." },
      { num: 2, name: "Decontaminate", desc: "Iron remover and clay bar dissolve embedded brake dust and industrial fallout." },
      { num: 3, name: "Correct", desc: "Machine polishing levels fine swirl marks and oxidation to restore deep gloss." },
      { num: 4, name: "Protect", desc: "Carnauba wax, polymer sealant, or SiO2 ceramic locks in UV and water beading." },
      { num: 5, name: "Interior", desc: "Steam sanitization, hot-water carpet extraction, and pH-neutral leather conditioning." },
    ],
    facts: [
      ["Covers", "Interior and exterior"],
      ["Standard", "50 point checklist"],
      ["Interior time", "2 to 3 h"],
      ["Full detail", "from $149"],
      ["Not the same as", "A car wash"],
    ],
    related: ["Interior detailing", "Paint correction", "Ceramic coating"],
    ctaEyebrow: "BOOK A DETAIL",
    ctaTitle: "12,400+ verified jobs, rated 4.9",
    ctaBtn: "Find a detailer",
  },
  brand: {
    breadcrumb: "Home / Blog / Car Brands and Model Comparisons / Toyota vs Honda",
    badge: "BRAND COMPARISON",
    title: "Toyota vs Honda: Reliability, Maintenance, and Ownership Costs",
    shortLabel: "SHORT VERDICT",
    shortAnswer: "Both brands score 4.0 out of 5 for reliability. Honda ranks 1st of 32 brands at $428 a year in repairs; Toyota ranks 8th at $441. Both cost about a third less to keep running than the $652 industry average.",
    readTime: "8 min read | Updated Dec 2026",
    brandA: { name: "Toyota", stat: "$441/yr", sub: "8th of 32 brands" },
    brandB: { name: "Honda", stat: "$428/yr", sub: "1st of 32 brands" },
    datasets: {
      whole: {
        label: "Whole brand",
        metrics: [
          { name: "Yearly repair cost", winner: "Honda wins", aVal: "$441", bVal: "$428", aPct: 68, bPct: 66, avgPct: 95, avgLabel: "$652 avg" },
          { name: "Reliability score", winner: "Tie", aVal: "4.0", bVal: "4.0", aPct: 80, bPct: 80 },
          { name: "Rank among 32 brands", winner: "Honda wins", aVal: "8th", bVal: "1st", aPct: 75, bPct: 98 },
          { name: "Chance a repair is severe", winner: "Honda wins", aVal: "12%", bVal: "10%", aPct: 48, bPct: 40 },
        ],
      },
      compact: {
        label: "Corolla vs Civic",
        metrics: [
          { name: "Yearly repair cost", winner: "Toyota wins", aVal: "$362", bVal: "$368", aPct: 55, bPct: 56, avgPct: 95, avgLabel: "$652 avg" },
          { name: "Reliability score", winner: "Tie", aVal: "4.5", bVal: "4.5", aPct: 90, bPct: 90 },
          { name: "Compact segment rank", winner: "Honda wins", aVal: "3rd", bVal: "1st", aPct: 84, bPct: 98 },
          { name: "Chance a repair is severe", winner: "Toyota wins", aVal: "7%", bVal: "10%", aPct: 28, bPct: 40 },
        ],
      },
      suv: {
        label: "RAV4 vs CR-V",
        metrics: [
          { name: "Yearly repair cost", winner: "Honda wins", aVal: "$429", bVal: "$407", aPct: 66, bPct: 62, avgPct: 95, avgLabel: "$652 avg" },
          { name: "Reliability score", winner: "Honda wins", aVal: "4.0", bVal: "4.5", aPct: 80, bPct: 90 },
          { name: "Compact SUV rank", winner: "Honda wins", aVal: "5th", bVal: "2nd", aPct: 80, bPct: 94 },
          { name: "Chance a repair is severe", winner: "Honda wins", aVal: "10%", bVal: "9%", aPct: 40, bPct: 36 },
        ],
      },
    },
    ctaEyebrow: "PROTECT LONG-TERM RESALE",
    ctaTitle: "Keep Toyota & Honda paint spotless at your door",
    ctaBtn: "Find detailers",
  },
  "car-part": {
    breadcrumb: "Home / Blog / Car Paint Bodywork and Collision Repair / What is a fender",
    badge: "CAR PART",
    title: "What Is a Fender on a Car? Location, Job and Materials",
    shortLabel: "DEFINITION",
    shortAnswer: "A fender is the body panel that arches over a car's front wheel, between the front door and the bumper. It keeps mud, water, and stones thrown up by the tire off the car and off people nearby.",
    readTime: "5 min read | Updated Dec 2026",
    specs: [
      { k: "SEARCHES", v: "16,680/mo" },
      { k: "LOCATION", v: "Front wheel arch" },
      { k: "JOB", v: "Blocks road spray" },
      { k: "MADE OF", v: "Steel or plastic" },
    ],
    parts: [
      { id: "rear-quarter", name: "Rear quarter panel", alias: "Rear wing (UK)", desc: "Welded structural body panel curving over the rear wheel from the rear door to the taillight.", cx: 92, cy: 66 },
      { id: "rear-door", name: "Rear door panel", alias: "Back passenger door", desc: "Hinged side panel enclosing rear passengers; prone to parking-lot door dings and road tar.", cx: 186, cy: 68 },
      { id: "front-door", name: "Front door panel", alias: "Driver / passenger door", desc: "Primary entry door holding side mirror, handle, and window seals between fender and rear door.", cx: 254, cy: 68 },
      { id: "front-fender", name: "Front fender", alias: "Also called a wing (UK)", desc: "The panel that wraps over the front wheel, between the front door and the bumper. It stops mud, water, and stones thrown by the tire from hitting the car and people nearby.", cx: 328, cy: 64 },
      { id: "hood", name: "Hood", alias: "Bonnet (UK)", desc: "Hinged front panel covering the engine bay; takes the highest impact from highway rock chips and UV sun.", cx: 344, cy: 50 },
      { id: "bumper", name: "Front bumper cover", alias: "Front fascia", desc: "Impact-absorbing thermoplastic shell across the nose that absorbs low-speed parking scrapes and bugs.", cx: 374, cy: 72 },
    ],
    ctaEyebrow: "SCUFFED OR DULL FENDER?",
    ctaTitle: "Paint correction and detailing pros at your door",
    ctaBtn: "Find a pro",
  },
  engine: {
    breadcrumb: "Home / Blog / Car Specifications and Performance / Types of engines",
    badge: "ENGINE TOPIC",
    title: "Different Types of Engines: Inline, V, Flat, W and Rotary",
    shortLabel: "SHORT ANSWER",
    shortAnswer: "Car engines are grouped by how their cylinders are arranged. The five main layouts are inline, V, flat, W, and rotary. Most everyday cars use an inline-4, while V6 and V8 engines power trucks, SUVs, and faster cars.",
    readTime: "7 min read | Updated Dec 2026",
    specs: [
      { k: "SEARCHES", v: "1,800/mo" },
      { k: "LAYOUTS", v: "5 main types" },
      { k: "MOST COMMON", v: "Inline-4" },
      { k: "MOST COMPACT", v: "Rotary" },
    ],
    layouts: [
      { id: "inline", label: "Inline", title: "Inline engine", desc: "All cylinders stand in one straight row over the crankshaft.", foundIn: "Most compact and midsize cars, as an inline-4", strength: "Simple, cheap to build and easy to service", tradeoff: "Gets long beyond 6 cylinders" },
      { id: "v", label: "V", title: "V-shaped engine", desc: "Two banks of cylinders angle outward in a V sharing one crankshaft.", foundIn: "SUVs, pickup trucks, and performance sedans (V6, V8)", strength: "Packs 6 to 12 cylinders into a shorter engine bay", tradeoff: "Two cylinder heads mean higher maintenance cost" },
      { id: "flat", label: "Flat", title: "Flat (Boxer) engine", desc: "Cylinders lie horizontally opposite each other like boxing gloves.", foundIn: "Subaru models and Porsche 911 sports cars", strength: "Ultra-low center of gravity for planted cornering", tradeoff: "Wider footprint makes spark plug access tighter" },
      { id: "w", label: "W", title: "W-layout engine", desc: "Four staggered banks converge in a compact W formation (like two V engines).", foundIn: "Ultra-luxury grand tourers and hypercars (W12, W16)", strength: "Massive cylinder count in surprisingly short length", tradeoff: "Complex cooling and specialized servicing" },
      { id: "rotary", label: "Rotary", title: "Wankel rotary engine", desc: "A triangular rotor spins inside an oval housing instead of pistons.", foundIn: "Classic Mazda RX sports cars and modern range extenders", strength: "High-revving power from tiny, lightweight size", tradeoff: "Lower fuel efficiency and stricter oil upkeep" },
    ],
    ctaEyebrow: "ENGINE BAY LOOKING GRIMY?",
    ctaTitle: "Engine bay detailing by vetted pros",
    ctaBtn: "Find a pro",
  },
};

export const ABOUT_DATA = {
  liveStats: [
    { label: "PROS ONLINE NOW", value: "1,025", sub: "50% of 2,060 certified pros", delta: "+12% today" },
    { label: "JOBS BOOKED TODAY", value: "3,922", sub: "+34% vs this time yesterday", delta: "Peak afternoon" },
    { label: "MEDIAN ARRIVAL", value: "61 min", sub: "Fastest: Kansas City (38 min)", delta: "On-time 97.4%" },
    { label: "AVERAGE RATING", value: "4.81 / 5", sub: "Verified across 2,060 pros", delta: "12,400+ reviews" },
  ],
  cities: [
    { city: "Toronto, ON", pros: 142, bookingsToday: 518, arrival: "49 min", medianPrice: "$135", topService: "Full Detail (62%)" },
    { city: "Los Angeles, CA", pros: 88, bookingsToday: 412, arrival: "58 min", medianPrice: "$129", topService: "Interior Deep Clean (54%)" },
    { city: "Austin, TX", pros: 64, bookingsToday: 296, arrival: "52 min", medianPrice: "$124", topService: "Full Detail (58%)" },
    { city: "Miami, FL", pros: 71, bookingsToday: 344, arrival: "63 min", medianPrice: "$138", topService: "Ceramic & Exterior (49%)" },
    { city: "Chicago, IL", pros: 59, bookingsToday: 248, arrival: "66 min", medianPrice: "$132", topService: "Salt & Interior Reset (61%)" },
  ],
  steps: [
    { num: "STEP 1", title: "Tell us what your car needs", desc: "Choose Full, Interior, or Exterior detailing and your vehicle type for transparent upfront pricing." },
    { num: "STEP 2", title: "Matched with a Certified Pro", desc: "Panda Hub dispatches a background-checked, insured Panda Hub Partner in your neighborhood." },
    { num: "STEP 3", title: "Detailed at your driveway", desc: "Your pro arrives with onboard water and power, backed by the Panda Hub quality guarantee." },
  ],
  companyProfile: [
    { k: "HEADQUARTERS", v: "Toronto / Etobicoke, Ontario (North American mobile network)" },
    { k: "INDUSTRY CLASSIFICATION", v: "NAICS 811192 (Car Washes & Mobile Auto Detailing)" },
    { k: "RECOGNITION", v: "BBB Accredited Business & Deloitte Technology Fast 50 Winner" },
    { k: "CORE PACKAGES", v: "Panda X, Revive, and Black standardized mobile tiers" },
    { k: "EDITORIAL POLICY", v: "All car care guides are technically reviewed by Panda Hub Certified field pros" },
  ],
};

export const CONTACT_DATA = {
  topics: [
    {
      id: "booking",
      label: "A booking",
      eta: "Under 45 min",
      team: "Live Dispatch & Booking Desk",
      actions: [
        { title: "Move a booking to another day", note: "Instant via dashboard", badge: "Instant" },
        { title: "Cancel a booking", note: "Zero fee over 24 h ahead", badge: "Free > 24 h" },
        { title: "Detailer arrival update", note: "Live ETA text within 15 min", badge: "Under 2 h" },
        { title: "Add a service on the day", note: "Confirm pet hair or engine bay", badge: "On the spot" },
      ],
    },
    {
      id: "billing",
      label: "A charge or refund",
      eta: "Under 60 min",
      team: "Billing & Receipts Team",
      actions: [
        { title: "Download itemized receipt", note: "Instant PDF for business fleets", badge: "Instant" },
        { title: "Review a price adjustment", note: "Verified against quote ID", badge: "Under 60 min" },
        { title: "Apply a promo or gift card", note: "Retroactive check before close", badge: "Same day" },
        { title: "Panda One billing cycle", note: "Pause or renew anytime", badge: "Instant" },
      ],
    },
    {
      id: "quality",
      label: "The result of a detail",
      eta: "Under 40 min",
      team: "Quality Assurance & Guarantee",
      actions: [
        { title: "Request a 48-hour touch-up", note: "Covered by Panda Hub Guarantee", badge: "Priority" },
        { title: "Upload post-detail photos", note: "Reviewed by senior lead", badge: "Under 40 min" },
        { title: "Speak with a live supervisor", note: "Real human support team", badge: "Mon - Sat" },
        { title: "Insurance claim assistance", note: "Documented step-by-step", badge: "Dedicated" },
      ],
    },
    {
      id: "partner",
      label: "Joining as a detailer",
      eta: "Under 24 h",
      team: "Partner Certification Onboarding",
      actions: [
        { title: "Check city onboarding slots", note: "46 active metro hubs", badge: "Instant" },
        { title: "Equipment & insurance checklist", note: "Water tank & extractor specs", badge: "Guide" },
        { title: "Submit Partner application", note: "Reviewed within 1 business day", badge: "24 h" },
        { title: "Partner payout schedule", note: "Weekly direct deposit details", badge: "Info" },
      ],
    },
  ],
  hourlyReply: [
    { hr: "08", mins: 62, speed: "med", label: "08:00 - 1 h 02 median" },
    { hr: "09", mins: 48, speed: "fast", label: "09:00 - 48 min median" },
    { hr: "10", mins: 41, speed: "fast", label: "10:00 - 41 min (Fastest hour)" },
    { hr: "11", mins: 58, speed: "med", label: "11:00 - 58 min median" },
    { hr: "12", mins: 74, speed: "busy", label: "12:00 - 1 h 14 lunch peak" },
    { hr: "13", mins: 56, speed: "med", label: "13:00 - 56 min median" },
    { hr: "14", mins: 45, speed: "fast", label: "14:00 - 45 min median" },
    { hr: "15", mins: 64, speed: "med", label: "15:00 - 1 h 04 median" },
    { hr: "16", mins: 79, speed: "busy", label: "16:00 - 1 h 19 afternoon rush" },
    { hr: "17", mins: 84, speed: "busy", label: "17:00 - 1 h 24 end-of-day rush" },
  ],
};
