// All site copy lives here: one language, Bangla with English terms mixed in (the way Bangladeshi parents
// actually talk about it: "Device", "Follow-up", "Aftercare"). Numbers use English digits.
// Sources: the client's requirements PDF, brand guideline (business card), and sakinahealthcenter.com (Dec 2026).
// Lines marked CONFIRM are open questions for the client; see README.md.

export const site = {
  name: 'Sakina Health Center',
  nameBn: 'সাকিনা হেলথ সেন্টার',
  tagline: 'বাংলাদেশের প্রথম শুধুমাত্র খৎনা সেবা প্রতিষ্ঠান',
  // Hotline printed on every reel and on the current site; also the WhatsApp number.
  phone: '01973-932390',
  phoneHref: 'tel:+8801973932390',
  // From the business card in the brand guideline.
  hotline: '09639-939390',
  hotlineHref: 'tel:+8809639939390',
  whatsapp: 'https://wa.me/8801973932390',
  // Business card: info@…  Current site: sakinahealthcenter@gmail.com. CONFIRM which to show.
  email: 'info@sakinahealthcenter.com',
  founded: 2020,
  social: {
    facebook: 'https://www.facebook.com/sakinahealthcenter/',
    instagram: 'https://www.instagram.com/sakinahealthcenter/',
    youtube: 'https://www.youtube.com/@sakinahealthcenter',
    tiktok: 'https://www.tiktok.com/@sakina_health_center',
  },
}

export const nav = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Methods', mega: true },
  { to: '/doctors', label: 'Doctors' },
  { to: '/branches', label: 'Branches' },
  { to: '/videos', label: 'Videos' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact' },
]

export const moreNav = [
  { to: '/why-sakina', label: 'Why Sakina' },
  { to: '/reviews', label: 'Parents’ Voices' },
  { to: '/free-consultation', label: 'Free Consultation' },
  { to: '/book', label: 'Book Appointment' },
]

export const stats = {
  total: 7000,
  years: 6,
  branches: 3,
  // About page: newborn–4 yrs 3,500 · 4–7 yrs 2,500 · above 7 yrs 1,000+
  split: [
    { n: 3500, label: 'নবজাতক থেকে 4 বছর', color: 'bg-teal' },
    { n: 2500, label: '4 থেকে 7 বছর', color: 'bg-green' },
    { n: 1000, label: '7 বছরের বেশি', color: 'bg-lime' },
  ],
}

export type Method = {
  slug: string
  name: string
  tagline: string
  short: string
  image: string
  time: string
  recovery: string
  bestFor: string
  points: string[]
  body: string[]
  steps: string[]
}

