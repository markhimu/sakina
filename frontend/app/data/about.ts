// About / Why Sakina content, from the clinic's article "সাকিনা হেলথ সেন্টারের পথচলা" (Md. Shuaib Hasan, Oct 2025)
// and the brand guideline (mission, vision). Each block is used once; the full article lives in the blog.
import type { L } from '~/composables/useLang'

export const meaning = {
  title: { bn: '“সাকিনা” অর্থ প্রশান্তি', en: '“Sakina” means tranquillity' } as L,
  text: { bn: 'কুরআনিক শব্দ “সাকিনা” থেকে আমাদের নাম, যার অর্থ মানসিক শান্তি ও প্রশান্তি। খৎনার দিনে প্রতিটি শিশু ও অভিভাবক যেন সেই প্রশান্তি অনুভব করেন, এটাই আমাদের নামের প্রতিশ্রুতি।', en: 'Our name comes from the Qur’anic word “Sakina”, meaning peace of mind. Making sure every child and parent feels that calm on the day is the promise in our name.' } as L,
}

export const story = {
  title: { bn: 'একটি সুন্নাহ, হাজারো শিশুর হাসি', en: 'One sunnah, thousands of smiling children' } as L,
  lead: { bn: 'আধুনিক চিকিৎসা, ইসলামী মূল্যবোধ ও মানবিকতার সমন্বয়ে খৎনা সেবার অভিজ্ঞতা বদলে দেওয়ার গল্প।', en: 'How modern medicine, Islamic values and compassion are changing what circumcision feels like.' } as L,
  chapters: [
    {
      year: '2020',
      title: { bn: 'একটি প্রশ্ন থেকে শুরু', en: 'It began with a question' },
      text: { bn: 'খৎনার সময় শিশুদের অনাকাঙ্ক্ষিত জটিলতা ও নেতিবাচক অভিজ্ঞতার খবর অভিভাবকদের মধ্যে গভীর উদ্বেগ তৈরি করেছিল। একটি সুন্দর ইসলামী বিধান পালনের স্মৃতি কেন শিশুর কাছে ভয়ের কারণ হবে? এই ভাবনা থেকেই ২০২০ সালে ঢাকার লালবাগে ছোট পরিসরে সাকিনার যাত্রা শুরু।', en: 'News of complications and frightening experiences during circumcision worried parents deeply. Why should a beautiful Islamic practice leave a child afraid? From that question Sakina began, in a small space in Lalbagh, Dhaka, in 2020.' },
    },
    {
      year: { bn: 'বাংলাদেশে প্রথম', en: 'A first' },
      title: { bn: 'শুধুমাত্র খৎনার জন্য একটি প্রতিষ্ঠান', en: 'A centre for circumcision alone' },
      text: { bn: 'আধুনিক প্রযুক্তিতে ঝুঁকি কমানো, উপযুক্ত ক্ষেত্রে সম্পূর্ণ অজ্ঞান না করেই খৎনা, আর শিশুর ভয় দূর করার উত্তর খুঁজতে গিয়েই গড়ে ওঠে বাংলাদেশের প্রথম শুধুমাত্র খৎনা নিয়ে কাজ করা বিশেষায়িত প্রতিষ্ঠান।', en: 'Searching for ways to lower risk with modern technology, avoid full anaesthesia where possible and take away children’s fear led to Bangladesh’s first specialised centre for circumcision alone.' },
    },
    {
      year: '10,000+',
      title: { bn: 'হাজারো পরিবারের আস্থা', en: 'The trust of thousands of families' },
      text: { bn: 'নবজাতক, শিশু, কিশোর ও প্রাপ্তবয়স্ক—প্রত্যেকের প্রয়োজন অনুযায়ী ১০,০০০-এরও বেশি খৎনা। আমাদের কাছে সফলতা শুধু সংখ্যা নয়; শিশুর হাসি, অভিভাবকের নিশ্চিন্ত অনুভূতি আর খৎনা-পরবর্তী সুস্থতাও সমান গুরুত্বপূর্ণ।', en: 'More than 10,000 circumcisions for newborns, children, teenagers and adults. Success for us is not only a number: a child’s smile, a parent’s peace of mind and a full recovery matter just as much.' },
    },
    {
      year: { bn: 'আজ', en: 'Today' },
      title: { bn: 'ঢাকায় তিনটি শাখা', en: 'Three branches in Dhaka' },
      text: { bn: 'লালবাগের ছোট্ট উদ্যোগ থেকে আজ মিরপুর, শনির আখড়া ও বনশ্রীতে তিনটি শিশুবান্ধব শাখা।', en: 'From a small start in Lalbagh to three child-friendly branches today, in Mirpur, Shonir Akhra and Banasree.' },
    },
  ] as { year: string | L; title: L; text: L }[],
}

