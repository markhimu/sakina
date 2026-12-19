<script setup lang="ts">
// Draft text for the design. CONFIRM: the clinic's legal adviser should review before launch.
const t = useT()
useHead({ title: () => t('শর্তাবলি', 'Terms & Conditions') })
const sections = [
  { h: { bn: 'অ্যাপয়েন্টমেন্ট রিকোয়েস্ট ও কনফার্মেশন', en: 'Requests and confirmation' }, p: { bn: 'ওয়েবসাইট বা হোয়াটসঅ্যাপে পাঠানো অনুরোধ একটি রিকোয়েস্ট মাত্র। আমাদের টিম ফোনে সময় নিশ্চিত করে SMS বা হোয়াটসঅ্যাপে কনফার্মেশন পাঠানোর পরই অ্যাপয়েন্টমেন্ট চূড়ান্ত হয়।', en: 'A request sent through the website or WhatsApp is only a request. It becomes an appointment once our team confirms the time by phone and sends a confirmation by SMS or WhatsApp.' } },
  { h: { bn: 'পদ্ধতি নির্বাচন', en: 'Choice of method' }, p: { bn: 'রোগীর বয়স, শারীরিক গঠন ও চিকিৎসাগত অবস্থা দেখে স্পেশালিস্ট চূড়ান্ত পদ্ধতি ঠিক করেন; প্রয়োজনে তা পরিবর্তন হতে পারে।', en: 'The specialist makes the final choice of method based on age, build and medical condition, and may change it if needed.' } },
  { h: { bn: 'অভিভাবকের সম্মতি', en: 'Parental consent' }, p: { bn: 'অপ্রাপ্তবয়স্কের খৎনার আগে অভিভাবকের সম্মতি প্রয়োজন।', en: 'A parent or guardian’s consent is required before a minor’s procedure.' } },
  { h: { bn: 'ওয়েবসাইটের তথ্য', en: 'Website information' }, p: { bn: 'ওয়েবসাইটের লেখা সাধারণ তথ্যের জন্য। আপনার সন্তানের জন্য নির্দিষ্ট চিকিৎসা পরামর্শ নিতে আমাদের চিকিৎসকের সাথে কথা বলুন।', en: 'Website content is general information. For medical advice about your child, speak to our doctors.' } },
]
</script>

<template>
  <LegalPage :title="t('শর্তাবলি', 'Terms & Conditions')" :updated="t('সর্বশেষ হালনাগাদ: ডিসেম্বর ২০২৬', 'Last updated: December 2026')" :sections="sections" />
</template>