export const methods: Method[] = [
  {
    slug: 'alisklamp',
    name: 'AlisKlamp Method',
    tagline: 'Safe. Simple. Effective.',
    short: 'আমাদের সবচেয়ে বেশি ব্যবহৃত Method। খৎনার পরপরই বাবু প্যান্ট পরে হাঁটতে ও গোসল করতে পারে।',
    image: 'father-baby',
    time: 'সর্বোচ্চ 15 মিনিট',
    recovery: '3 দিনে Device খোলা',
    bestFor: 'নবজাতক থেকে সব বয়সের শিশু',
    points: [
      'Bed Rest-এর দরকার নেই',
      'সেলাই ও ব্যান্ডেজ লাগে না',
      'Device খোলা মাত্র 10 সেকেন্ডের কাজ',
    ],
    body: [
      'প্রথমে Spray ও Local Anaesthesia দিয়ে জায়গাটি অবশ করা হয়। এরপর বাবুর মাপ অনুযায়ী একটি Device বসিয়ে অতিরিক্ত চামড়া কেটে ফেলা হয়। পুরো Procedure শেষ হতে সর্বোচ্চ 15 মিনিট লাগে।',
      'খৎনার পরপরই বাবু প্যান্ট পরতে, হাঁটতে ও গোসল করতে পারে। সাধারণত 3 দিন পর Device খুলে ফেলা হয়, যা মাত্র 10 সেকেন্ডের একটি কাজ।',
    ],
    steps: [
      'Spray ও Local Anaesthesia',
      'মাপমতো Device বসানো',
      'অতিরিক্ত চামড়া অপসারণ',
      '3য় দিনে Device খোলা',
    ],
  },
  {
    slug: 'zsr',
    name: 'ZSR Stapler Method',
    tagline: 'Modern. Bloodless. Quick.',
    short: 'বিশেষ Stapler Device এক ধাপেই কাটে ও Seal করে। রক্তপাতহীন, সেলাই নেই, দাগ থাকে না বললেই চলে।',
    image: 'boy-portrait',
    time: 'মাত্র 5–10 মিনিট',
    recovery: '1–2 দিনে স্বাভাবিক চলাফেরা',
    bestFor: 'বড় শিশু ও কিশোর',
    points: [
      'Bloodless Procedure',
      'সেলাইয়ের প্রয়োজন নেই',
      'দাগ প্রায় থাকে না',
    ],
    body: [
      'ZSR একটি আধুনিক Stapler Device, যা একই সাথে চামড়া কাটে এবং Seal করে দেয়। তাই আলাদা করে সেলাই করতে হয় না এবং রক্তপাত হয় না বললেই চলে।',
      'পুরো Procedure মাত্র 5–10 মিনিটে শেষ হয়। বেশিরভাগ শিশু 1–2 দিনের মধ্যেই স্বাভাবিক চলাফেরায় ফিরে যায়।',
    ],
    steps: [
      'Local Anaesthesia',
      'Stapler Device স্থাপন',
      'এক ধাপে কাটা ও Seal',
      'Follow-up ও Aftercare Guidance',
    ],
  },
  {
    slug: 'stapler',
    name: 'Anastomat Stapler Method',
    tagline: 'Precise. Comfortable. For Adults.',
    short: 'বিশেষ করে বড়দের জন্য উপযোগী। রক্তপাতহীন এবং প্রচলিত পদ্ধতির চেয়ে দ্রুত সেরে ওঠে।',
    image: 'boy-teen',
    time: '15–20 মিনিট',
    recovery: 'প্রচলিত পদ্ধতির চেয়ে দ্রুত',
    bestFor: 'কিশোর ও প্রাপ্তবয়স্ক',
    points: [
      'প্রাপ্তবয়স্কদের জন্য উপযোগী',
      'Bloodless Procedure',
      'দ্রুত আরোগ্য',
    ],
    body: [
      'Anastomat Stapler Method বিশেষভাবে বড়দের জন্য তৈরি। এতে 15–20 মিনিট সময় লাগে এবং Procedure-টি রক্তপাতহীন।',
      'প্রচলিত Surgical পদ্ধতির তুলনায় ক্ষত দ্রুত শুকায়, তাই কর্মজীবী ও শিক্ষার্থীরা কম সময়ে স্বাভাবিক জীবনে ফিরতে পারেন।',
    ],
    steps: [
      'Consultation ও Health Check',
      'Local Anaesthesia',
      'Anastomat Stapling',
      'Follow-up',
    ],
  },
]

export const ageGuide = [
  { age: '7 দিন', title: 'Islamic Sunnah', text: 'হাদিস অনুযায়ী জন্মের সপ্তম দিনে খৎনা করা সুন্নাহ।', image: 'newborn' },
  { age: '1–3 মাস', title: 'Medically Ideal', text: 'এই বয়সে ব্যথা কম হয় এবং ক্ষত দ্রুত শুকায়।', image: 'mother-baby-smile', position: 'center 22%' },
  { age: '5–7 বছর', title: 'বাংলাদেশে প্রচলিত', text: 'অনেক পরিবার স্কুল শুরুর আগে এই বয়সে খৎনা করান।', image: 'boy-bike' },
  { age: 'বালেগের আগে', title: 'Islamic Condition', text: 'বালেগ হওয়ার আগেই খৎনা সম্পন্ন করা জরুরি।', image: 'boy-portrait' },
]

