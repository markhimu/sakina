// Circumcision methods and aftercare. Bangla text is the client's approved content (revision/readme.txt, Dec 2026);
// English is a faithful translation. Medical wording must stay as approved by the clinic.
import type { L } from '~/composables/useLang'

export type Method = {
  slug: string
  name: L
  nameShort: L
  tagline: L
  summary: L
  image: string
  time: L
  removal: L
  recovery: L
  bestFor: L
  mostUsed?: boolean
  intro: L[]
  steps: { title: L; text: L }[]
  benefits: L[]
  aftercare: L[]
}

export const methodsIntro = {
  title: { bn: 'আধুনিক প্রযুক্তিতে নিরাপদ ও স্বস্তিদায়ক খৎনা পদ্ধতি', en: 'Safe, comfortable circumcision with modern technology' } as L,
  lead: { bn: 'অভিজ্ঞ স্পেশালিস্টের তত্ত্বাবধানে অত্যাধুনিক প্রযুক্তি, ব্যথা নিয়ন্ত্রণের আধুনিক ব্যবস্থা এবং নিবিড় পরিচর্যার সমন্বয়ে নির্ভরযোগ্য খৎনা সেবা।', en: 'Dependable circumcision care that brings together advanced technology, modern pain control and close aftercare, under experienced specialists.' } as L,
  belief: { bn: '১০,০০০-এরও বেশি খৎনা সম্পন্ন করার অভিজ্ঞতায় আমরা বিশ্বাস করি, সবার জন্য একই পদ্ধতি উপযুক্ত নয়। তাই রোগীর বয়স, শারীরিক গঠন ও চিকিৎসাগত প্রয়োজন বিবেচনা করে উপযুক্ত পদ্ধতি নির্বাচন করি।', en: 'After more than 10,000 circumcisions we know one method does not suit everyone. We choose the right method for each patient’s age, build and medical needs.' } as L,
}

