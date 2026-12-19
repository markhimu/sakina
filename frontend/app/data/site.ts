// Core site content in Bangla (bn) and English (en).
// Sources: client revision brief (revision/readme.txt, Dec 2026), call-centre FAQ deck (revision/Ekhan theke FAQ niben only.pdf),
// brand guideline, requirements PDF. Lines marked CONFIRM are open questions for the client (see README.md).
import type { L } from '~/composables/useLang'

export const site = {
  name: { bn: 'সাকিনা হেলথ সেন্টার', en: 'Sakina Health Center' } as L,
  tagline: { bn: 'বাংলাদেশের প্রথম শুধুমাত্র খৎনা নিয়ে কাজ করা বিশেষায়িত প্রতিষ্ঠান', en: 'Bangladesh’s first clinic dedicated only to circumcision' } as L,
  slogan: { bn: 'খৎনা মানেই সাকিনা।', en: 'Circumcision means Sakina.' } as L,
  // IP hotline: the client asked for it to be visible in key places.
  hotline: '09639939390',
  hotlineDisplay: '09639-939390',
  hotlineHref: 'tel:+8809639939390',
  mobile: '01973932393',
  mobileDisplay: '01973-932393',
  mobileHref: 'tel:+8801973932393',
  whatsappNumber: '8801973932390',
  whatsappDisplay: '01973-932390',
  whatsapp: 'https://wa.me/8801973932390',
  email: 'info@sakinahealthcenter.com', // CONFIRM: business card; old site showed sakinahealthcenter@gmail.com
  founded: 2020,
  hours: { bn: 'প্রতিদিন সকাল ১১টা – সন্ধ্যা ৭টা', en: 'Daily, 11 am – 7 pm' } as L,
  hoursNote: { bn: 'জানুয়ারি পর্যন্ত কোনো সাপ্তাহিক বন্ধ নেই', en: 'No weekly holiday until January' } as L,
  social: {
    facebook: 'https://www.facebook.com/sakinahealthcenter/',
    instagram: 'https://www.instagram.com/sakinahealthcenter/',
    youtube: 'https://www.youtube.com/@sakinahealthcenter',
    tiktok: 'https://www.tiktok.com/@sakina_health_center',
  },
}

// Menu as listed by the client: Home, About Us, Our Services, Why Choose Sakina, Doctors & Experts, Our Branches,
// Patient Reviews, Gallery, Blog & Child Care Tips, Contact Us, Free Consultation, Book Appointment, বাংলা | English.
export type NavItem = { to: string; label: L; children?: { to: string; label: L; note?: L }[] }
export const nav: NavItem[] = [
  { to: '/', label: { bn: 'হোম', en: 'Home' } },
  {
    to: '/about', label: { bn: 'আমাদের সম্পর্কে', en: 'About Us' },
    children: [
      { to: '/about', label: { bn: 'আমাদের সম্পর্কে', en: 'About Us' }, note: { bn: 'আমাদের পথচলা ও দর্শন', en: 'Our journey and philosophy' } },
      { to: '/why-sakina', label: { bn: 'কেন সাকিনা', en: 'Why Choose Sakina' }, note: { bn: 'আমাদের পাঁচটি ভিত্তি', en: 'Our five foundations' } },
    ],
  },
  { to: '/services', label: { bn: 'আমাদের সেবা', en: 'Our Services' } },
  { to: '/doctors', label: { bn: 'ডাক্তার ও বিশেষজ্ঞ', en: 'Doctors & Experts' } },
  { to: '/branches', label: { bn: 'আমাদের শাখা', en: 'Our Branches' } },
  {
    to: '/reviews', label: { bn: 'অভিভাবকদের মতামত', en: 'Patient Reviews' },
    children: [
      { to: '/reviews', label: { bn: 'অভিভাবকদের মতামত', en: 'Patient Reviews' }, note: { bn: 'ভিডিও ও রিভিউ', en: 'Videos and reviews' } },
      { to: '/gallery', label: { bn: 'গ্যালারি', en: 'Gallery' }, note: { bn: 'ভিডিও ও শাখার ছবি', en: 'Videos and branch photos' } },
    ],
  },
  { to: '/blog', label: { bn: 'ব্লগ ও শিশু যত্ন', en: 'Blog & Child Care' } },
  { to: '/contact', label: { bn: 'যোগাযোগ', en: 'Contact Us' } },
]