// Post-procedure follow-up schedule, from the requirements (follow-up tasks on day 3, 7 and 10).
export const journey = [
  { when: 'আজ', title: 'Call বা Appointment', text: 'Free Consultation-এ বাবুর বয়স ও ওজন জেনে আমরা সঠিক Method ও শাখা ঠিক করে দিই।' },
  { when: 'খৎনার দিন', title: '15 মিনিটের Procedure', text: 'Local Anaesthesia, Child-Friendly পরিবেশ, আর মা-বাবা পাশেই থাকেন।' },
  { when: 'Day 3', title: 'Device খোলা', text: 'মাত্র 10 সেকেন্ডে Device খোলা হয়। সাথে প্রথম Follow-up।' },
  { when: 'Day 7', title: 'Follow-up Call', text: 'আমাদের টিম ফোন করে ক্ষত শুকানোর খোঁজ নেয় ও Aftercare Guidance দেয়।' },
  { when: 'Day 10', title: 'Final Check-in', text: 'সম্পূর্ণ সুস্থতা নিশ্চিত হলে সাহসী বাবুর হাতে উপহার।' },
]

export const reasons = [
  { icon: 'shield', title: 'Circumcision Only', text: 'বাংলাদেশে আমরাই প্রথম প্রতিষ্ঠান যারা শুধুমাত্র খৎনা সেবা দেয়। 6 বছরে 7,000-এর বেশি সফল খৎনা।' },
  { icon: 'drop', title: 'Bloodless & Stitch-Free', text: 'আধুনিক Device-Based Method, তাই সেলাই বা ব্যান্ডেজের কোনো ঝামেলা নেই।' },
  { icon: 'heart', title: 'Child-Friendly Environment', text: 'খেলনা, গল্প আর হাসিমুখে স্বাগতম। শিশুর ভয় কমাতে প্রতিটি ধাপ সাজানো।' },
  { icon: 'stethoscope', title: 'MBBS Doctors', text: 'প্রশিক্ষিত MBBS ডাক্তার ও খৎনা Expert-দের হাতে প্রতিটি Procedure।' },
  { icon: 'phone', title: 'Follow-up on Day 3, 7 & 10', text: 'খৎনার পরও আমরা ফোন করে খোঁজ নিই, যতদিন না বাবু পুরোপুরি সুস্থ।' },
  { icon: 'moon', title: 'Islamic Values', text: 'সুন্নাহ মেনে, পর্দা ও শালীনতা বজায় রেখে প্রতিটি সেবা।' },
]

export const gifts = [
  { icon: 'book', title: 'Study Scholarship', text: 'পড়াশোনায় উৎসাহ দিতে শিক্ষাবৃত্তি।' },
  { icon: 'bike', title: 'Bicycle Gift', text: 'খেলাধুলা ও শারীরিক সক্রিয়তার জন্য।' },
  { icon: 'plane', title: 'Family Tour', text: 'পুরো পরিবারের জন্য বেড়ানোর প্যাকেজ।' },
]

export const branches = [
  {
    slug: 'mirpur',
    name: 'Mirpur Branch',
    // Current website. The business card says: Road 03, House 59/60, Block A, near Mirpur-10 metro, Mirpur-6. CONFIRM.
    address: 'বাড়ি 334/335, রোড 1, সেকশন 7, চলন্তিকা মোড় (মটো জিপি বিল্ডিং), মিরপুর, ঢাকা 1216',
    map: 'Cholontika Mor, Mirpur 7, Dhaka',
    image: 'parents-newborn',
    position: '35% center',
  },
  {
    slug: 'shonir-akhra',
    name: 'Shonir Akhra Branch',
    address: 'নয়াপাড়া এইড ফার্মা, শনির আখড়ার বাম পাশে, দনিয়া রোড, যাত্রাবাড়ী, ঢাকা 1236',
    map: 'Shonir Akhra, Donia Road, Jatrabari, Dhaka',
    image: 'father-baby-glasses',
  },
  {
    slug: 'banasree',
    name: 'Banasree Branch',
    address: 'বাড়ি 5, রোড 3, ব্লক এফ, বনশ্রী, ঢাকা 1219',
    map: 'Block F, Road 3, Banasree, Dhaka',
    image: 'eid-kids',
    isNew: true,
  },
]