export const methods: Method[] = [
  {
    slug: 'alisklamp',
    name: { bn: 'অ্যালিসক্ল্যাম্প ডিভাইস খৎনা', en: 'AlisKlamp Device Circumcision' },
    nameShort: { bn: 'অ্যালিসক্ল্যাম্প', en: 'AlisKlamp' },
    tagline: { bn: 'আমাদের সর্বাধিক ব্যবহৃত ও সফলতার অন্যতম প্রধান পদ্ধতি।', en: 'Our most-used method, and a cornerstone of our success.' },
    summary: { bn: 'উন্নত তুর্কি প্রযুক্তির অ্যালিসক্ল্যাম্প ডিভাইস পদ্ধতি সাকিনা হেলথ সেন্টারের সবচেয়ে জনপ্রিয় ও বহুল ব্যবহৃত খৎনা পদ্ধতি। প্রচলিত সেলাই ও ব্যান্ডেজের প্রয়োজন হয় না, আর ওটিতে বাবা-মায়ের পাশে থাকার সুযোগ রয়েছে।', en: 'The AlisKlamp device, an advanced Turkish technology, is Sakina’s most popular method. No conventional stitches or bandage are needed, and parents can stay beside their child in the theatre.' },
    image: 'banasree-08',
    time: { bn: '৮–১২ মিনিট', en: '8–12 minutes' },
    removal: { bn: '৩ দিন পর, ১০–৩০ সেকেন্ডে ডিভাইস অপসারণ', en: 'Device off after 3 days, in 10–30 seconds' },
    recovery: { bn: 'সাধারণত ৭–১৫ দিন', en: 'Usually 7–15 days' },
    bestFor: { bn: 'নবজাতক ও শিশু', en: 'Newborns and children' },
    mostUsed: true,
    intro: [
      { bn: 'অ্যালিসক্ল্যাম্প হলো তুরস্কের একটি আধুনিক ডিভাইসনির্ভর খৎনা পদ্ধতি। বিশেষভাবে তৈরি মেডিকেল গ্রেড প্লাস্টিক ডিভাইসের মাধ্যমে অগ্রচর্মের প্রয়োজনীয় অংশ সুনির্দিষ্টভাবে অপসারণ করা হয়।', en: 'AlisKlamp is a modern device-based method from Turkey. A specially made medical-grade plastic device removes exactly the required part of the foreskin.' },
      { bn: 'সাকিনা হেলথ সেন্টারে সম্পন্ন হওয়া খৎনার একটি বড় অংশই এই পদ্ধতিতে করা হয়েছে। শিশুদের স্বাচ্ছন্দ্য, অভিভাবকদের সন্তুষ্টি এবং খৎনা-পরবর্তী পরিচর্যার সুবিধার কারণে আমাদের অভিজ্ঞতায় এটি বিশেষভাবে গ্রহণযোগ্য একটি পদ্ধতি।', en: 'A large share of Sakina’s circumcisions use this method. Children’s comfort, parents’ satisfaction and easier aftercare make it especially well received in our experience.' },
    ],
    steps: [
      { title: { bn: 'ব্যথা নিয়ন্ত্রণ ও অ্যানেস্থেসিয়া', en: 'Pain control and anaesthesia' }, text: { bn: 'প্রথমে অ্যানেস্থেটিক স্প্রে ব্যবহার করা হয়, যাতে ইনজেকশন দেওয়ার সময় অস্বস্তি কম হয়। এরপর লোকাল অ্যানেস্থেসিয়ার মাধ্যমে নির্দিষ্ট স্থান অবশ করা হয়। সাধারণত শিশুকে সম্পূর্ণ অজ্ঞান করার প্রয়োজন হয় না।', en: 'An anaesthetic spray comes first so the injection is more comfortable, then a local anaesthetic numbs the area. Full anaesthesia is usually not needed.' } },
      { title: { bn: 'সঠিক ডিভাইস নির্বাচন', en: 'Choosing the right device' }, text: { bn: 'শিশুর শারীরিক গঠন অনুযায়ী উপযুক্ত সাইজের ডিভাইস নির্বাচন করা হয়। ডিভাইসটির অগ্রভাগ খোলা থাকায় শিশু স্বাভাবিকভাবে প্রস্রাব করতে পারে।', en: 'A device of the right size is chosen for the child. Its open tip lets the child pass urine normally.' } },
      { title: { bn: 'ডিভাইস স্থাপন ও খৎনা', en: 'Fitting the device' }, text: { bn: 'বিশেষ লকিং সিস্টেমের মাধ্যমে অগ্রচর্মের প্রয়োজনীয় অংশ সুনির্দিষ্টভাবে আটকে খৎনা সম্পন্ন করা হয়। মূল প্রক্রিয়াটি সম্পন্ন হতে সাধারণত ৮–১২ মিনিট সময় লাগে।', en: 'A special locking system holds exactly the required part of the foreskin and the circumcision is completed. The main procedure usually takes 8–12 minutes.' } },
      { title: { bn: '৩ দিন পর ডিভাইস অপসারণ', en: 'Device removal after 3 days' }, text: { bn: 'নির্ধারিত চিকিৎসা প্রটোকল অনুযায়ী তিন দিন পর সেন্টারে এসে ডিভাইস খুলে নিতে হয়। উপযুক্ত ক্ষেত্রে মাত্র ১০–৩০ সেকেন্ডের মধ্যেই ডিভাইস অপসারণ করা সম্ভব।', en: 'Following our protocol, the device is removed at the centre after three days. In suitable cases this takes just 10–30 seconds.' } },
    ],
    benefits: [
      { bn: 'প্রচলিত সুঁই-সুতার সেলাইয়ের প্রয়োজন নেই', en: 'No conventional needle-and-thread stitches' },
      { bn: 'সাধারণত ব্যান্ডেজের প্রয়োজন হয় না', en: 'Usually no bandage' },
      { bn: 'রক্তপাতের ঝুঁকি কম', en: 'Lower risk of bleeding' },
      { bn: 'সাধারণত সম্পূর্ণ অজ্ঞান করার প্রয়োজন হয় না', en: 'Full anaesthesia usually not needed' },
      { bn: 'দীর্ঘ সময় বেড রেস্টের প্রয়োজন হয় না', en: 'No long bed rest' },
      { bn: 'খৎনার পর স্বাভাবিকভাবে হাঁটাচলা ও প্যান্ট পরার সুযোগ', en: 'Walk and wear trousers normally afterwards' },
      { bn: 'চিকিৎসকের নির্দেশনা অনুযায়ী গোসল ও হালকা খেলাধুলা', en: 'Bathing and light play as the doctor advises' },
      { bn: 'ওটিতে বাবা-মায়ের পাশে থাকার সুযোগ', en: 'Parents can stay in the theatre' },
      { bn: 'খৎনা-পরবর্তী তুলনামূলক সহজ পরিচর্যা', en: 'Simpler aftercare' },
      { bn: 'তিন দিন পর ডিভাইস অপসারণ', en: 'Device removed after three days' },
    ],
    aftercare: [
      { bn: 'খৎনার পর প্রথম তিন দিন চিকিৎসকের নির্দেশনা অনুযায়ী নিয়মিত গোসল ও পরিচ্ছন্নতা বজায় রাখতে হবে। এটি ডিভাইস অপসারণের সময় অস্বস্তি কমাতেও সহায়তা করে।', en: 'For the first three days, bathe regularly and keep clean as the doctor advises. This also makes removing the device more comfortable.' },
      { bn: 'সাধারণত ৭–১৫ দিনের মধ্যে ক্ষত অনেকটাই সেরে আসে। তবে শারীরিক গঠন ও নিরাময়ক্ষমতা অনুযায়ী ২১ দিন বা তারও বেশি সময় লাগতে পারে। অনেক শিশু ৭–৮ দিনের মধ্যেই স্কুলে ফিরে যেতে সক্ষম হয়।', en: 'The wound is usually largely healed within 7–15 days, though depending on the child it can take 21 days or more. Many children are back at school within 7–8 days.' },
    ],
  },
  {
    slug: 'zsr',
    name: { bn: 'জেডএসআর স্ট্যাপলার খৎনা', en: 'ZSR Stapler Circumcision' },
    nameShort: { bn: 'জেডএসআর', en: 'ZSR' },
    tagline: { bn: 'আধুনিক স্ট্যাপলার প্রযুক্তিতে দ্রুত ও সুনির্দিষ্ট খৎনা।', en: 'Fast, precise circumcision with modern stapler technology.' },
    summary: { bn: 'জেডএসআর একটি আধুনিক সার্জিক্যাল ডিভাইসনির্ভর খৎনা পদ্ধতি। বিশেষ স্ট্যাপলার প্রযুক্তির মাধ্যমে একই সঙ্গে অগ্রচর্ম অপসারণ ও ক্ষতস্থানের প্রান্ত সংযুক্ত করা হয়।', en: 'ZSR is a modern surgical-device method. A special stapler removes the foreskin and joins the wound edges at the same time.' },
    image: 'banasree-10',
    time: { bn: '৫–১০ মিনিট', en: '5–10 minutes' },
    removal: { bn: 'স্ট্যাপল সাধারণত ৭–২১ দিনে ঝরে যায়', en: 'Staples usually fall away in 7–21 days' },
    recovery: { bn: '১–২ দিনে হালকা কাজকর্মে ফেরা', en: 'Light daily activity in 1–2 days' },
    bestFor: { bn: 'উপযুক্ত শিশু, কিশোর ও প্রাপ্তবয়স্ক', en: 'Suitable children, teenagers and adults' },
    intro: [
      { bn: 'জেডএসআর আধুনিক খৎনা প্রযুক্তির অন্যতম একটি পদ্ধতি। এতে বিশেষভাবে তৈরি একবার ব্যবহারযোগ্য (Disposable) সার্জিক্যাল ডিভাইস ব্যবহার করা হয়।', en: 'ZSR is one of the modern circumcision technologies. It uses a specially made single-use (disposable) surgical device.' },
      { bn: 'ডিভাইসটি একই সঙ্গে অগ্রচর্ম অপসারণ এবং ক্ষতস্থানের প্রান্তগুলো ছোট সার্জিক্যাল স্ট্যাপলের মাধ্যমে সংযুক্ত করে। ফলে প্রচলিত সুঁই-সুতার সেলাইয়ের প্রয়োজন হয় না। স্বল্প সময়ে খৎনা, রক্তপাত নিয়ন্ত্রণ এবং উন্নত কসমেটিক ফিনিশিংয়ের জন্য এই পদ্ধতি বিশেষভাবে উপযোগী হতে পারে।', en: 'The device removes the foreskin and joins the wound edges with small surgical staples in one step, so no needle-and-thread stitches are needed. It suits cases where a quick procedure, bleeding control and a neat cosmetic finish matter.' },
    ],
    steps: [
      { title: { bn: 'উপযোগিতা যাচাই', en: 'Suitability check' }, text: { bn: 'সাকিনার অভিজ্ঞ স্পেশালিস্টরা রোগীর উপযোগিতা যাচাই করে এই পদ্ধতি নির্বাচন করেন।', en: 'Sakina’s specialists first check that the method suits the patient.' } },
      { title: { bn: 'ব্যথা নিয়ন্ত্রণ', en: 'Pain control' }, text: { bn: 'উপযুক্ত অ্যানেস্থেসিয়ার মাধ্যমে নির্দিষ্ট স্থান অবশ করা হয়।', en: 'The area is numbed with suitable anaesthesia.' } },
      { title: { bn: 'দ্রুত ও সুনির্দিষ্ট প্রক্রিয়া', en: 'Fast, precise procedure' }, text: { bn: 'আধুনিক যান্ত্রিক প্রযুক্তির মাধ্যমে সাধারণত ৫–১০ মিনিটের মধ্যে মূল খৎনা প্রক্রিয়া সম্পন্ন করা সম্ভব।', en: 'With modern mechanical technology the main procedure is usually done in 5–10 minutes.' } },
      { title: { bn: 'ফলোআপ', en: 'Follow-up' }, text: { bn: 'নির্ধারিত সময়ে ফলোআপ; কোনো স্ট্যাপল আটকে থাকলে চিকিৎসকের মাধ্যমে অপসারণ।', en: 'Scheduled follow-up; any staple that stays in place is removed by the doctor.' } },
    ],
    benefits: [
      { bn: 'সাধারণত ৫–১০ মিনিটে মূল প্রক্রিয়া সম্পন্ন', en: 'Main procedure usually in 5–10 minutes' },
      { bn: 'রক্তপাত নিয়ন্ত্রণে সহায়তা করে', en: 'Helps control bleeding' },
      { bn: 'সুনির্দিষ্ট ও সুষম কাটিং', en: 'Precise, even cut' },
      { bn: 'প্রচলিত সুঁই-সুতার সেলাইয়ের প্রয়োজন নেই', en: 'No needle-and-thread stitches' },
      { bn: 'উন্নত কসমেটিক ফিনিশিং', en: 'Neat cosmetic finish' },
      { bn: 'অনেকেই ১–২ দিনের মধ্যে হালকা দৈনন্দিন কাজে ফেরেন', en: 'Many return to light daily activity in 1–2 days' },
      { bn: 'শিশুদের ক্ষেত্রে ওটিতে বাবা-মায়ের পাশে থাকার সুযোগ', en: 'Parents can stay in the theatre with children' },
    ],
    aftercare: [
      { bn: 'চিকিৎসকের পরামর্শ অনুযায়ী ওষুধ সেবন, ক্ষতস্থানের পরিচ্ছন্নতা বজায় রাখা এবং নির্ধারিত সময়ে ফলোআপ সম্পন্ন করতে হবে।', en: 'Take medicines as prescribed, keep the wound clean and attend scheduled follow-ups.' },
      { bn: 'নিরাময়ের সঙ্গে সার্জিক্যাল স্ট্যাপলগুলো ধীরে ধীরে আলগা হয়ে ঝরে যেতে পারে। কোনো স্ট্যাপল আটকে থাকলে চিকিৎসকের মাধ্যমে অপসারণ করতে হবে।', en: 'As the wound heals the staples gradually loosen and fall away. Any staple that stays should be removed by the doctor.' },
    ],
  },
  {
    slug: 'stapler',
    name: { bn: 'স্ট্যাপলার অ্যানাস্টোম্যাট খৎনা', en: 'Stapler Anastomat Circumcision' },
    nameShort: { bn: 'স্ট্যাপলার অ্যানাস্টোম্যাট', en: 'Anastomat' },
    tagline: { bn: 'বিশেষায়িত সার্জিক্যাল প্রযুক্তিতে কিশোর ও প্রাপ্তবয়স্কদের জন্য আধুনিক খৎনা সেবা।', en: 'Modern circumcision for teenagers and adults, with specialised surgical technology.' },
    summary: { bn: 'স্ট্যাপলার অ্যানাস্টোম্যাট একটি আধুনিক সার্জিক্যাল ডিভাইসনির্ভর খৎনা পদ্ধতি, যা বিশেষ করে উপযুক্ত কিশোর ও প্রাপ্তবয়স্কদের ক্ষেত্রে বিবেচনা করা হয়।', en: 'The Stapler Anastomat is a modern surgical-device method, considered especially for suitable teenagers and adults.' },
    image: 'shonir-akhra-05',
    time: { bn: '১৫–২০ মিনিট', en: '15–20 minutes' },
    removal: { bn: 'স্ট্যাপল সাধারণত ৭–২১ দিনে ঝরে যায়', en: 'Staples usually fall away in 7–21 days' },
    recovery: { bn: 'চিকিৎসকের নির্দেশনা অনুযায়ী', en: 'As the doctor advises' },
    bestFor: { bn: 'উপযুক্ত কিশোর ও প্রাপ্তবয়স্ক', en: 'Suitable teenagers and adults' },
    intro: [
      { bn: 'আধুনিক অ্যানেস্থেসিয়া, সুনির্দিষ্ট কাটিং, রক্তপাত নিয়ন্ত্রণ এবং উন্নত কসমেটিক ফিনিশিংয়ের সমন্বয়ে অভিজ্ঞ স্পেশালিস্টের তত্ত্বাবধানে এই পদ্ধতিতে খৎনা সম্পন্ন করা হয়।', en: 'Modern anaesthesia, a precise cut, bleeding control and a neat cosmetic finish come together under an experienced specialist.' },
      { bn: 'স্ট্যাপলার অ্যানাস্টোম্যাটের কার্যপ্রণালি জেডএসআর পদ্ধতির সঙ্গে অনেকটাই সামঞ্জস্যপূর্ণ। রোগীর বয়স, শারীরিক গঠন ও চিকিৎসাগত অবস্থা মূল্যায়ন করে আমাদের স্পেশালিস্টরা উপযুক্ত ডিভাইস নির্বাচন করেন। এই ডিভাইস ব্যবহারে বিশেষ দক্ষতা ও অভিজ্ঞতা প্রয়োজন।', en: 'It works much like ZSR. Our specialists choose the device after assessing the patient’s age, build and medical condition. This device calls for particular skill and experience.' },
    ],
    steps: [
      { title: { bn: 'মূল্যায়ন ও ডিভাইস নির্বাচন', en: 'Assessment and device choice' }, text: { bn: 'বয়স, শারীরিক গঠন ও চিকিৎসাগত অবস্থা মূল্যায়ন করে উপযুক্ত ডিভাইস নির্বাচন।', en: 'The right device is chosen after assessing age, build and medical condition.' } },
      { title: { bn: 'আধুনিক ব্যথা নিয়ন্ত্রণ', en: 'Modern pain control' }, text: { bn: 'উপযুক্ত অ্যানেস্থেসিয়ার মাধ্যমে খৎনার সময় ব্যথা ও অস্বস্তি কমিয়ে রাখা হয়।', en: 'Suitable anaesthesia keeps pain and discomfort low during the procedure.' } },
      { title: { bn: 'সুনির্দিষ্ট কাটিং ও স্ট্যাপলিং', en: 'Precise cut and stapling' }, text: { bn: 'সাধারণত ১৫–২০ মিনিটের মধ্যে মূল খৎনা প্রক্রিয়া সম্পন্ন হয়।', en: 'The main procedure is usually completed in 15–20 minutes.' } },
      { title: { bn: 'পরবর্তী পরিচর্যা', en: 'Aftercare' }, text: { bn: 'অভিজ্ঞ স্পেশালিস্টের তত্ত্বাবধানে পরবর্তী পরিচর্যা ও ফলোআপ।', en: 'Aftercare and follow-up under an experienced specialist.' } },
    ],
    benefits: [
      { bn: 'সাধারণত ১৫–২০ মিনিটে মূল প্রক্রিয়া সম্পন্ন', en: 'Main procedure usually in 15–20 minutes' },
      { bn: 'আধুনিক অ্যানেস্থেসিয়ার মাধ্যমে ব্যথা নিয়ন্ত্রণ', en: 'Pain control with modern anaesthesia' },
      { bn: 'সুনির্দিষ্ট ও সুষম কাটিং', en: 'Precise, even cut' },
      { bn: 'রক্তপাত নিয়ন্ত্রণে আধুনিক প্রযুক্তি', en: 'Modern bleeding control' },
      { bn: 'উন্নত কসমেটিক ফিনিশিং', en: 'Neat cosmetic finish' },
      { bn: 'অভিজ্ঞ স্পেশালিস্টের তত্ত্বাবধান ও পরবর্তী পরিচর্যা', en: 'Specialist supervision and aftercare' },
    ],
    aftercare: [
      { bn: 'চিকিৎসকের পরামর্শ অনুযায়ী ওষুধ সেবন, পরিচ্ছন্নতা বজায় রাখা এবং নির্ধারিত সময়ে ফলোআপ।', en: 'Medicines as prescribed, good hygiene and scheduled follow-ups.' },
      { bn: 'সার্জিক্যাল স্ট্যাপলগুলো সাধারণত ৭–২১ দিনের মধ্যে ধীরে ধীরে আলগা হতে পারে; কোনো স্ট্যাপল আটকে থাকলে চিকিৎসকের পরামর্শ নিতে হবে।', en: 'Staples usually loosen over 7–21 days; see the doctor if any stay in place.' },
    ],
  },
]