export const stats = {
  circumcisions: 10000, // client correction: 10,000+ (not 7,000+)
  since: 2020,
  branches: 3,
  videos: 1000, // FAQ deck: 1000+ real parents' own videos
}

export type Branch = {
  slug: string
  name: L
  short: L
  address: L
  landmarks: L[]
  floor?: L
  mapUrl: string
  mapQuery: string
  photos: string[]
  cover: string
  isNew?: boolean
}

export const branches: Branch[] = [
  {
    slug: 'mirpur',
    name: { bn: 'মিরপুর শাখা', en: 'Mirpur Branch' },
    short: { bn: 'মিরপুর-৭, চলন্তিকা মোড়', en: 'Mirpur-7, Cholontika Mor' },
    address: { bn: '৪৩৪/৪৩৫, মটো জিপি বিল্ডিং, রোড-১, চলন্তিকা মোড় বাস স্ট্যান্ড, মিরপুর-৭, ঢাকা ১২১৬', en: '434/435 Moto GP Building, Road 1, Cholontika Mor Bus Stand, Mirpur-7, Dhaka 1216' },
    landmarks: [
      { bn: 'মটো জিপি বাইকের দোকানের বিল্ডিংয়ে', en: 'In the Moto GP motorbike shop building' },
      { bn: 'চলন্তিকা মোড়ে নেমে যেকোনো বাইকের দোকানে মটো জিপির নাম বললেই দেখিয়ে দেবে', en: 'Get off at Cholontika Mor; any bike shop can point you to Moto GP' },
      { bn: 'চালতা গাছের আড়ালে আমাদের সাইনবোর্ড ঢাকা পড়ে আছে', en: 'Our signboard is partly hidden behind an elephant-apple (chalta) tree' },
    ],
    mapUrl: 'https://maps.app.goo.gl/bVxc7fV7DcsGivUu5',
    mapQuery: 'Cholontika Mor, Mirpur 7, Dhaka 1216',
    photos: ['mirpur-03', 'mirpur-04', 'mirpur-07', 'mirpur-01', 'mirpur-05', 'mirpur-08', 'mirpur-02', 'mirpur-06'],
    cover: 'mirpur-04',
  },
  {
    slug: 'shonir-akhra',
    name: { bn: 'শনির আখড়া শাখা', en: 'Shonir Akhra Branch' },
    short: { bn: 'শনির আখড়া, যাত্রাবাড়ী', en: 'Shonir Akhra, Jatrabari' },
    address: { bn: 'শনির আখড়া, যাত্রাবাড়ী, ঢাকা-১২৩৬। আর এস টাওয়ারের পশ্চিম পাশে, স্বপ্ন ও এইড ফার্মার মাঝের বিল্ডিং (২য় তলা)', en: 'Shonir Akhra, Jatrabari, Dhaka 1236. West of RS Tower, the building between Shwapno and Aid Pharma (2nd floor)' },
    landmarks: [
      { bn: 'আর এস টাওয়ারের পশ্চিম পাশে, স্বপ্ন ও এইড ফার্মার মাঝের বিল্ডিং', en: 'West of RS Tower, between Shwapno and Aid Pharma' },
      { bn: 'অথবা মেইন রোডের ব্যাংক এশিয়ার নিচ থেকে দক্ষিণা কিচেনের বাম পাশের গলি দিয়ে ঢুকুন', en: 'Or from the main road: take the lane left of Dakshina Kitchen, below Bank Asia' },
      { bn: 'গলি থেকে রাস্তা বের হওয়ার আগে ডান পাশের বিল্ডিংয়ের ২য় তলায়', en: 'Second floor of the building on the right, before the lane meets the road' },
    ],
    floor: { bn: '২য় তলা', en: '2nd floor' },
    mapUrl: 'https://maps.app.goo.gl/xuJNwgQZojFdU1xs6',
    mapQuery: 'RS Tower, Shonir Akhra, Jatrabari, Dhaka 1236',
    photos: ['shonir-akhra-02', 'shonir-akhra-03', 'shonir-akhra-04', 'shonir-akhra-01', 'shonir-akhra-05', 'shonir-akhra-06', 'shonir-akhra-07'],
    cover: 'shonir-akhra-03',
  },
  {
    slug: 'banasree',
    name: { bn: 'বনশ্রী শাখা', en: 'Banasree Branch' },
    short: { bn: 'রামপুরা বনশ্রী, ব্লক এফ', en: 'Rampura Banasree, Block F' },
    address: { bn: 'বাড়ি ০৫, রোড ০৩, ব্লক এফ, রামপুরা বনশ্রী, ঢাকা', en: 'House 05, Road 03, Block F, Rampura Banasree, Dhaka' },
    landmarks: [
      { bn: 'ফরাজী হসপিটালের বাম পাশের রাস্তায়', en: 'On the road to the left of Farazi Hospital' },
      { bn: 'গোল্ডেন স্টার হোটেল ও মামনি বিউটি শপের মাঝের গলি', en: 'The lane between Golden Star Hotel and Mamoni Beauty Shop' },
      { bn: 'বায়তুল কুদ্দুস জামে মসজিদের উল্টো দিকের বিল্ডিং', en: 'The building opposite Baitul Quddus Jame Masjid' },
    ],
    mapUrl: 'https://maps.app.goo.gl/UpEhhKNLKU6HQv6W8',
    mapQuery: 'Block F, Road 3, Banasree, Dhaka',
    photos: ['banasree-03', 'banasree-01', 'banasree-04', 'banasree-02', 'banasree-08', 'banasree-06', 'banasree-11', 'banasree-07', 'banasree-10', 'banasree-05', 'banasree-09'],
    cover: 'banasree-03',
    isNew: true,
  },
]
// CONFIRM: the brief asks to include active branches outside Dhaka; none were listed, so only these three are shown.