export const mission = { bn: 'প্রতিটি শিশু ও পরিবারের শারীরিক, মানসিক ও আত্মিক সুস্থতা নিশ্চিত করা। নিরাপদ, প্রমাণভিত্তিক, ইসলামী মূল্যবোধে পরিচালিত ও আন্তর্জাতিক মানের সেবার মাধ্যমে একটি সুস্থ ও সুখী সমাজ গড়ে তোলাই আমাদের লক্ষ্য।', en: 'To care for the physical, mental and spiritual wellbeing of every child and family, through safe, evidence-based care guided by Islamic values and international standards, and so help build a healthy, happy society.' } as L
export const vision = { bn: 'বাংলাদেশের প্রতিটি জেলায় সাকিনা হেলথ সেন্টার প্রতিষ্ঠা করা, এবং একদিন একটি পূর্ণাঙ্গ হাসপাতাল হয়ে ওঠা, যা পারিবারিক সুস্থতা ও সুস্থ জীবনের অনুপ্রেরণা হবে।', en: 'To open a Sakina Health Center in every district of Bangladesh, and one day grow into a full hospital that inspires family wellness and healthy living.' } as L

export const logoPhilosophy = {
  title: { bn: 'আমাদের লোগোর পাতা', en: 'The leaf in our logo' } as L,
  text: { bn: 'সাকিনার লোগোর পাতার প্রতীক সুস্থতা, প্রশান্তি ও প্রাকৃতিক জীবনধারার প্রতি আমাদের দৃষ্টিভঙ্গির প্রতিফলন। যান্ত্রিক শহরে বেড়ে ওঠা শিশুদের জন্য সেন্টারের সবুজ, পরিচ্ছন্ন ও শিশুবান্ধব পরিবেশে সেই দর্শন ধরে রাখার চেষ্টা করি। কারণ সুস্থতা শুধু শারীরিক বিষয় নয়; সুন্দর মন ও মানসিক প্রশান্তিও এর অংশ।', en: 'The leaf in our logo stands for wellbeing, calm and a natural way of life. For children growing up in a busy city, we carry that idea into green, clean, child-friendly centres. Wellbeing is not only physical; a happy mind and inner calm are part of it.' } as L,
}

export const future = {
  title: { bn: 'আগামী দিনের স্বপ্ন', en: 'Looking ahead' } as L,
  text: { bn: 'আমরা এমন একটি সমাজ গড়তে চাই, যেখানে খৎনা নিয়ে কোনো শিশুর মনে অপ্রয়োজনীয় আতঙ্ক থাকবে না, কোনো অভিভাবক ভুল তথ্যের কারণে দুশ্চিন্তায় থাকবেন না এবং আর্থিক অসচ্ছলতা মানসম্মত চিকিৎসাসেবার পথে বাধা হবে না।', en: 'We want a society where no child dreads circumcision, no parent worries because of misinformation, and lack of money never stands between a child and good care.' } as L,
}