export const doctors = [
  {
    slug: 'dr-md-mamunur-rashid',
    name: 'ডা. মো. মামুনুর রশীদ',
    role: 'MBBS, Circumcision Specialist', // CONFIRM degrees and title
    image: 'dr1',
    branches: ['mirpur', 'shonir-akhra', 'banasree'], // CONFIRM
    bio: 'ডা. মামুনুর রশীদ সাকিনা হেলথ সেন্টারের MBBS চিকিৎসক। শিশুদের Modern Device Circumcision-এ তিনি বিশেষভাবে প্রশিক্ষিত এবং প্রতিটি শিশুকে ধৈর্য ও আন্তরিকতা দিয়ে সামলান।',
  },
  {
    slug: 'md-siam-uddin-sirajee',
    name: 'মো. সিয়াম উদ্দিন সিরাজী',
    role: 'Circumcision Expert', // CONFIRM
    image: 'dr2',
    branches: ['mirpur', 'shonir-akhra', 'banasree'], // CONFIRM
    bio: 'মো. সিয়াম উদ্দিন সিরাজী সাকিনার Circumcision Expert টিমের সদস্য। শিশু ও অভিভাবকদের ভয় দূর করে পুরো Procedure সহজ করে তোলাই তাঁর কাজের মূল লক্ষ্য।',
  },
]

// Real reels from the clinic's Facebook page and YouTube channel. Titles read from the thumbnails.
export const reels = [
  { image: 'reel1', url: 'https://www.facebook.com/share/r/1Fg4d69P4C/', title: '5 মাস বয়সে খৎনা' },
  { image: 'reel2', url: 'https://www.facebook.com/share/r/184SCt1mb2/', title: '45 বছর ধরে খৎনা করান' },
  { image: 'reel3', url: 'https://www.facebook.com/share/r/19Lnkg1rdY/', title: 'খৎনা হোক ভয়মুক্ত!' },
  { image: 'reel4', url: 'https://www.facebook.com/share/r/1JbAdbYktc/', title: 'প্রস্রাব করায় কষ্ট হয়?' },
  { image: 'reel5', url: 'https://youtube.com/shorts/mIUnnIPSDCs', title: 'আব্বার খুব সাহসী ছেলে!' },
  { image: 'reel6', url: 'https://www.facebook.com/share/r/1BhVRguRW5/', title: 'নতুন মা হতে যাচ্ছেন?' },
]

// SAMPLE reviews for the design only. Replace with real Google / Facebook reviews before launch.
export const reviews = [
  { name: 'ফারহানা আক্তার', place: 'মিরপুর', child: '4 মাসের বাবু', text: 'খুব ভয় পাচ্ছিলাম, কিন্তু 15 মিনিটেই সব শেষ। বাসায় এসে বাবু স্বাভাবিকভাবে দুধ খেয়েছে, ঘুমিয়েছে। 3 দিন পর Device খোলার সময় টেরই পায়নি।' },
  { name: 'আব্দুল্লাহ আল মামুন', place: 'যাত্রাবাড়ী', child: '6 বছরের ছেলে', text: 'ছেলে খুব চঞ্চল, অন্য জায়গায় সামলাতে পারেনি। এখানে ডাক্তার গল্প করতে করতে কাজ শেষ করেছেন। পরের দিনই স্কুলের গল্প করছিল।' },
  { name: 'সুমাইয়া ইসলাম', place: 'বনশ্রী', child: '2 বছরের বাবু', text: '3, 7 আর 10 দিনে নিজে থেকে ফোন করে খোঁজ নিয়েছে। এই Follow-up-টাই সবচেয়ে ভালো লেগেছে।' },
  { name: 'রাশেদুল করিম', place: 'শনির আখড়া', child: '8 বছরের ছেলে', text: 'পরিবেশ পরিষ্কার, স্টাফরা আন্তরিক। ছেলে উপহার পেয়ে এত খুশি যে ভয়ের কথা ভুলেই গেছে।' },
]

