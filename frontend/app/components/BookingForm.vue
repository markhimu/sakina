<script setup lang="ts">
import { gsap } from 'gsap'
import { branches, methods } from '~/data/site'

const props = withDefaults(defineProps<{ compact?: boolean; branch?: string; method?: string }>(), { compact: false, branch: '', method: '' })
const route = useRoute()

const form = reactive({
  child: '', guardian: '', mobile: '', age: '', weight: '', dob: '',
  branch: props.branch, method: props.method, date: '', note: '', website: '',
})
const errors = reactive<Record<string, string>>({})
const sent = ref(false)
const box = ref<HTMLElement>()

// /book?branch=mirpur or ?method=zsr preselects. On the static build the query arrives after hydration.
watch(() => route.query, (q) => {
  if (typeof q.branch === 'string' && branches.some((b) => b.slug === q.branch)) form.branch = q.branch
  if (typeof q.method === 'string' && methods.some((m) => m.slug === q.method)) form.method = q.method
}, { immediate: true })

const validate = () => {
  for (const k of Object.keys(errors)) delete errors[k]
  if (!form.child.trim()) errors.child = 'বাবুর নাম লিখুন'
  if (!bdMobile.test(normaliseDigits(form.mobile))) errors.mobile = 'সঠিক মোবাইল নম্বর দিন (01XXXXXXXXX)'
  if (!form.age.trim()) errors.age = 'বয়স লিখুন'
  if (!form.branch) errors.branch = 'একটি শাখা বেছে নিন'
  return Object.keys(errors).length === 0
}

const submit = async () => {
  if (form.website) return // honeypot
  if (!validate()) {
    await nextTick()
    box.value?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
    return
  }
  const b = branches.find((x) => x.slug === form.branch)
  const m = methods.find((x) => x.slug === form.method)
  const url = whatsappLink('8801973932390', [
    'সাকিনা হেলথ সেন্টার — Appointment',
    `বাবুর নাম: ${form.child}`,
    form.guardian && `অভিভাবক: ${form.guardian}`,
    `মোবাইল: ${form.mobile}`,
    `বয়স: ${form.age}`,
    form.weight && `ওজন: ${form.weight}`,
    form.dob && `জন্মতারিখ: ${form.dob}`,
    b && `শাখা: ${b.name}`,
    m && `Method: ${m.name}`,
    form.date && `পছন্দের তারিখ: ${form.date}`,
    form.note && `নোট: ${form.note}`,
  ])
  window.open(url, '_blank', 'noopener')
  sent.value = true
  await nextTick()
  const check = box.value?.querySelector('[data-check]') as SVGPathElement | null
  if (check) {
    const len = check.getTotalLength()
    gsap.fromTo(check, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 0.9, ease: 'power2.out', delay: 0.2 })
    gsap.from(box.value!.querySelectorAll('[data-done]'), { y: 20, opacity: 0, stagger: 0.08, duration: 0.8, ease: 'expo.out', delay: 0.3 })
  }
}
</script>

<template>
  <div ref="box" class="relative">
    <div v-if="sent" class="flex flex-col items-center py-10 text-center">
      <svg width="96" height="96" viewBox="0 0 96 96" fill="none" aria-hidden="true">
        <circle cx="48" cy="48" r="46" fill="#edf6f0" />
        <path data-check d="M30 49l12 12 25-26" stroke="#038161" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
      <h3 data-done class="mt-6 text-[28px]">ধন্যবাদ! আপনার তথ্য Ready।</h3>
      <p data-done class="mt-2 max-w-sm text-[16px]">WhatsApp-এ মেসেজটি পাঠালেই আমাদের টিম কল করে সময় নিশ্চিত করবে।</p>
      <button data-done type="button" class="btn-line mt-6" @click="sent = false">Book Another</button>
    </div>

    <form v-else novalidate class="grid gap-4 sm:grid-cols-2" @submit.prevent="submit">
      <div class="hidden" aria-hidden="true"><input v-model="form.website" tabindex="-1" autocomplete="off" name="website"></div>
      <div>
        <label class="label" for="bk-child">বাবুর নাম *</label>
        <input id="bk-child" v-model="form.child" class="field" placeholder="বাবুর নাম লিখুন" :aria-invalid="!!errors.child" autocomplete="off">
        <p v-if="errors.child" class="mt-1 text-[13px] text-red-600">{{ errors.child }}</p>
      </div>
      <div>
        <label class="label" for="bk-mobile">মোবাইল নম্বর *</label>
        <input id="bk-mobile" v-model="form.mobile" class="field" type="tel" inputmode="tel" placeholder="01XXXXXXXXX" :aria-invalid="!!errors.mobile" autocomplete="tel">
        <p v-if="errors.mobile" class="mt-1 text-[13px] text-red-600">{{ errors.mobile }}</p>
      </div>
      <div>
        <label class="label" for="bk-age">বয়স *</label>
        <input id="bk-age" v-model="form.age" class="field" placeholder="যেমন: 3 মাস / 6 বছর" :aria-invalid="!!errors.age">
        <p v-if="errors.age" class="mt-1 text-[13px] text-red-600">{{ errors.age }}</p>
      </div>
      <div>
        <label class="label" for="bk-branch">শাখা *</label>
        <select id="bk-branch" v-model="form.branch" class="field appearance-none" :aria-invalid="!!errors.branch">
          <option value="" disabled>শাখা সিলেক্ট করুন</option>
          <option v-for="b in branches" :key="b.slug" :value="b.slug">{{ b.name }}</option>
        </select>
        <p v-if="errors.branch" class="mt-1 text-[13px] text-red-600">{{ errors.branch }}</p>
      </div>
      <template v-if="!compact">
        <div>
          <label class="label" for="bk-guardian">অভিভাবকের নাম</label>
          <input id="bk-guardian" v-model="form.guardian" class="field" autocomplete="name">
        </div>
        <div>
          <label class="label" for="bk-weight">ওজন</label>
          <input id="bk-weight" v-model="form.weight" class="field" placeholder="যেমন: 8 কেজি">
        </div>
        <div>
          <label class="label" for="bk-dob">জন্মতারিখ</label>
          <input id="bk-dob" v-model="form.dob" class="field" type="date">
        </div>
        <div>
          <label class="label" for="bk-date">পছন্দের তারিখ</label>
          <input id="bk-date" v-model="form.date" class="field" type="date">
        </div>
        <div class="sm:col-span-2">
          <label class="label" for="bk-method">Method</label>
          <select id="bk-method" v-model="form.method" class="field appearance-none">
            <option value="">জানি না, ডাক্তার ঠিক করবেন</option>
            <option v-for="m in methods" :key="m.slug" :value="m.slug">{{ m.name }}</option>
          </select>
        </div>
        <div class="sm:col-span-2">
          <label class="label" for="bk-note">কিছু জানাতে চান?</label>
          <textarea id="bk-note" v-model="form.note" rows="3" class="field resize-none" placeholder="অসুখ, ওষুধ বা অন্য কোনো তথ্য" />
        </div>
      </template>
      <div class="sm:col-span-2">
        <button v-magnetic="0.15" type="submit" class="btn-teal w-full !py-4 text-[18px]">
          <AppIcon name="calendar" :size="20" /> Confirm Appointment
        </button>
        <p class="mt-3 text-center text-[13.5px] text-slate">পাঠালে WhatsApp খুলবে। আপনার তথ্য শুধু Appointment-এর জন্য ব্যবহার হবে।</p>
      </div>
    </form>
  </div>
</template>