export type Doctor = {
  slug: string
  name: L
  role: L
  image?: string
  performs: boolean
  education?: L
  workplace?: L
  experience?: L
  skills: L[]
  bio: L
  branches: string[]
}

export const doctors: Doctor[] = [
  {
    slug: 'dr-md-mamunur-rashid',
    name: { bn: 'ডা. মো. মামুনুর রশীদ', en: 'Dr. Md. Mamunur Rashid' },
    role: { bn: 'এমবিবিএস, সার্কামসিশন স্পেশালিস্ট', en: 'MBBS, Circumcision Specialist' },
    image: 'dr1',
    performs: true,
    education: { bn: 'এমবিবিএস', en: 'MBBS' }, // CONFIRM: institution and year
    workplace: { bn: 'সাকিনা হেলথ সেন্টার', en: 'Sakina Health Center' }, // CONFIRM: other current posts
    skills: [
      { bn: 'অ্যালিসক্ল্যাম্প ডিভাইস খৎনা', en: 'AlisKlamp device circumcision' },
      { bn: 'জেডএসআর ও স্ট্যাপলার খৎনা', en: 'ZSR and stapler circumcision' },
      { bn: 'শিশুদের ব্যথা নিয়ন্ত্রণ ও লোকাল অ্যানেস্থেসিয়া', en: 'Pain control and local anaesthesia for children' },
    ],
    bio: {
      bn: 'ডা. মো. মামুনুর রশীদ সাকিনা হেলথ সেন্টারে সরাসরি খৎনা সম্পন্ন করেন। আধুনিক ডিভাইসনির্ভর খৎনায় তিনি বিশেষভাবে দক্ষ এবং শিশুদের ধৈর্য ও আন্তরিকতার সাথে সামলানোর জন্য অভিভাবকদের কাছে পরিচিত।',
      en: 'Dr. Md. Mamunur Rashid performs circumcisions at Sakina Health Center. He is skilled in modern device-based circumcision and known among parents for his patience with children.',
    },
    branches: ['mirpur', 'shonir-akhra', 'banasree'], // CONFIRM: branch-wise schedule
  },
  {
    slug: 'md-siam-uddin-sirajee',
    name: { bn: 'মো. সিয়াম উদ্দিন সিরাজী', en: 'Md. Siam Uddin Sirajee' },
    role: { bn: 'সার্কামসিশন এক্সপার্ট', en: 'Circumcision Expert' },
    image: 'dr2',
    performs: true,
    skills: [
      { bn: 'অ্যালিসক্ল্যাম্প ডিভাইস খৎনা', en: 'AlisKlamp device circumcision' },
      { bn: 'শিশুবান্ধব ওটি পরিচালনা', en: 'Child-friendly theatre care' },
      { bn: 'খৎনা-পরবর্তী পরিচর্যা ও ফলোআপ', en: 'Aftercare and follow-up' },
    ],
    bio: {
      bn: 'মো. সিয়াম উদ্দিন সিরাজী সাকিনা হেলথ সেন্টারে সরাসরি খৎনা সম্পন্ন করেন। শিশু ও অভিভাবকের ভয় দূর করে পুরো প্রক্রিয়াটি সহজ ও স্বস্তিদায়ক করাই তাঁর কাজের মূল লক্ষ্য।',
      en: 'Md. Siam Uddin Sirajee performs circumcisions at Sakina Health Center. His focus is taking the fear out of the day for both the child and the parents.',
    },
    branches: ['mirpur', 'shonir-akhra', 'banasree'], // CONFIRM
  },
  {
    slug: 'arafat',
    name: { bn: 'আরাফাত', en: 'Arafat' }, // CONFIRM: full name and photo
    role: { bn: 'অ্যাডভাইজর ও কো-অর্ডিনেটর', en: 'Advisor & Coordinator' },
    performs: false,
    skills: [
      { bn: 'চিকিৎসা সেবার সমন্বয়', en: 'Care coordination' },
      { bn: 'অভিভাবক পরামর্শ', en: 'Guidance for parents' },
    ],
    bio: {
      bn: 'আরাফাত সাকিনা হেলথ সেন্টারের অ্যাডভাইজর ও কো-অর্ডিনেটর। শাখাগুলোর সেবা ও চিকিৎসকদের সময়সূচির সমন্বয় তাঁর দায়িত্ব।',
      en: 'Arafat is Sakina Health Center’s advisor and coordinator, looking after how care and doctors’ schedules run across the branches.',
    },
    branches: ['mirpur', 'shonir-akhra', 'banasree'],
  },
]

