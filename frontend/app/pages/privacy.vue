<script setup lang="ts">
// Draft text for the design. CONFIRM: the clinic's legal adviser should review before launch.
const t = useT()
useHead({ title: () => t('গোপনীয়তা নীতি', 'Privacy Policy') })
const sections = [
  { h: { bn: 'আমরা কী তথ্য সংগ্রহ করি', en: 'What we collect' }, p: { bn: 'অ্যাপয়েন্টমেন্ট ও পরামর্শের জন্য আপনি যে তথ্য দেন: শিশুর নাম, বয়স ও ওজন, অভিভাবকের নাম ও মোবাইল নম্বর, পছন্দের শাখা, ডাক্তার, তারিখ ও সময়, এবং আপনি যা জানাতে চান।', en: 'The details you give us for appointments and advice: your child’s name, age and weight; the parent’s name and mobile number; preferred branch, doctor, date and time; and anything else you choose to tell us.' } },
  { h: { bn: 'তথ্য কীভাবে ব্যবহার হয়', en: 'How we use it' }, p: { bn: 'শুধু অ্যাপয়েন্টমেন্ট নিশ্চিত করা, চিকিৎসাসেবা প্রদান, খৎনা-পরবর্তী ফলোআপ এবং প্রয়োজনীয় স্বাস্থ্য পরামর্শের জন্য।', en: 'Only to confirm appointments, provide care, follow up after the procedure and give health advice.' } },
  { h: { bn: 'তথ্যের সুরক্ষা', en: 'Keeping it safe' }, p: { bn: 'আপনার তথ্য সুরক্ষিত সার্ভারে সংরক্ষিত থাকে এবং শুধু অনুমোদিত কর্মীরা দেখতে পারেন। আমরা কারো কাছে তথ্য বিক্রি বা শেয়ার করি না।', en: 'Your details are kept on secure servers and only authorised staff can see them. We never sell or share them.' } },
  { h: { bn: 'ছবি ও ভিডিও', en: 'Photos and videos' }, p: { bn: 'অভিভাবকের লিখিত অনুমতি ছাড়া কোনো শিশুর ছবি বা ভিডিও প্রকাশ করা হয় না।', en: 'We never publish a child’s photo or video without the parent’s written consent.' } },
  { h: { bn: 'যোগাযোগ', en: 'Contact' }, p: { bn: 'তথ্য সংশোধন বা মুছে ফেলতে চাইলে info@sakinahealthcenter.com ঠিকানায় লিখুন বা আইপি হটলাইন ০৯৬৩৯-৯৩৯৩৯০ নম্বরে কল করুন।', en: 'To correct or delete your details, write to info@sakinahealthcenter.com or call the IP hotline, 09639-939390.' } },
]
</script>

<template>
  <LegalPage :title="t('গোপনীয়তা নীতি', 'Privacy Policy')" :updated="t('সর্বশেষ হালনাগাদ: ডিসেম্বর ২০২৬', 'Last updated: December 2026')" :sections="sections" />
</template>
