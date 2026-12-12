<script setup lang="ts">
// Draft text for the design. CONFIRM: the client's lawyer should review before launch.
useHead({ title: () => 'Terms & Conditions' })
const sections = [
  { h: 'Appointment', p: 'ওয়েবসাইট বা WhatsApp-এ পাঠানো অনুরোধ আমাদের টিম ফোনে নিশ্চিত করার পরই Appointment চূড়ান্ত হয়।' },
  { h: 'Method নির্বাচন', p: 'শিশুর বয়স, ওজন ও শারীরিক অবস্থা দেখে ডাক্তার চূড়ান্ত Method ঠিক করেন। প্রয়োজনে Method পরিবর্তন হতে পারে।' },
  { h: 'অভিভাবকের সম্মতি', p: 'অপ্রাপ্তবয়স্কের খৎনার আগে অভিভাবকের লিখিত সম্মতি প্রয়োজন।' },
  { h: 'ওয়েবসাইটের তথ্য', p: 'ওয়েবসাইটের লেখা সাধারণ ধারণা দেওয়ার জন্য। নির্দিষ্ট চিকিৎসা পরামর্শের জন্য আমাদের ডাক্তারের সাথে কথা বলুন।' },
]
</script>

<template>
  <LegalPage title="Terms & Conditions" updated="সর্বশেষ হালনাগাদ: ডিসেম্বর 2026" :sections="sections" />
</template>