// Real reels from the clinic's Facebook page and YouTube channel, sorted into the categories the client asked for.
export const videoCategories = [
  { key: 'doctor', label: { bn: 'ডাক্তারের কথা', en: 'Doctor Talks' } },
  { key: 'parents', label: { bn: 'অভিভাবকের অভিজ্ঞতা', en: 'Parent Testimonials' } },
  { key: 'child', label: { bn: 'শিশুর অভিজ্ঞতা', en: 'Child Experience' } },
  { key: 'awareness', label: { bn: 'খৎনা সচেতনতা', en: 'Circumcision Awareness' } },
  { key: 'aftercare', label: { bn: 'পরিচর্যা ও নির্দেশনা', en: 'Aftercare & Guidelines' } },
] as const
export type VideoCat = (typeof videoCategories)[number]['key']

export const reels: { image: string; url: string; title: L; cat: VideoCat }[] = [
  { image: 'reel1', url: 'https://www.facebook.com/share/r/1Fg4d69P4C/', title: { bn: '৫ মাস বয়সে খৎনা', en: 'Circumcision at five months' }, cat: 'parents' },
  { image: 'reel2', url: 'https://www.facebook.com/share/r/184SCt1mb2/', title: { bn: '৪৫ বছর ধরে খৎনা করান', en: '45 years of performing circumcision' }, cat: 'doctor' },
  { image: 'reel3', url: 'https://www.facebook.com/share/r/19Lnkg1rdY/', title: { bn: 'খৎনা হোক ভয়মুক্ত!', en: 'Circumcision without fear' }, cat: 'child' },
  { image: 'reel4', url: 'https://www.facebook.com/share/r/1JbAdbYktc/', title: { bn: 'প্রস্রাব করায় কষ্ট হয়?', en: 'Trouble passing urine?' }, cat: 'awareness' },
  { image: 'reel5', url: 'https://youtube.com/shorts/mIUnnIPSDCs', title: { bn: 'আব্বার খুব সাহসী ছেলে!', en: 'Daddy’s brave boy' }, cat: 'child' },
  { image: 'reel6', url: 'https://www.facebook.com/share/r/1BhVRguRW5/', title: { bn: 'নতুন মা হতে যাচ্ছেন?', en: 'Becoming a new mother?' }, cat: 'awareness' },
]
// CONFIRM: no Doctor Talk / Aftercare reels supplied yet beyond these; the categories are ready for more.

