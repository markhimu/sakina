<script setup lang="ts">
import { gsap } from 'gsap'

// Free consultation / general message. Hands off to WhatsApp until the API exists.
const props = withDefaults(defineProps<{ kind?: 'consult' | 'contact' }>(), { kind: 'consult' })
const form = reactive({ name: '', mobile: '', age: '', time: '', question: '', website: '' })
const errors = reactive<Record<string, string>>({})
const sent = ref(false)
const box = ref<HTMLElement>()

const times = computed(() => [
  { v: 'morning', l: 'সকাল (10টা–1টা)' },
  { v: 'afternoon', l: 'দুপুর (1টা–5টা)' },
  { v: 'evening', l: 'সন্ধ্যা (5টা–9টা)' },
])

const submit = async () => {
  if (form.website) return
  for (const k of Object.keys(errors)) delete errors[k]
  if (!form.name.trim()) errors.name = 'আপনার নাম লিখুন'
  if (!bdMobile.test(normaliseDigits(form.mobile))) errors.mobile = 'সঠিক মোবাইল নম্বর দিন'
  if (props.kind === 'contact' && !form.question.trim()) errors.question = 'আপনার মেসেজ লিখুন'
  if (Object.keys(errors).length) {
    await nextTick()
    box.value?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
    return
  }
  const time = times.value.find((x) => x.v === form.time)
  window.open(whatsappLink('8801973932390', [
    props.kind === 'consult' ? 'সাকিনা হেলথ সেন্টার — Free Consultation' : 'সাকিনা হেলথ সেন্টার — মেসেজ',
    `নাম: ${form.name}`,
    `মোবাইল: ${form.mobile}`,
    form.age && `বাবুর বয়স: ${form.age}`,
    time && `কল করার সময়: ${time.l}`,
    form.question && `প্রশ্ন: ${form.question}`,
  ]), '_blank', 'noopener')
  sent.value = true
  await nextTick()
  gsap.from(box.value!.querySelectorAll('[data-done]'), { y: 24, opacity: 0, stagger: 0.08, duration: 0.8, ease: 'expo.out' })
}
</script>

<template>
  <div ref="box">
    <div v-if="sent" class="py-10 text-center">
      <span data-done class="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-mint text-teal"><AppIcon name="check" :size="38" /></span>
      <h3 data-done class="mt-5 text-[26px]">ধন্যবাদ!</h3>
      <p data-done class="mx-auto mt-2 max-w-sm">WhatsApp-এ মেসেজটি পাঠান। আমাদের টিম আপনার পছন্দের সময়ে কল করবে।</p>
      <button data-done type="button" class="btn-line mt-6" @click="sent = false">আবার লিখুন</button>
    </div>
    <form v-else novalidate class="grid gap-4 sm:grid-cols-2" @submit.prevent="submit">
      <div class="hidden" aria-hidden="true"><input v-model="form.website" tabindex="-1" autocomplete="off"></div>
      <div>
        <label class="label" :for="`cf-name-${kind}`">আপনার নাম *</label>
        <input :id="`cf-name-${kind}`" v-model="form.name" class="field" autocomplete="name" :aria-invalid="!!errors.name">
        <p v-if="errors.name" class="mt-1 text-[13px] text-red-600">{{ errors.name }}</p>
      </div>
      <div>
        <label class="label" :for="`cf-mobile-${kind}`">মোবাইল নম্বর *</label>
        <input :id="`cf-mobile-${kind}`" v-model="form.mobile" class="field" type="tel" inputmode="tel" placeholder="01XXXXXXXXX" autocomplete="tel" :aria-invalid="!!errors.mobile">
        <p v-if="errors.mobile" class="mt-1 text-[13px] text-red-600">{{ errors.mobile }}</p>
      </div>
      <div v-if="kind === 'consult'">
        <label class="label" for="cf-age">বাবুর বয়স</label>
        <input id="cf-age" v-model="form.age" class="field" placeholder="যেমন: 2 মাস">
      </div>
      <div v-if="kind === 'consult'">
        <label class="label" for="cf-time">কখন কল করলে ভালো?</label>
        <select id="cf-time" v-model="form.time" class="field appearance-none">
          <option value="">যেকোনো সময়</option>
          <option v-for="x in times" :key="x.v" :value="x.v">{{ x.l }}</option>
        </select>
      </div>
      <div class="sm:col-span-2">
        <label class="label" :for="`cf-q-${kind}`">{{ kind === 'consult' ? 'আপনার প্রশ্ন' : 'মেসেজ' }}{{ kind === 'contact' ? ' *' : '' }}</label>
        <textarea :id="`cf-q-${kind}`" v-model="form.question" rows="4" class="field resize-none" :aria-invalid="!!errors.question" placeholder="যা জানতে চান লিখুন" />
        <p v-if="errors.question" class="mt-1 text-[13px] text-red-600">{{ errors.question }}</p>
      </div>
      <div class="sm:col-span-2">
        <button v-magnetic="0.15" type="submit" class="btn-teal w-full !py-4">
          <AppIcon name="whatsapp" :size="20" /> {{ kind === 'consult' ? 'Request Free Consultation' : 'Send Message' }}
        </button>
      </div>
    </form>
  </div>
</template>