export const whichMethod = {
  title: { bn: 'কোন পদ্ধতিটি আপনার জন্য উপযুক্ত?', en: 'Which method is right for you?' } as L,
  body: [
    { bn: 'সাকিনা হেলথ সেন্টার কোনো একটি নির্দিষ্ট খৎনা পদ্ধতির মধ্যে সীমাবদ্ধ নয়। অ্যালিসক্ল্যাম্প, জেডএসআর এবং স্ট্যাপলার অ্যানাস্টোম্যাট—তিনটি আধুনিক পদ্ধতিতেই আমাদের দক্ষতা ও অভিজ্ঞতা রয়েছে।', en: 'Sakina is not tied to any one method. We are skilled and experienced in all three: AlisKlamp, ZSR and the Stapler Anastomat.' },
    { bn: 'তবে আমরা বিশ্বাস করি, সবচেয়ে আধুনিক কিংবা সবচেয়ে ব্যয়বহুল পদ্ধতিই সবার জন্য সেরা পদ্ধতি নয়। রোগীর জন্য যেটি সবচেয়ে উপযুক্ত, সেটিই তার জন্য সেরা পদ্ধতি। তাই খৎনার আগে আমাদের স্পেশালিস্টের সঙ্গে পরামর্শ করে উপযুক্ত পদ্ধতি নির্বাচন করার সুযোগ রয়েছে।', en: 'We believe the newest or most expensive method is not the best for everyone. The best method is the one that suits the patient, so you can consult our specialist to choose it before the procedure.' },
  ] as L[],
}

