<script setup lang="ts">
// Draft text for the design. CONFIRM: the client's lawyer should review before launch.
useHead({ title: () => 'Privacy Policy' })
const sections = [
  { h: 'আমরা কী তথ্য সংগ্রহ করি', p: 'Appointment ও পরামর্শের জন্য আপনি যে তথ্য দেন: শিশুর নাম, বয়স, ওজন, জন্মতারিখ, অভিভাবকের নাম ও মোবাইল নম্বর এবং পছন্দের শাখা।' },
  { h: 'তথ্য কীভাবে ব্যবহার হয়', p: 'শুধু Appointment নিশ্চিত করা, খৎনা-পরবর্তী Follow-up (3, 7 ও 10 দিনে) এবং প্রয়োজনীয় স্বাস্থ্য পরামর্শ দেওয়ার জন্য।' },
  { h: 'তথ্যের সুরক্ষা', p: 'আপনার তথ্য নিরাপদ সার্ভারে সংরক্ষিত থাকে এবং শুধু অনুমোদিত কর্মীরা দেখতে পারেন। আমরা কারো কাছে তথ্য বিক্রি বা শেয়ার করি না।' },
  { h: 'ছবি ও ভিডিও', p: 'অভিভাবকের লিখিত অনুমতি ছাড়া কোনো শিশুর ছবি বা ভিডিও প্রকাশ করা হয় না।' },
  { h: 'যোগাযোগ', p: 'তথ্য সংশোধন বা মুছে ফেলতে চাইলে info@sakinahealthcenter.com ঠিকানায় লিখুন বা 01973-932390 নম্বরে কল করুন।' },
]
</script>

<template>
  <LegalPage title="Privacy Policy" updated="সর্বশেষ হালনাগাদ: ডিসেম্বর 2026" :sections="sections" />
</template>