// Five foundations of Sakina's care (article, section 9).
export const pillars = [
  { icon: 'shield', title: { bn: 'নিরাপত্তা', en: 'Safety' }, text: { bn: 'প্রতিটি চিকিৎসা প্রক্রিয়ায় রোগীর সুরক্ষাকে অগ্রাধিকার দেওয়া।', en: 'Patient safety comes first in every procedure.' } },
  { icon: 'sparkle', title: { bn: 'আধুনিক প্রযুক্তি', en: 'Modern technology' }, text: { bn: 'রোগীর উপযোগী আধুনিক খৎনা পদ্ধতির ব্যবহার।', en: 'Modern methods matched to each patient.' } },
  { icon: 'moon', title: { bn: 'ইসলামী মূল্যবোধ', en: 'Islamic values' }, text: { bn: 'ধর্মীয় অনুভূতি, পবিত্রতা ও মানবিকতার প্রতি শ্রদ্ধা।', en: 'Respect for faith, purity and compassion.' } },
  { icon: 'heart', title: { bn: 'মানসিক প্রশান্তি', en: 'Peace of mind' }, text: { bn: 'শিশুর ভয় কমিয়ে সাহস ও আত্মবিশ্বাস গড়ে তোলা।', en: 'Easing fear and building a child’s courage.' } },
  { icon: 'users', title: { bn: 'সামাজিক দায়বদ্ধতা', en: 'Social responsibility' }, text: { bn: 'সুবিধাবঞ্চিত শিশুদের কাছে মানসম্মত চিকিৎসাসেবা পৌঁছে দেওয়া।', en: 'Bringing good care to children who would otherwise go without.' } },
]

// Child-friendly care model (article, section 7). Gifts wording as approved: "at various times".
export const childModel = [
  { icon: 'sparkle', title: { bn: 'আনন্দময় পরিবেশ', en: 'A happy space' }, text: { bn: 'সেন্টার এমনভাবে সাজানো, যাতে শিশু ভীতিকর হাসপাতালের বদলে একটি পরিচিত ও আনন্দময় পরিবেশ অনুভব করে।', en: 'Centres are designed so a child feels somewhere familiar and cheerful, not a frightening hospital.' } },
  { icon: 'users', title: { bn: 'বাবা-মায়ের উপস্থিতি', en: 'Parents close by' }, text: { bn: 'চিকিৎসাগত পরিস্থিতি অনুকূল থাকলে খৎনার সময় বাবা-মা ওটিতে সন্তানের পাশে থাকেন, যা শিশুকে সাহস জোগায়।', en: 'When it is medically suitable, parents stay beside their child in the theatre, which gives the child courage.' } },
  { icon: 'book', title: { bn: 'গল্পে গল্পে খৎনা', en: 'Stories, not fear' }, text: { bn: 'বন্ধুত্বপূর্ণ সম্পর্ক, গল্প আর মনোযোগ অন্যদিকে নিয়ে যাওয়ার মাধ্যমে অভিজ্ঞতাটি সহজ করা হয়।', en: 'Friendly chat, stories and gentle distraction make the experience easier.' } },
  { icon: 'gift', title: { bn: 'সাহসের স্বীকৃতি ও উপহার', en: 'Celebrating courage' }, text: { bn: 'খৎনার পর শিশুর সাহসকে উৎসাহিত করতে উপহার দেওয়া হয়। বিভিন্ন সময়ে শিক্ষাবৃত্তি, বাইসাইকেল ও পারিবারিক ভ্রমণের মতো আয়োজনও থাকে।', en: 'Children receive a gift to celebrate their courage, and at various times there are scholarships, bicycles and family trips.' } },
]