// FAQ: from the client's call-centre deck (16 questions + quick-response sheet). Sales-only answers
// (e.g. a home visit for a quoted price, referrals elsewhere, training requests) are left out of the public site.
export type Faq = { q: L; a: L; tags: string[] }
export const faqs: Faq[] = [
  { tags: ['home', 'age'], q: { bn: 'খৎনার সঠিক সময় ও বয়স কোনটি?', en: 'What is the best age for circumcision?' }, a: { bn: 'নবজাতক থেকে ৩ বছর বয়স খৎনার জন্য সবচেয়ে উপযুক্ত সময়। এই বয়সে ক্ষত দ্রুত সেরে ওঠে। তবে শিশুর শারীরিক অবস্থা ও চিকিৎসকের মূল্যায়নের ভিত্তিতে যেকোনো বয়সেই নিরাপদে খৎনা সম্ভব।', en: 'From newborn to three years is the ideal time, as the skin heals fastest at this age. With a doctor’s assessment, circumcision can be done safely at any age.' } },
  { tags: ['home', 'pain'], q: { bn: 'খৎনার সময় বাবু কি ব্যথা পাবে?', en: 'Will my child feel pain?' }, a: { bn: 'প্রথমে অ্যানেস্থেটিক স্প্রে, তারপর লোকাল অ্যানেস্থেসিয়া দেওয়া হয়। শুধু ইনজেকশনের সময় হালকা পিঁপড়ার কামড়ের মতো লাগতে পারে; জায়গাটি অবশ হওয়ার পর খৎনার সময় আর ব্যথা থাকে না।', en: 'An anaesthetic spray is used first, then a local anaesthetic. The injection may feel like a light ant bite; once the area is numb, the procedure itself is pain-free.' } },
  { tags: ['home', 'pain'], q: { bn: 'বাবুকে কি সম্পূর্ণ অজ্ঞান করা হয়?', en: 'Is my child put to sleep?' }, a: { bn: 'না। সাধারণত সম্পূর্ণ অজ্ঞান করার প্রয়োজন হয় না। শুধু নির্দিষ্ট স্থানটি অবশ করা হয়; বাবুর পুরো শরীর স্বাভাবিক থাকে।', en: 'No. Full anaesthesia is usually not needed. Only the specific area is numbed and the rest of the body stays normal.' } },
  { tags: ['home', 'ot'], q: { bn: 'ওটিতে কি বাবা-মা পাশে থাকতে পারবেন?', en: 'Can parents stay in the theatre?' }, a: { bn: 'হ্যাঁ। চিকিৎসাগত পরিস্থিতি অনুকূল থাকলে বাবা-মা ওটিতে সন্তানের পাশে থাকতে পারেন। পরিচিত মানুষের উপস্থিতি শিশুকে সাহস জোগায়; অনেক শিশু মোবাইলে কার্টুন দেখতে দেখতেই খৎনা শেষ করে ফেলে।', en: 'Yes. When it is medically suitable, parents can stay beside their child in the theatre. Many children watch cartoons on a phone while it happens.' } },
  { tags: ['home', 'care'], q: { bn: 'খৎনার পর গোসল করানো যাবে কি?', en: 'Can my child bathe afterwards?' }, a: { bn: 'হ্যাঁ। অ্যালিসক্ল্যাম্প ডিভাইস পরা অবস্থাতেই সেলাই-ব্যান্ডেজ ছাড়া প্রতিদিন স্বাভাবিকভাবে গোসল করানো যায়। প্রথম তিন দিন নিয়মিত গোসল ডিভাইস অপসারণের সময় অস্বস্তিও কমায়।', en: 'Yes. With the AlisKlamp device on, and no stitches or bandage, your child can bathe normally every day. Regular baths in the first three days also make removing the device easier.' } },
  { tags: ['care'], q: { bn: 'বাবু কি ডায়াপার পরতে পারবে?', en: 'Can my baby wear a diaper?' }, a: { bn: 'হ্যাঁ। অ্যালিসক্ল্যাম্প ডিভাইসের রিং প্রোটেকশনের কারণে খৎনার পর ঢিলেঢালা ডায়াপার পরানো যায়।', en: 'Yes. Thanks to the AlisKlamp ring’s protection, a loose diaper can be worn after the procedure.' } },
  { tags: ['home', 'care'], q: { bn: 'সুস্থ হতে কতদিন লাগে? স্কুলে কবে যেতে পারবে?', en: 'How long does healing take? When can he go back to school?' }, a: { bn: 'অ্যালিসক্ল্যাম্প পদ্ধতিতে সাধারণত ৭–১৫ দিনের মধ্যে ক্ষত অনেকটাই সেরে আসে; কারো ক্ষেত্রে ২১ দিন বা তার বেশি লাগতে পারে। আমাদের অভিজ্ঞতায় অনেক শিশু ৭–৮ দিনের মধ্যেই স্কুলে ফিরে যায়।', en: 'With AlisKlamp the wound is largely healed in 7–15 days, though some children take 21 days or more. In our experience many go back to school within 7–8 days.' } },
  { tags: ['care'], q: { bn: 'বাবু খুব চঞ্চল বা অটিজম থাকলে ডিভাইসে হাত দিলে সমস্যা হবে?', en: 'My child is very active or autistic. Is it a problem if he touches the device?' }, a: { bn: 'ডিভাইসটি লক করা থাকে, তাই সাধারণ টানাটানিতে কিছু হয় না। প্রথম দিন একটু খেয়াল রাখতে হবে, এরপর শিশু নিজেই সাবধানে থাকে।', en: 'The device is locked, so ordinary tugging does no harm. Keep an eye on him the first day; after that children usually take care on their own.' } },
  { tags: ['home', 'trust'], q: { bn: 'সবাই নিজেদের সেরা বলে, কেন সাকিনার ওপর ভরসা করব?', en: 'Everyone says they are the best. Why trust Sakina?' }, a: { bn: 'সাকিনা ২০২০ সাল থেকে শুধুমাত্র খৎনা নিয়েই কাজ করছে এবং ১০,০০০-এরও বেশি সফল খৎনা সম্পন্ন করেছে। আমাদের কাছে হাজারো শিশুর রেকর্ড আছে; আপনি সরাসরি সেন্টারে এসে যাচাই করে দেখতে পারেন।', en: 'Sakina has worked on nothing but circumcision since 2020 and has completed more than 10,000. We keep records of thousands of children, and you are welcome to visit and see for yourself.' } },
  { tags: ['trust'], q: { bn: 'আপনারা কি আসল তুর্কি ডিভাইস ব্যবহার করেন?', en: 'Do you use genuine Turkish devices?' }, a: { bn: 'হ্যাঁ। আমরা অফিসিয়াল ইমপোর্টারের কাছ থেকে ডিভাইস সংগ্রহ করি। আমাদের কেয়ার সার্ভিস খৎনার পর এক মাস পর্যন্ত চলে, তাই শিশুর ক্ষতি হতে পারে এমন নকল জিনিস আমরা ব্যবহার করি না।', en: 'Yes. We source devices from the official importer. Our care service continues for a month after the procedure, so we never use counterfeit products that could harm a child.' } },
  { tags: ['trust'], q: { bn: 'আপনাদের ভিডিওগুলো কি পেইড?', en: 'Are your videos paid promotions?' }, a: { bn: 'একদমই না। আমাদের কাছে ১০০০-এরও বেশি অভিভাবকের নিজস্ব ভিডিও জমা আছে। আপনি যেকোনো শুক্রবার সেন্টারে এসে সরাসরি অভিভাবক ও শিশুদের সন্তুষ্টি দেখে নিশ্চিত হতে পারেন।', en: 'Not at all. We have more than 1,000 videos recorded by parents themselves. Visit on any Friday and meet parents and children in person.' } },
  { tags: ['doctors'], q: { bn: 'খৎনা কারা করেন? পছন্দের ডাক্তার পাওয়া যাবে?', en: 'Who performs the procedure? Can I choose a doctor?' }, a: { bn: 'প্রতিটি শাখায় অভিজ্ঞ এমবিবিএস ডাক্তার ও খৎনা এক্সপার্ট রয়েছেন। ডা. মো. মামুনুর রশীদ ও মো. সিয়াম উদ্দিন সিরাজী সরাসরি খৎনা করেন; আরাফাত আমাদের অ্যাডভাইজর ও কো-অর্ডিনেটর। পছন্দের ডাক্তার ও তারিখ জানালে আমরা সময় কনফার্ম করি।', en: 'Every branch has experienced MBBS doctors and circumcision experts. Dr. Md. Mamunur Rashid and Md. Siam Uddin Sirajee perform procedures; Arafat is our advisor and coordinator. Tell us your preferred doctor and date and we will confirm a time.' } },
  { tags: ['branches'], q: { bn: 'আপনাদের সেন্টার কোথায় কোথায় আছে?', en: 'Where are your centres?' }, a: { bn: 'ঢাকায় আমাদের তিনটি শাখা: মিরপুর-৭, শনির আখড়া ও বনশ্রী। প্রতিটি শাখা প্রতিদিন সকাল ১১টা থেকে সন্ধ্যা ৭টা পর্যন্ত খোলা। আপনার লোকেশন জানালে কাছের শাখার ম্যাপ পাঠিয়ে দিই।', en: 'We have three branches in Dhaka: Mirpur-7, Shonir Akhra and Banasree, each open daily from 11 am to 7 pm. Tell us where you are and we will send you the map to the nearest one.' } },
  { tags: ['branches'], q: { bn: 'খৎনার পর কি লং জার্নি করা যাবে?', en: 'Can we travel a long way after the procedure?' }, a: { bn: 'অতিরিক্ত লং জার্নি এড়ানো ভালো। তবে মুন্সীগঞ্জসহ ঢাকার বাইরের বিভিন্ন জেলা থেকে এসেও অনেকে সফলভাবে খৎনা করিয়ে গেছেন।', en: 'Very long journeys are best avoided, though many families from outside Dhaka, including Munshiganj, have come and gone home without problems.' } },
  { tags: ['price'], q: { bn: 'আপনাদের খরচ অন্য জায়গার চেয়ে বেশি কেন?', en: 'Why do you cost more than other places?' }, a: { bn: 'মান অনুযায়ী খরচ ভিন্ন হয়। সাকিনা ছয় বছরের বেশি সময় ধরে শুধুমাত্র খৎনা নিয়ে কাজ করছে; অভিজ্ঞ ডাক্তার, অরিজিনাল তুর্কি ডিভাইস ও হাইজিনে আমরা কোনো আপস করি না। সন্তানের নিরাপত্তার প্রশ্নে সামান্য সাশ্রয়ের চেয়ে অভিজ্ঞ হাত বেছে নেওয়াই নিরাপদ।', en: 'Price follows quality. For over six years Sakina has done nothing but circumcision, and we never compromise on experienced doctors, original Turkish devices or hygiene. With your child’s safety at stake, experience is worth more than a small saving.' } },
  { tags: ['price'], q: { bn: 'বাসায় এসে খৎনা করানো যাবে?', en: 'Can you come to our home?' }, a: { bn: 'হ্যাঁ, সম্ভব। তবে এক্সপার্ট টিম বাসায় গেলে সেন্টারের বুকিং বন্ধ রাখতে হয় এবং যাতায়াত খরচ থাকে, তাই অতিরিক্ত চার্জ যুক্ত হয়। বিস্তারিত জানতে হটলাইনে কল করুন।', en: 'Yes. A home visit means the team’s centre bookings are paused and there is travel involved, so an extra charge applies. Call the hotline for details.' } },
  { tags: ['price'], q: { bn: 'শিক্ষক, ইমাম বা মেম্বারশিপ কার্ডে কি ছাড় আছে?', en: 'Is there a discount for teachers, imams or members?' }, a: { bn: 'আমরা আলেমদের সম্মান করি; আর্থিক অবস্থা দুর্বল হলে আলোচনা সাপেক্ষে ছাড় সম্ভব। মেম্বারশিপ কার্ডে পলিসি অনুযায়ী সর্বনিম্ন ৫০০ টাকা ছাড় পাবেন।', en: 'We respect our scholars, and a discount is possible on discussion where finances are tight. Membership cardholders get at least Tk 500 off under our policy.' } }, // CONFIRM: discount policy is current
  { tags: ['visit'], q: { bn: 'আগে এসে সেন্টার দেখে যেতে পারব?', en: 'Can we visit the centre before deciding?' }, a: { bn: 'অবশ্যই। দ্বিধায় থাকলে আগে এসে আমাদের সেন্টার ও পরিবেশ দেখে যান; পছন্দ হলে তারপর সিদ্ধান্ত নিন। সেন্টারে রাতে থাকার ব্যবস্থা নেই, প্রতিদিন সন্ধ্যা ৭টায় বন্ধ হয়।', en: 'Of course. Come and see the centre and its environment first, then decide. There is no overnight stay; centres close at 7 pm.' } },
]