// Before the procedure (from the call-centre deck and clinic guidance).
export const preparation: L[] = [
  { bn: 'বয়স, ওজন ও শাখা জানিয়ে আগে থেকে অ্যাপয়েন্টমেন্ট নিন', en: 'Book ahead with your child’s age, weight and preferred branch' },
  { bn: 'চাইলে আগে এসে সেন্টার ও পরিবেশ দেখে যেতে পারেন', en: 'You are welcome to visit the centre beforehand' },
  { bn: 'শিশুকে গোসল করিয়ে ঢিলেঢালা পোশাকে আনুন', en: 'Bathe your child and dress him in loose clothes' },
  { bn: 'কোনো অসুখ, অ্যালার্জি বা নিয়মিত ওষুধ থাকলে আগেই জানান', en: 'Tell us in advance about any illness, allergy or regular medicine' },
  { bn: 'প্রিয় খেলনা বা মোবাইলে কার্টুন রাখুন; ওটিতে বাবা-মা পাশে থাকতে পারবেন', en: 'Bring a favourite toy or cartoons on a phone; parents can stay in the theatre' },
]

// Included with the procedure (as described by the clinic). CONFIRM: package contents and prices before publishing prices.
export const included: L[] = [
  { bn: 'খৎনার আগে স্পেশালিস্টের পরামর্শ ও পদ্ধতি নির্বাচন', en: 'Specialist consultation and method selection beforehand' },
  { bn: 'অরিজিনাল তুর্কি ডিভাইস (অফিসিয়াল ইমপোর্টার থেকে)', en: 'Original Turkish device from the official importer' },
  { bn: 'অ্যানেস্থেটিক স্প্রে ও লোকাল অ্যানেস্থেসিয়া', en: 'Anaesthetic spray and local anaesthesia' },
  { bn: 'শিশুবান্ধব ওটি, বাবা-মায়ের পাশে থাকার সুযোগ', en: 'Child-friendly theatre with a parent beside the child' },
  { bn: 'নির্ধারিত সময়ে ডিভাইস অপসারণ ও ফলোআপ', en: 'Device removal and follow-up on schedule' },
  { bn: 'খৎনার পর এক মাস পর্যন্ত কেয়ার সার্ভিস', en: 'Care service for up to a month afterwards' },
]