// Humanitarian initiatives (article, section 6) — wording as approved by the clinic.
export const humanitarian = {
  title: { bn: 'সেবা পৌঁছে যাক প্রতিটি শিশুর কাছে', en: 'Care for every child' } as L,
  lead: { bn: 'আর্থিক অসচ্ছলতা কোনো শিশুর মানসম্মত চিকিৎসাসেবা পাওয়ার পথে বাধা হওয়া উচিত নয়।', en: 'Hardship should never keep a child from good care.' } as L,
  items: [
    { bn: 'দুর্গম ও প্রান্তিক অঞ্চলে বিনামূল্যে খৎনা ক্যাম্পেইন', en: 'Free circumcision camps in remote and marginalised areas' },
    { bn: 'পার্বত্য অঞ্চল ও রোহিঙ্গা ক্যাম্পে মানবিক সেবা কার্যক্রম', en: 'Humanitarian work in the hill districts and Rohingya camps' },
    { bn: 'মাদ্রাসা ও বিভিন্ন শিক্ষাপ্রতিষ্ঠানে খৎনা ক্যাম্পেইন', en: 'Circumcision camps at madrasas and schools' },
    { bn: 'পিতৃহীন শিশুদের জন্য বিশেষ আর্থিক সহায়তা', en: 'Special financial support for children who have lost their father' },
    { bn: 'অসচ্ছল ও শারীরিকভাবে অক্ষম অভিভাবকদের সন্তানদের জন্য বিশেষ ছাড়', en: 'Special discounts for children of parents facing hardship or disability' },
  ] as L[],
}

// Parents' common worries and Sakina's answers (home page). Facts from the FAQ deck and method content.
export const worries = [
  { icon: 'heart', q: { bn: 'বাবু কি খুব ব্যথা পাবে?', en: 'Will it hurt my child?' }, a: { bn: 'অ্যানেস্থেটিক স্প্রের পর লোকাল অ্যানেস্থেসিয়া। শুধু ইনজেকশনে হালকা পিঁপড়ার কামড়ের মতো লাগে, তারপর আর ব্যথা নেই।', en: 'A numbing spray, then local anaesthetic. Only the injection feels like a light ant bite; after that, no pain.' } },
  { icon: 'shield', q: { bn: 'অজ্ঞান করতে হবে?', en: 'Will he be put to sleep?' }, a: { bn: 'সাধারণত না। শুধু নির্দিষ্ট স্থান অবশ করা হয়, শরীর স্বাভাবিক থাকে।', en: 'Usually not. Only the area is numbed; the body stays normal.' } },
  { icon: 'drop', q: { bn: 'সেলাই-ব্যান্ডেজ লাগবে?', en: 'Stitches or bandages?' }, a: { bn: 'অ্যালিসক্ল্যাম্পে সেলাই বা ব্যান্ডেজ লাগে না, রক্তপাতের ঝুঁকিও কম।', en: 'AlisKlamp needs no stitches or bandage, and the risk of bleeding is lower.' } },
  { icon: 'users', q: { bn: 'আমি কি পাশে থাকতে পারব?', en: 'Can I stay with him?' }, a: { bn: 'হ্যাঁ। ওটিতে বাবা-মা পাশে থাকেন; অনেক শিশু কার্টুন দেখতে দেখতেই শেষ করে।', en: 'Yes. Parents stay in the theatre; many children watch cartoons throughout.' } },
  { icon: 'clock', q: { bn: 'কতক্ষণ লাগবে?', en: 'How long does it take?' }, a: { bn: 'অ্যালিসক্ল্যাম্পে মূল প্রক্রিয়া ৮–১২ মিনিট; ৩ দিন পর ১০–৩০ সেকেন্ডে ডিভাইস খোলা।', en: 'AlisKlamp takes 8–12 minutes; the device comes off after 3 days in 10–30 seconds.' } },
  { icon: 'book', q: { bn: 'স্কুল কবে থেকে?', en: 'When can he go back to school?' }, a: { bn: 'আমাদের অভিজ্ঞতায় অনেক শিশু ৭–৮ দিনের মধ্যেই স্কুলে ফিরে যায়।', en: 'In our experience many children are back at school within 7–8 days.' } },
]
