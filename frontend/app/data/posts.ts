// Blog & child-care articles. The "journey" article is the clinic's own (Md. Shuaib Hasan, 10 Oct 2025); the other
// posts are built from the clinic's approved text (revision/readme.txt) so no medical claim goes beyond it.
import type { L } from '~/composables/useLang'

export type Block = { h: L } | { p: L } | { ul: L[] } | { link: { to: string; label: L } }

export const blogCategories = [
  { key: 'story', label: { bn: 'আমাদের গল্প', en: 'Our Story' } },
  { key: 'islamic', label: { bn: 'ইসলামী দৃষ্টিকোণ', en: 'Islamic Guidance' } },
  { key: 'methods', label: { bn: 'খৎনা পদ্ধতি', en: 'Methods' } },
  { key: 'aftercare', label: { bn: 'পরিচর্যা', en: 'Aftercare' } },
  { key: 'child', label: { bn: 'শিশু যত্ন', en: 'Child Care' } },
] as const
export type BlogCat = (typeof blogCategories)[number]['key']

export const authors = {
  shuaib: { name: { bn: 'মো. শোয়াইব হাসান', en: 'Md. Shuaib Hasan' }, role: { bn: 'সেলস টিম লিডার ও ক্রিয়েটিভ হেড, সাকিনা হেলথ সেন্টার', en: 'Sales Team Leader & Creative Head, Sakina Health Center' } },
  editorial: { name: { bn: 'সাকিনা সম্পাদকীয় টিম', en: 'Sakina Editorial Team' }, role: { bn: 'সাকিনা হেলথ সেন্টার', en: 'Sakina Health Center' } },
} satisfies Record<string, { name: L; role: L }>
export type AuthorKey = keyof typeof authors

export type Post = {
  slug: string
  cat: BlogCat
  image: string
  date: string
  minutes: number
  author: AuthorKey
  medicalReview?: L // CONFIRM: name the reviewing doctor once approved
  title: L
  excerpt: L
  body: Block[]
}

const reviewed: L = { bn: 'সাকিনা হেলথ সেন্টারের মেডিকেল টিম', en: 'Sakina Health Center medical team' }