// Recovery period: what is normal, and when to call the doctor.
export const recovery = {
  title: { bn: 'খৎনা-পরবর্তী রিকভারি ও ক্লিনিক্যাল পর্যবেক্ষণ', en: 'Recovery and clinical follow-up' } as L,
  lead: { bn: 'খৎনা সম্পন্ন করার মধ্য দিয়েই আমাদের দায়িত্ব শেষ হয় না। রোগীর সুস্থ হয়ে ওঠার পুরো সময়জুড়ে সঠিক পরামর্শ, পরিচর্যা ও ফলোআপকে আমরা সমান গুরুত্ব দিয়ে থাকি।', en: 'Our responsibility does not end with the procedure. Advice, care and follow-up matter just as much throughout recovery.' } as L,
  signs: [
    { icon: 'drop', title: { bn: 'এডমা বা ফোলাভাব', en: 'Swelling (oedema)' }, text: { bn: 'প্রথম কয়েক দিন সামান্য ফোলাভাব বা লালচে ভাব দেখা দিতে পারে। এটি স্বাভাবিক নিরাময় প্রক্রিয়ার অংশ হতে পারে এবং সাধারণত ১–২ সপ্তাহের মধ্যে ধীরে ধীরে কমে আসে।', en: 'Mild swelling or redness in the first few days can be part of normal healing and usually settles over 1–2 weeks.' } },
      { icon: 'leaf', title: { bn: 'হলুদাভ বা সাদাটে আবরণ', en: 'Yellowish layer (fibrin)' }, text: { bn: 'ক্ষতস্থানে পাতলা হলুদাভ বা সাদাটে আবরণ দেখা যেতে পারে। এটি ফিব্রিন নামক প্রোটিনের স্তর, যা প্রাকৃতিক নিরাময়ের অংশ। চিকিৎসকের পরামর্শ ছাড়া এটি ঘষে বা টেনে পরিষ্কার করবেন না।', en: 'A thin yellowish or whitish layer may form. It is fibrin, part of natural healing. Do not rub or peel it off without the doctor’s advice.' } },
    { icon: 'sparkle', title: { bn: 'স্ট্যাপল ঝরে পড়া', en: 'Staples falling away' }, text: { bn: 'জেডএসআর ও স্ট্যাপলার পদ্ধতিতে ব্যবহৃত ছোট স্ট্যাপলগুলো সাধারণত ৭–২১ দিনের মধ্যে আলগা হতে পারে। কোনো স্ট্যাপল আটকে থাকলে চিকিৎসকের পরামর্শ নিন।', en: 'The small staples used in ZSR and stapler methods usually loosen in 7–21 days. See the doctor if one stays in place.' } },
    { icon: 'heart', title: { bn: 'ওষুধ ও নিয়মিত পরিচর্যা', en: 'Medicines and daily care' }, text: { bn: 'দ্রুত নিরাময় ও অস্বস্তি কমানোর জন্য চিকিৎসকের পরামর্শ অনুযায়ী ওষুধ সেবন এবং পরিচ্ছন্নতা বজায় রাখুন।', en: 'Take medicines as advised and keep things clean to heal faster and stay comfortable.' } },
    { icon: 'calendar', title: { bn: 'নিয়মিত ফলোআপ', en: 'Regular follow-up' }, text: { bn: 'নির্ধারিত সময়ে ফলোআপের মাধ্যমে নিরাময় প্রক্রিয়া পর্যবেক্ষণ করা হয়।', en: 'Scheduled follow-ups let us check that healing is on track.' } },
  ],
  careList: [
    { bn: 'চিকিৎসকের নির্দেশনা অনুযায়ী ওষুধ সেবন', en: 'Medicines as the doctor directs' },
    { bn: 'পদ্ধতি অনুযায়ী নিয়মিত গোসল ও পরিচ্ছন্নতা', en: 'Regular bathing and hygiene, as suited to the method' },
    { bn: 'নির্ধারিত সময়ে ডিভাইস অপসারণ', en: 'Device removal on schedule' },
    { bn: 'চিকিৎসকের পরামর্শ অনুযায়ী নিয়মিত ফলোআপ', en: 'Follow-ups as advised' },
    { bn: 'সম্পূর্ণ সুস্থ না হওয়া পর্যন্ত সাইকেল চালানো ও ক্ষতস্থানে চাপ পড়ে এমন কাজ থেকে বিরত থাকা', en: 'No cycling or pressure on the area until fully healed' },
  ] as L[],
  redFlags: { bn: 'অস্বাভাবিক রক্তপাত, তীব্র ব্যথা, জ্বর, দুর্গন্ধযুক্ত ক্ষরণ, ক্রমবর্ধমান ফোলাভাব কিংবা প্রস্রাবে সমস্যা হলে দ্রুত চিকিৎসকের সঙ্গে যোগাযোগ করুন।', en: 'Contact the doctor promptly for unusual bleeding, severe pain, fever, foul-smelling discharge, increasing swelling or trouble passing urine.' } as L,
}