export const faqs = [
  { q: 'খৎনার সময় বাবু কি ব্যথা পাবে?', a: 'Spray ও Local Anaesthesia দিয়ে জায়গাটি অবশ করা হয়, তাই Procedure-এর সময় ব্যথা প্রায় থাকে না। Injection-এর সময় সামান্য অস্বস্তি হতে পারে।' },
  { q: 'খৎনার সময় বাবুকে কি সম্পূর্ণ অজ্ঞান করা হয়?', a: 'না। শুধু নির্দিষ্ট জায়গাটি অবশ করা হয়। বাবু জেগে থাকে এবং মা-বাবা পাশে থাকতে পারেন।' },
  { q: 'আমার বাবুর জন্য কোন Method ভালো?', a: 'বয়স, ওজন ও শারীরিক অবস্থা দেখে ডাক্তার Method ঠিক করেন। শিশুদের জন্য AlisKlamp সবচেয়ে বেশি ব্যবহৃত, বড়দের জন্য Stapler Method। Free Consultation-এ কল করে জেনে নিন।' },
  { q: 'খৎনার পর সুস্থ হতে কতদিন লাগে?', a: 'AlisKlamp-এ 3 দিনে Device খোলা হয়, ZSR Method-এ 1–2 দিনে স্বাভাবিক চলাফেরা করা যায়। পুরোপুরি শুকাতে সাধারণত 7–10 দিন লাগে।' },
  { q: 'খৎনার আগে কী প্রস্তুতি নিতে হবে?', a: 'বাবুকে গোসল করিয়ে ঢিলেঢালা জামা পরিয়ে আনুন, হালকা খাবার খাইয়ে আনুন। কোনো অসুখ বা ওষুধ চললে আগেই জানান।' },
  { q: 'খরচ কত?', a: 'খরচ Method ও বয়সের উপর নির্ভর করে। বিস্তারিত জানতে 01973-932390 নম্বরে কল করুন বা WhatsApp-এ মেসেজ দিন।' }, // CONFIRM: publish prices?
]

export type Post = { slug: string; image: string; date: string; title: string; excerpt: string; body: string[]; minutes: number }