export const posts: Post[] = [
  {
    slug: 'sakina-journey',
    cat: 'story',
    image: 'mirpur-04',
    date: '2025-10-10',
    minutes: 8,
    author: 'shuaib',
    title: { bn: 'সাকিনা হেলথ সেন্টারের পথচলা: একটি সুন্নাহ, হাজারো শিশুর হাসি', en: 'Sakina Health Center’s journey: one sunnah, thousands of smiling children' },
    excerpt: { bn: 'আধুনিক চিকিৎসা, ইসলামী মূল্যবোধ ও মানবিকতার সমন্বয়ে খৎনা সেবার অভিজ্ঞতা বদলে দেওয়ার গল্প।', en: 'How modern medicine, Islamic values and compassion are changing what circumcision feels like.' },
    body: [
      { p: { bn: 'একটি শিশুর জীবনে খৎনা একটি গুরুত্বপূর্ণ অধ্যায়। অথচ আমাদের সমাজে দীর্ঘদিন ধরে এই অধ্যায়টির সঙ্গে জড়িয়ে রয়েছে ভয়, দুশ্চিন্তা এবং নানা নেতিবাচক অভিজ্ঞতা। একটি সুন্দর ইসলামী বিধান পালনের স্মৃতি কেন একটি শিশুর কাছে ভয়ের কারণ হবে? কেন সেটি তার সাহস, আনন্দ ও আত্মবিশ্বাসের গল্প হয়ে উঠবে না?', en: 'Circumcision is an important chapter in a child’s life, yet in our society it has long been tied to fear, worry and bad experiences. Why should the memory of a beautiful Islamic practice frighten a child? Why can it not be a story of courage, joy and confidence?' } },
      { p: { bn: 'এই ভাবনা থেকেই সাকিনা হেলথ সেন্টারের পথচলা। আধুনিক চিকিৎসাবিজ্ঞান, ইসলামী মূল্যবোধ এবং শিশুর প্রতি মানবিক দৃষ্টিভঙ্গির সমন্বয়ে খৎনা সেবার একটি নতুন সংস্কৃতি গড়ে তোলাই প্রতিষ্ঠানটির মূল উদ্দেশ্য।', en: 'That thought is where Sakina began. Its purpose is to build a new culture of circumcision care, joining modern medicine, Islamic values and a humane view of the child.' } },
      { h: { bn: 'একটি প্রশ্ন থেকে শুরু, একটি পরিবর্তনের স্বপ্ন', en: 'A question, and a dream of change' } },
      { p: { bn: '২০২০ সালে ঢাকার লালবাগে ছোট পরিসরে যাত্রা শুরু করে সাকিনা হেলথ সেন্টার। সাকিনার প্রতিষ্ঠা কোনো সাধারণ ব্যবসায়িক উদ্যোগ হিসেবে নয়, বরং একটি সামাজিক ও চিকিৎসাগত সংকটের সমাধান খোঁজার প্রচেষ্টা হিসেবে। খৎনার সময় শিশুদের অনাকাঙ্ক্ষিত মৃত্যু, অস্ত্রোপচার-পরবর্তী জটিলতা এবং বিভিন্ন নেতিবাচক অভিজ্ঞতার খবর অভিভাবকদের মধ্যে গভীর উদ্বেগ তৈরি করেছিল।', en: 'Sakina Health Center started small in Lalbagh, Dhaka, in 2020 — not as an ordinary business, but as an attempt to solve a social and medical problem. Reports of children dying during circumcision, post-operative complications and other bad experiences had left parents deeply worried.' } },
      { p: { bn: 'উদ্যোক্তাদের সামনে তখন কয়েকটি গুরুত্বপূর্ণ প্রশ্ন ছিল:', en: 'The founders faced a few important questions:' } },
      { ul: [
        { bn: 'আধুনিক প্রযুক্তির মাধ্যমে খৎনার ঝুঁকি কীভাবে কমানো যায়?', en: 'How can modern technology lower the risks of circumcision?' },
        { bn: 'উপযুক্ত ক্ষেত্রে শিশুকে সম্পূর্ণ অজ্ঞান না করেই কি খৎনা সম্পন্ন করা সম্ভব?', en: 'Can it be done, where suitable, without putting the child fully to sleep?' },
        { bn: 'খৎনা নিয়ে শিশুদের দীর্ঘদিনের ভয় কীভাবে দূর করা যায়?', en: 'How can children’s long-held fear of circumcision be overcome?' },
        { bn: 'একটি ইসলামী বিধান পালনের অভিজ্ঞতাকে কীভাবে আনন্দময় স্মৃতিতে পরিণত করা যায়?', en: 'How can following an Islamic practice become a happy memory?' },
      ] },
      { p: { bn: 'এসব প্রশ্নের উত্তর খুঁজতে গিয়েই শুরু হয় আধুনিক খৎনা প্রযুক্তি নিয়ে অনুসন্ধান এবং শিশুবান্ধব চিকিৎসাসেবার পরিকল্পনা। সেই প্রচেষ্টা থেকেই গড়ে ওঠে বাংলাদেশের প্রথম শুধুমাত্র খৎনা নিয়ে কাজ করা বিশেষায়িত প্রতিষ্ঠান—সাকিনা হেলথ সেন্টার।', en: 'Answering them led to research into modern circumcision technology and plans for child-friendly care — and to Bangladesh’s first specialised centre for circumcision alone: Sakina Health Center.' } },
      { h: { bn: 'পাঁচ বছরের পথচলা: হাজারো পরিবারের আস্থা', en: 'Five years: the trust of thousands of families' } },
      { p: { bn: 'লালবাগের ছোট্ট উদ্যোগ থেকে সাকিনা ধীরে ধীরে হাজারো পরিবারের আস্থার একটি প্রতিষ্ঠানে পরিণত হয়েছে। নবজাতক, শিশু, কিশোর ও প্রাপ্তবয়স্ক—প্রত্যেকের বয়স, শারীরিক গঠন এবং চিকিৎসাগত প্রয়োজন অনুযায়ী বিশেষায়িত খৎনা সেবা প্রদানের অভিজ্ঞতা অর্জন করেছে প্রতিষ্ঠানটি।', en: 'From a small start in Lalbagh, Sakina has become a name thousands of families trust, experienced in caring for newborns, children, teenagers and adults according to each one’s age, build and medical needs.' } },
      { p: { bn: 'সাকিনার কাছে সফলতা শুধু সম্পন্ন হওয়া খৎনার সংখ্যা দিয়ে পরিমাপ করা হয় না। একজন শিশুর মুখের হাসি, অভিভাবকের নিশ্চিন্ত অনুভূতি, খৎনা-পরবর্তী সুস্থতা এবং পুরো চিকিৎসাসেবার অভিজ্ঞতাও সমান গুরুত্বপূর্ণ।', en: 'Success is not measured only by the number of procedures. A child’s smile, a parent’s relief, a full recovery and the whole experience of care matter just as much.' } },
      { link: { to: '/blog/right-time-sharia-and-medicine', label: { bn: 'খৎনার সঠিক সময়: ইসলামী শরিয়াহ ও আধুনিক চিকিৎসাবিজ্ঞান পড়ুন', en: 'Read: the right time, in Islamic law and modern medicine' } } },
      { link: { to: '/services', label: { bn: 'সাকিনার তিনটি বিশেষায়িত খৎনা পদ্ধতি দেখুন', en: 'See Sakina’s three specialised methods' } } },
      { h: { bn: 'মানবিক উদ্যোগ: সেবা পৌঁছে যাক প্রতিটি শিশুর কাছে', en: 'Humanitarian work: care for every child' } },
      { p: { bn: 'সাকিনা বিশ্বাস করে, আর্থিক অসচ্ছলতা কোনো শিশুর মানসম্মত চিকিৎসাসেবা পাওয়ার পথে বাধা হওয়া উচিত নয়। এই বিশ্বাস থেকেই প্রান্তিক অঞ্চল, পার্বত্য অঞ্চল, রোহিঙ্গা ক্যাম্প ও মাদ্রাসায় খৎনা ক্যাম্পেইন, পিতৃহীন শিশুদের জন্য বিশেষ আর্থিক সহায়তা এবং অসচ্ছল ও শারীরিকভাবে অক্ষম অভিভাবকদের সন্তানদের জন্য বিশেষ ছাড়।', en: 'Sakina believes hardship should never keep a child from good care. Hence the camps in remote areas, the hill districts, Rohingya camps and madrasas, special financial support for children who have lost their father, and discounts for families facing hardship or disability.' } },
      { link: { to: '/blog/from-fear-to-courage', label: { bn: 'ভয় থেকে সাহসে: সাকিনার শিশুবান্ধব সেবা মডেল পড়ুন', en: 'Read: from fear to courage, our child-friendly model' } } },
      { h: { bn: 'লোগো ও পরিবেশগত দর্শন', en: 'Our logo and our surroundings' } },
      { p: { bn: 'সাকিনার লোগোর পাতার প্রতীক শুধু একটি গ্রাফিক্যাল উপাদান নয়; বরং সুস্থতা, প্রশান্তি ও প্রাকৃতিক জীবনধারার প্রতি দৃষ্টিভঙ্গির প্রতিফলন। যান্ত্রিক পরিবেশে বেড়ে ওঠা শিশুদের জন্য সেন্টারের সবুজ, পরিচ্ছন্ন ও শিশুবান্ধব সজ্জায় সেই দর্শন ধারণ করা হয়েছে।', en: 'The leaf in Sakina’s logo is more than a graphic. It reflects a view of wellbeing, calm and natural living, carried into the green, clean, child-friendly design of the centres for children growing up in a mechanical world.' } },
      { h: { bn: 'ইসলামী মূল্যবোধ ও আধুনিক চিকিৎসার সমন্বয়', en: 'Islamic values and modern medicine' } },
      { p: { bn: 'ইসলামে পরিচ্ছন্নতা, পবিত্রতা এবং সুস্থ জীবনযাপনের ওপর বিশেষ গুরুত্ব দেওয়া হয়েছে। আধুনিক চিকিৎসাবিজ্ঞানেও খৎনার সম্ভাব্য স্বাস্থ্যগত উপকারিতা নিয়ে বিস্তৃত গবেষণা হয়েছে। গবেষণায় নির্দিষ্ট পরিস্থিতিতে মূত্রনালির সংক্রমণ, কিছু যৌনবাহিত সংক্রমণ এবং লিঙ্গের কিছু রোগের ঝুঁকি কমাতে খৎনার ভূমিকা পাওয়া গেছে। তবে খৎনা এসব রোগ থেকে সম্পূর্ণ সুরক্ষা দেয় না এবং অন্যান্য স্বাস্থ্য সুরক্ষা ব্যবস্থার বিকল্প নয়।', en: 'Islam places great weight on cleanliness, purity and healthy living. Modern medicine has also studied circumcision’s possible health benefits widely: in certain situations it has been found to lower the risk of urinary tract infection, some sexually transmitted infections and some penile conditions. It does not give complete protection, however, and is no substitute for other health measures.' } },
      { p: { bn: 'সাকিনার সেবা দর্শনের পাঁচটি ভিত্তি: নিরাপত্তা, আধুনিক প্রযুক্তি, ইসলামী মূল্যবোধ, মানসিক প্রশান্তি এবং সামাজিক দায়বদ্ধতা।', en: 'Sakina’s care rests on five foundations: safety, modern technology, Islamic values, peace of mind and social responsibility.' } },
      { h: { bn: 'আগামী দিনের স্বপ্ন', en: 'Looking ahead' } },
      { p: { bn: 'দেশের বিভিন্ন অঞ্চলে আধুনিক খৎনা সেবা পৌঁছে দেওয়া, অভিভাবকদের সচেতন করা, মানবিক উদ্যোগ সম্প্রসারণ এবং শিশুবান্ধব চিকিৎসাসেবার একটি উন্নত সংস্কৃতি গড়ে তোলাই সাকিনার আগামী দিনের লক্ষ্য।', en: 'Sakina’s goals are to bring modern circumcision care to more of the country, raise awareness among parents, expand its humanitarian work and build a better culture of child-friendly care.' } },
      { h: { bn: 'উপসংহার: একটি সুন্নাহ হোক আনন্দের স্মৃতি', en: 'A sunnah to remember with joy' } },
      { p: { bn: 'সাকিনা চায়, খৎনা নিয়ে শিশুর মনে ভয়ের পরিবর্তে সাহস জন্ম নিক, অভিভাবকের দুশ্চিন্তার পরিবর্তে আস্থা তৈরি হোক এবং একটি গুরুত্বপূর্ণ ইসলামী বিধান পালনের দিনটি হয়ে উঠুক জীবনের সুন্দর একটি স্মৃতি। একটি সুন্নাহ, হাজারো শিশুর হাসি—এই হোক সাকিনার পথচলার পরিচয়। খৎনা মানেই সাকিনা। খৎনা জীবনে একবারই হয়—সিদ্ধান্তটা হোক সচেতন।', en: 'Sakina wants children to feel courage instead of fear, parents to feel trust instead of worry, and the day of this important Islamic practice to become a happy memory. One sunnah, thousands of smiling children. Circumcision means Sakina. It happens once in a lifetime, so make the decision with care.' } },
    ],
  },
  {
    slug: 'right-time-sharia-and-medicine',
    cat: 'islamic',
    image: 'parents-newborn',
    date: '2025-10-18',
    minutes: 5,
    author: 'editorial',
    medicalReview: reviewed,
    title: { bn: 'খৎনার সঠিক সময়: ইসলামী শরিয়াহ ও আধুনিক চিকিৎসাবিজ্ঞান', en: 'The right time for circumcision: Islamic law and modern medicine' },
    excerpt: { bn: 'সপ্তম দিন, স্কুলের আগে নাকি বয়ঃসন্ধির আগে? শরিয়াহ ও চিকিৎসাবিজ্ঞান দুই দিক থেকেই দেখে নিন।', en: 'The seventh day, before school, or before puberty? A look from both Islamic law and medicine.' },
    body: [
      { p: { bn: 'সাকিনা হেলথ সেন্টার খৎনার উপযুক্ত সময় নির্ধারণের ক্ষেত্রে ইসলামী শরিয়াহ ও আধুনিক চিকিৎসাবিজ্ঞান—উভয় বিষয়কে গুরুত্ব দেয়।', en: 'Sakina considers both Islamic law and modern medicine when advising on the right time.' } },
      { h: { bn: 'ইসলামী শরিয়াহর আলোকে', en: 'In the light of Islamic law' } },
      { p: { bn: 'খৎনা বা খিতান ইসলামে ফিতরাতের অন্তর্ভুক্ত একটি গুরুত্বপূর্ণ বিধান। সহিহ বুখারি ও সহিহ মুসলিমের হাদিসে খৎনাকে ফিতরাতের পাঁচটি বিষয়ের একটি হিসেবে উল্লেখ করা হয়েছে।', en: 'Circumcision (khitan) is part of the fitrah in Islam. Hadith in Sahih al-Bukhari and Sahih Muslim name it among the five acts of fitrah.' } },
      { p: { bn: 'জন্মের সপ্তম দিনে খৎনা করার বিষয়টিও বিভিন্ন বর্ণনা ও ফিকহি আলোচনায় এসেছে। তবে এ বিষয়ে আলেমদের মধ্যে মতভেদ রয়েছে। অনেক ইসলামি আলেম বয়ঃসন্ধিকালের আগেই খৎনা সম্পন্ন করার ওপর গুরুত্ব দিয়েছেন। সাকিনা বিশ্বাস করে, ধর্মীয় বিধান পালনের ক্ষেত্রে শিশুর শারীরিক নিরাপত্তা, পরিচ্ছন্নতা এবং মানসিক সুস্থতার প্রতিও যথাযথ গুরুত্ব দেওয়া প্রয়োজন।', en: 'Circumcision on the seventh day after birth is mentioned in several narrations and in fiqh discussions, though scholars differ; many stress completing it before puberty. Sakina believes a child’s physical safety, hygiene and mental wellbeing deserve equal care when following a religious practice.' } },
      { h: { bn: 'আধুনিক চিকিৎসাবিজ্ঞানের দৃষ্টিতে', en: 'From a medical point of view' } },
      { p: { bn: 'উপযুক্ত শারীরিক অবস্থায় অল্প বয়সে খৎনা করানোর বেশ কিছু চিকিৎসাগত ও ব্যবহারিক সুবিধা রয়েছে:', en: 'When the child is in good health, circumcision at a young age has several medical and practical advantages:' } },
      { ul: [
        { bn: 'অনেক ক্ষেত্রে ক্ষত তুলনামূলক দ্রুত নিরাময় হয়', en: 'The wound often heals faster' },
        { bn: 'খৎনা-পরবর্তী পরিচর্যা সহজ হতে পারে', en: 'Aftercare can be simpler' },
        { bn: 'স্কুল ও শিক্ষাজীবনে বিঘ্ন ঘটার আশঙ্কা কম থাকে', en: 'Less disruption to school' },
        { bn: 'বয়সজনিত ভয় তৈরি হওয়ার আগেই প্রক্রিয়াটি সম্পন্ন করার সুযোগ থাকে', en: 'It can be done before fear sets in with age' },
      ] },
      { p: { bn: 'তবে নবজাতকসহ সব বয়সের শিশুই ব্যথা অনুভব করে। তাই যথাযথ অ্যানেস্থেসিয়া ও ব্যথা নিয়ন্ত্রণ অত্যন্ত গুরুত্বপূর্ণ। বাংলাদেশে অনেক পরিবার ৫ থেকে ৭ বছর বয়সে কিংবা স্কুল ছুটির সময় খৎনা করানোর পরিকল্পনা করেন। সাকিনা অভিভাবকদের সচেতন করে যে, শিশুর শারীরিক অবস্থা ও চিকিৎসকের মূল্যায়নের ভিত্তিতে উপযুক্ত সময়ে খৎনা সম্পন্ন করাই উত্তম।', en: 'Children of every age, newborns included, feel pain, so proper anaesthesia and pain control are essential. Many families in Bangladesh plan circumcision at 5–7 years or in the school holidays; Sakina advises choosing the time based on the child’s health and a doctor’s assessment.' } },
      { link: { to: '/free-consultation', label: { bn: 'আপনার সন্তানের জন্য সঠিক সময় জানতে ফ্রি পরামর্শ নিন', en: 'Get free advice on the right time for your child' } } },
    ],
  },
  {
    slug: 'which-method-is-right',
    cat: 'methods',
    image: 'banasree-08',
    date: '2025-11-02',
    minutes: 4,
    author: 'editorial',
    medicalReview: reviewed,
    title: { bn: 'অ্যালিসক্ল্যাম্প, জেডএসআর নাকি স্ট্যাপলার: কোন পদ্ধতি আপনার সন্তানের জন্য?', en: 'AlisKlamp, ZSR or stapler: which method suits your child?' },
    excerpt: { bn: 'সবচেয়ে আধুনিক বা সবচেয়ে ব্যয়বহুল পদ্ধতিই সবার জন্য সেরা নয়। তিন পদ্ধতির পার্থক্য সহজ ভাষায়।', en: 'The newest or most expensive method is not best for everyone. The three methods, simply explained.' },
    body: [
      { p: { bn: 'সাকিনা হেলথ সেন্টার কোনো একটি নির্দিষ্ট খৎনা পদ্ধতির মধ্যে সীমাবদ্ধ নয়। অ্যালিসক্ল্যাম্প, জেডএসআর এবং স্ট্যাপলার অ্যানাস্টোম্যাট—তিনটি আধুনিক পদ্ধতিতেই আমাদের দক্ষতা ও অভিজ্ঞতা রয়েছে।', en: 'Sakina is not tied to one method; we are experienced in AlisKlamp, ZSR and the Stapler Anastomat.' } },
      { h: { bn: 'অ্যালিসক্ল্যাম্প: শিশুদের জন্য সর্বাধিক ব্যবহৃত', en: 'AlisKlamp: our most used, especially for children' } },
      { p: { bn: 'উন্নত তুর্কি প্রযুক্তির ডিভাইস, সাধারণত ৮–১২ মিনিট। সেলাই ও ব্যান্ডেজ লাগে না, ৩ দিন পর ১০–৩০ সেকেন্ডে ডিভাইস অপসারণ।', en: 'An advanced Turkish device, usually 8–12 minutes. No stitches or bandage; the device comes off after 3 days in 10–30 seconds.' } },
      { h: { bn: 'জেডএসআর: দ্রুত ও সুনির্দিষ্ট', en: 'ZSR: fast and precise' } },
      { p: { bn: 'একবার ব্যবহারযোগ্য স্ট্যাপলার ডিভাইস একসঙ্গে কাটে ও ক্ষতের প্রান্ত সংযুক্ত করে; সাধারণত ৫–১০ মিনিট।', en: 'A single-use stapler cuts and joins the wound edges at once; usually 5–10 minutes.' } },
      { h: { bn: 'স্ট্যাপলার অ্যানাস্টোম্যাট: কিশোর ও প্রাপ্তবয়স্কদের জন্য', en: 'Stapler Anastomat: for teenagers and adults' } },
      { p: { bn: 'বিশেষায়িত সার্জিক্যাল ডিভাইস, সাধারণত ১৫–২০ মিনিট; ব্যবহারে বিশেষ দক্ষতা প্রয়োজন।', en: 'A specialised surgical device, usually 15–20 minutes; it calls for particular skill.' } },
      { p: { bn: 'আমরা বিশ্বাস করি, রোগীর জন্য যেটি সবচেয়ে উপযুক্ত, সেটিই তার জন্য সেরা পদ্ধতি। তাই খৎনার আগে আমাদের স্পেশালিস্টের সঙ্গে পরামর্শ করে পদ্ধতি নির্বাচন করার সুযোগ রয়েছে।', en: 'The best method is the one that suits the patient, so you can consult our specialist before deciding.' } },
      { link: { to: '/services', label: { bn: 'তিনটি পদ্ধতির বিস্তারিত দেখুন', en: 'See all three methods in detail' } } },
    ],
  },
  {
    slug: 'recovery-what-is-normal',
    cat: 'aftercare',
    image: 'banasree-11',
    date: '2025-11-20',
    minutes: 5,
    author: 'editorial',
    medicalReview: reviewed,
    title: { bn: 'খৎনার পর কোন লক্ষণ স্বাভাবিক, কখন ডাক্তারকে জানাবেন', en: 'After circumcision: what is normal, and when to call the doctor' },
    excerpt: { bn: 'ফোলাভাব, হলুদাভ আবরণ, স্ট্যাপল ঝরে পড়া: রিকভারির সময় কী আশা করবেন, সহজ ভাষায়।', en: 'Swelling, a yellowish layer, staples falling away: what to expect during recovery.' },
    body: [
      { p: { bn: 'খৎনা সম্পন্ন করার মধ্য দিয়েই আমাদের দায়িত্ব শেষ হয় না। সুস্থ হয়ে ওঠার পুরো সময়জুড়ে সঠিক পরামর্শ, পরিচর্যা ও ফলোআপকে আমরা সমান গুরুত্ব দিই। নিচের পরিবর্তনগুলো অনেক সময় স্বাভাবিক নিরাময়ের অংশ।', en: 'Our care continues through recovery. The changes below are often part of normal healing.' } },
      { ul: [
        { bn: 'প্রথম কয়েক দিন সামান্য ফোলাভাব বা লালচে ভাব; সাধারণত ১–২ সপ্তাহে কমে আসে', en: 'Mild swelling or redness in the first days, usually settling in 1–2 weeks' },
        { bn: 'পাতলা হলুদাভ বা সাদাটে আবরণ (ফিব্রিন); ঘষে বা টেনে পরিষ্কার করবেন না', en: 'A thin yellowish or whitish layer (fibrin); do not rub or peel it' },
        { bn: 'জেডএসআর ও স্ট্যাপলার পদ্ধতিতে স্ট্যাপল ৭–২১ দিনে আলগা হয়ে ঝরে যেতে পারে', en: 'With ZSR and stapler methods, staples may loosen and fall away in 7–21 days' },
      ] },
      { h: { bn: 'যা করবেন', en: 'What to do' } },
      { ul: [
        { bn: 'চিকিৎসকের নির্দেশনা অনুযায়ী ওষুধ সেবন', en: 'Give medicines as directed' },
        { bn: 'পদ্ধতি অনুযায়ী নিয়মিত গোসল ও পরিচ্ছন্নতা', en: 'Bathe and keep clean as suited to the method' },
        { bn: 'নির্ধারিত সময়ে ডিভাইস অপসারণ ও ফলোআপ', en: 'Attend device removal and follow-ups on time' },
        { bn: 'সম্পূর্ণ সুস্থ না হওয়া পর্যন্ত সাইকেল চালানো ও ক্ষতস্থানে চাপ পড়ে এমন কাজ এড়িয়ে চলা', en: 'Avoid cycling or pressure on the area until fully healed' },
      ] },
      { h: { bn: 'কখন দ্রুত যোগাযোগ করবেন', en: 'When to call us promptly' } },
      { p: { bn: 'অস্বাভাবিক রক্তপাত, তীব্র ব্যথা, জ্বর, দুর্গন্ধযুক্ত ক্ষরণ, ক্রমবর্ধমান ফোলাভাব কিংবা প্রস্রাবে সমস্যা হলে দ্রুত চিকিৎসকের সঙ্গে যোগাযোগ করুন।', en: 'Unusual bleeding, severe pain, fever, foul-smelling discharge, increasing swelling or trouble passing urine.' } },
      { link: { to: '/services/alisklamp', label: { bn: 'অ্যালিসক্ল্যাম্পের পরিচর্যা নির্দেশনা দেখুন', en: 'See AlisKlamp aftercare guidance' } } },
    ],
  },
  {
    slug: 'from-fear-to-courage',
    cat: 'child',
    image: 'banasree-04',
    date: '2025-12-05',
    minutes: 4,
    author: 'editorial',
    title: { bn: 'ভয় থেকে সাহসে: খৎনার অভিজ্ঞতা বদলে দেওয়ার গল্প', en: 'From fear to courage: changing how circumcision feels' },
    excerpt: { bn: 'শিশুর শারীরিক নিরাপত্তার পাশাপাশি মানসিক নিরাপত্তাও সমান গুরুত্বপূর্ণ। সাকিনার শিশুবান্ধব সেবা মডেল।', en: 'A child’s emotional safety matters as much as physical safety. Sakina’s child-friendly model.' },
    body: [
      { p: { bn: 'বাংলাদেশে খৎনা নিয়ে শিশুদের মধ্যে দীর্ঘদিন ধরে এক ধরনের ভয়ের সংস্কৃতি প্রচলিত রয়েছে। অনেক শিশুর কাছে খৎনার কথা শুনলেই ভেসে ওঠে কান্না, আতঙ্ক ও ব্যথার দৃশ্য। সাকিনা এই সংস্কৃতিতে পরিবর্তন আনতে কাজ করছে, কারণ শিশুর শারীরিক নিরাপত্তার পাশাপাশি তার মানসিক নিরাপত্তাও সমান গুরুত্বপূর্ণ।', en: 'In Bangladesh children have long grown up afraid of circumcision, picturing tears, panic and pain. Sakina is working to change that, because a child’s emotional safety matters as much as physical safety.' } },
      { h: { bn: 'আনন্দময় পরিবেশ', en: 'A happy space' } },
      { p: { bn: 'চিকিৎসাকেন্দ্রের পরিবেশ এমনভাবে সাজানো হয়, যাতে শিশু নিজেকে একটি ভীতিকর হাসপাতালের পরিবর্তে পরিচিত ও আনন্দময় পরিবেশে অনুভব করতে পারে।', en: 'Our centres are designed so a child feels somewhere familiar and cheerful, not a frightening hospital.' } },
      { h: { bn: 'বাবা-মায়ের উপস্থিতি', en: 'Parents close by' } },
      { p: { bn: 'চিকিৎসাগত পরিস্থিতি অনুকূল থাকলে খৎনার সময় বাবা-মা ওটিতে সন্তানের পাশে থাকার সুযোগ পান। পরিচিত মানুষের উপস্থিতি শিশুর মানসিক চাপ কমাতে এবং সাহস জোগাতে সহায়তা করে।', en: 'When it is medically suitable, parents stay beside their child in the theatre, easing stress and giving courage.' } },
      { h: { bn: 'গল্পে গল্পে খৎনা', en: 'Stories, not fear' } },
      { p: { bn: 'শিশুর সঙ্গে বন্ধুত্বপূর্ণ সম্পর্ক তৈরি, গল্প করা এবং তার মনোযোগ অন্যদিকে নিয়ে যাওয়ার মাধ্যমে খৎনার অভিজ্ঞতাকে সহজ করার চেষ্টা করা হয়।', en: 'Friendship, stories and gentle distraction help make the experience easier.' } },
      { h: { bn: 'সাহসের স্বীকৃতি ও উপহার', en: 'Celebrating courage' } },
      { p: { bn: 'খৎনার পর শিশুর সাহসকে উৎসাহিত করতে বিভিন্ন উপহার দেওয়া হয়। বিভিন্ন সময়ে শিক্ষাবৃত্তি, বাইসাইকেল, পারিবারিক ভ্রমণের সুযোগ এবং অন্যান্য আনন্দময় উদ্যোগের মাধ্যমে শিশুদের উৎসাহিত করার চেষ্টা করে সাকিনা।', en: 'Children receive gifts to celebrate their courage, and at various times Sakina offers scholarships, bicycles, family trips and other treats.' } },
      { p: { bn: 'সাকিনার লক্ষ্য, একজন শিশু যেন বড় হয়ে তার খৎনার দিনটির কথা মনে করলে ভয় কিংবা আতঙ্কের পরিবর্তে নিজের সাহস ও আনন্দের কথা মনে করে।', en: 'Our hope is that when a child grows up and remembers the day, he remembers his courage and joy, not fear.' } },
    ],
  },
  {
    slug: 'first-circumcision-ibrahim',
    cat: 'islamic',
    image: 'blog1',
    date: '2025-09-14',
    minutes: 2,
    author: 'editorial',
    title: { bn: 'পৃথিবীর প্রথম খৎনা: হযরত ইব্রাহিম (আ.)', en: 'The first circumcision: Prophet Ibrahim (AS)' },
    excerpt: { bn: 'খৎনা ফিতরাতের অংশ, যার সূচনা হযরত ইব্রাহিম (আ.)-এর মাধ্যমে।', en: 'Circumcision is part of the fitrah, which began with Prophet Ibrahim (AS).' },
    body: [
      { p: { bn: 'খৎনা বা খিতান ইসলামে ফিতরাতের অন্তর্ভুক্ত একটি গুরুত্বপূর্ণ বিধান, যার সূচনা হযরত ইব্রাহিম (আ.)-এর মাধ্যমে। সহিহ বুখারি ও সহিহ মুসলিমের হাদিসে খৎনাকে ফিতরাতের পাঁচটি বিষয়ের একটি হিসেবে উল্লেখ করা হয়েছে।', en: 'Circumcision (khitan) is part of the fitrah in Islam, a practice that began with Prophet Ibrahim (AS). Hadith in Sahih al-Bukhari and Sahih Muslim name it among the five acts of fitrah.' } },
      { link: { to: '/blog/right-time-sharia-and-medicine', label: { bn: 'খৎনার সঠিক সময় নিয়ে বিস্তারিত পড়ুন', en: 'Read more about the right time' } } },
    ],
  },
]