export const posts: Post[] = [
  {
    slug: 'first-circumcision-ibrahim',
    image: 'blog1',
    date: '2026-09-14',
    minutes: 4,
    title: 'পৃথিবীর প্রথম খৎনা: হযরত ইব্রাহিম (আ.)',
    excerpt: 'খৎনার ইতিহাস শুরু হয়েছিল হযরত ইব্রাহিম (আ.)-এর মাধ্যমে, 80 বছর বয়সে। জানুন সুন্নাতে খৎনার শিকড়।',
    body: [
      'হাদিসে বর্ণিত আছে, হযরত ইব্রাহিম (আ.) 80 বছর বয়সে খৎনা করেছিলেন। সেই থেকে খৎনা ফিতরাত বা স্বভাবজাত সুন্নাতের অংশ।',
      'রাসূলুল্লাহ (সা.) খৎনাকে পাঁচটি ফিতরাতের একটি বলে উল্লেখ করেছেন। তাই মুসলিম পরিবারে এটি শুধু চিকিৎসা নয়, একটি ইবাদতও।',
    ],
  },
  {
    slug: 'right-age-for-khatna',
    image: 'bd-mother-sari',
    date: '2026-10-02',
    minutes: 5,
    title: 'খৎনার সঠিক বয়স কোনটি?',
    excerpt: '7 দিন, 1–3 মাস নাকি 5–7 বছর? সুন্নাহ ও Medical Science কী বলে, সহজ ভাষায়।',
    body: [
      'সুন্নাহ অনুযায়ী সপ্তম দিনে খৎনা করা উত্তম। চিকিৎসকদের মতে 1–3 মাস বয়সে ব্যথা কম হয় এবং ক্ষত দ্রুত শুকায়।',
      'বাংলাদেশে অনেকেই 5–7 বছর বয়সে খৎনা করান। যেকোনো বয়সেই Modern Device Method-এ নিরাপদে খৎনা সম্ভব, শুধু বালেগ হওয়ার আগে শেষ করা জরুরি।',
    ],
  },
  {
    slug: 'aftercare-first-week',
    image: 'toddler-crawl',
    date: '2026-10-20',
    minutes: 6,
    title: 'খৎনার পর প্রথম 7 দিনের Aftercare',
    excerpt: 'গোসল, পোশাক, খাবার আর কখন ডাক্তারকে ফোন করবেন। প্রতিটি দিনের সহজ Checklist।',
    body: [
      'প্রথম দিন বাবুকে ঢিলেঢালা প্যান্ট পরান এবং ডাক্তারের দেওয়া ওষুধ সময়মতো খাওয়ান। Device Method-এ গোসল করানো যায়।',
      'লালচে ভাব, অতিরিক্ত ফোলা বা জ্বর দেখলে সাথে সাথে আমাদের Hotline-এ কল করুন।',
    ],
  },
  {
    slug: 'preparing-your-child',
    image: 'bd-kids',
    date: '2026-11-04',
    minutes: 4,
    title: 'বাচ্চাকে খৎনার জন্য মানসিকভাবে প্রস্তুত করবেন যেভাবে',
    excerpt: 'ভয় নয়, গর্ব। গল্প, উপহার আর সত্যি কথা দিয়ে বাচ্চার মন প্রস্তুত করার কয়েকটি উপায়।',
    body: [
      'বাচ্চাকে মিথ্যা বলবেন না। সহজ ভাষায় বলুন যে এটি একটি সুন্নাত এবং বড় হওয়ার একটি ধাপ।',
      'প্রিয় খেলনা বা বই সাথে আনুন। সাকিনায় আমাদের টিম গল্প আর খেলার মাধ্যমে বাচ্চাকে ব্যস্ত রাখে।',
    ],
  },
  {
    slug: 'device-vs-conventional',
    image: 'doctor',
    date: '2026-11-22',
    minutes: 5,
    title: 'Device Method বনাম প্রচলিত খৎনা',
    excerpt: 'সেলাই, রক্তপাত আর সেরে ওঠার সময়ে পার্থক্য কোথায়? তুলনা করে দেখুন।',
    body: [
      'প্রচলিত পদ্ধতিতে সেলাই ও ব্যান্ডেজ লাগে এবং কয়েকদিন বিশ্রাম নিতে হয়। Device Method-এ সেলাই লাগে না এবং বাবু সাথে সাথেই হাঁটতে পারে।',
    ],
  },
  {
    slug: 'newborn-khatna-myths',
    image: 'newborn',
    date: '2026-12-05',
    minutes: 3,
    title: 'নবজাতকের খৎনা নিয়ে 5টি ভুল ধারণা',
    excerpt: '"এত ছোট বাচ্চার খৎনা ঝুঁকিপূর্ণ" — সত্যিই কি তাই? প্রচলিত ভুল ধারণাগুলো ভেঙে দিই।',
    body: [
      'নবজাতকের খৎনা সঠিক হাতে ও Modern Method-এ করা হলে নিরাপদ, এবং এই বয়সেই ক্ষত সবচেয়ে দ্রুত শুকায়।',
    ],
  },
]
