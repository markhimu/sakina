<script setup lang="ts">
import { gsap } from 'gsap'
import { site, branches, doctors } from '~/data/site'
import { methods } from '~/data/methods'

// Appointment request in four steps: branch & doctor -> date & time -> child's details -> review.
// A submitted request is not yet an appointment: the team calls to confirm, then sends a confirmation.
const props = withDefaults(defineProps<{ branch?: string; method?: string; doctor?: string }>(), { branch: '', method: '', doctor: '' })
const t = useT()
const n = useNum()
const lang = useLang()
const route = useRoute()

const step = ref(1)
const sending = ref(false)
const result = ref<{ id: string; demo: boolean } | null>(null)
const failed = ref('')
const root = ref<HTMLElement>()
const startedAt = ref(0)
onMounted(() => { startedAt.value = Date.now() })

const form = reactive({
  branch: props.branch, doctor: props.doctor || 'any', method: props.method,
  date: '', time: '',
  child: '', guardian: '', mobile: '', age: '', weight: '', note: '',
  consent: false, website: '',
})
const errors = reactive<Record<string, string>>({})

// ?branch=mirpur&doctor=…&method=zsr preselect (read after hydration on the static build)
watch(() => route.query, (q) => {
  if (typeof q.branch === 'string' && branches.some((b) => b.slug === q.branch)) form.branch = q.branch
  if (typeof q.doctor === 'string' && doctors.some((d) => d.slug === q.doctor)) form.doctor = q.doctor
  if (typeof q.method === 'string' && methods.some((m) => m.slug === q.method)) form.method = q.method
}, { immediate: true })

const surgeons = doctors.filter((d) => d.performs)

// Next 14 days; the branches are open every day 11 am – 7 pm.
const days = computed(() => Array.from({ length: 14 }, (_, i) => {
  const d = new Date()
  d.setHours(0, 0, 0, 0)
  d.setDate(d.getDate() + i)
  const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
  const loc = lang.value === 'bn' ? 'bn-BD' : 'en-GB'
  return { iso, wd: d.toLocaleDateString(loc, { weekday: 'short' }), day: d.toLocaleDateString(loc, { day: 'numeric' }), mon: d.toLocaleDateString(loc, { month: 'short' }), today: i === 0 }
}))
const slots = computed(() => {
  const out: { v: string; label: string; disabled: boolean }[] = []
  const now = new Date()
  for (let h = 11; h < 19; h++) for (const m of [0, 30]) {
    const v = `${String(h).padStart(2, '0')}:${m ? '30' : '00'}`
    const h12 = h > 12 ? h - 12 : h
    const label = `${h12}:${m ? '30' : '00'} ${h < 12 ? 'am' : 'pm'}`
    const isToday = form.date === days.value[0]?.iso
    const disabled = isToday && (h < now.getHours() + 1 || (h === now.getHours() + 1 && m < now.getMinutes()))
    out.push({ v, label: lang.value === 'bn' ? toBnDigits(label).replace('am', 'সকাল').replace('pm', 'বিকাল') : label, disabled })
  }
  return out
})
watch(() => form.date, () => { if (slots.value.find((s) => s.v === form.time)?.disabled) form.time = '' })

const branchObj = computed(() => branches.find((b) => b.slug === form.branch))
const doctorObj = computed(() => doctors.find((d) => d.slug === form.doctor))
const methodObj = computed(() => methods.find((m) => m.slug === form.method))
const dayObj = computed(() => days.value.find((d) => d.iso === form.date))
const slotObj = computed(() => slots.value.find((s) => s.v === form.time))

const stepsMeta = computed(() => [
  t('শাখা ও ডাক্তার', 'Branch & doctor'),
  t('তারিখ ও সময়', 'Date & time'),
  t('শিশুর তথ্য', 'Child’s details'),
  t('যাচাই ও জমা', 'Review & send'),
])

const clear = () => { for (const k of Object.keys(errors)) delete errors[k] }
const validate = (s: number) => {
  clear()
  if (s === 1 && !form.branch) errors.branch = t('একটি শাখা বেছে নিন', 'Choose a branch')
  if (s === 2) {
    if (!form.date) errors.date = t('একটি তারিখ বেছে নিন', 'Choose a date')
    if (!form.time) errors.time = t('একটি সময় বেছে নিন', 'Choose a time')
  }
  if (s === 3) {
    if (!form.child.trim()) errors.child = t('শিশুর নাম লিখুন', 'Enter the child’s name')
    if (!form.guardian.trim()) errors.guardian = t('অভিভাবকের নাম লিখুন', 'Enter the parent’s name')
    if (!bdMobile.test(normaliseDigits(form.mobile))) errors.mobile = t('সঠিক মোবাইল নম্বর দিন (০১XXXXXXXXX)', 'Enter a valid mobile number (01XXXXXXXXX)')
    if (!form.age.trim()) errors.age = t('বয়স লিখুন', 'Enter the age')
  }
  if (s === 4 && !form.consent) errors.consent = t('অনুগ্রহ করে সম্মতি দিন', 'Please give your consent')
  return Object.keys(errors).length === 0
}

const animate = async () => {
  await nextTick()
  const el = root.value?.querySelector('[data-step-body]')
  if (el && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) gsap.fromTo(el, { x: 30, opacity: 0 }, { x: 0, opacity: 1, duration: 0.5, ease: 'expo.out' })
  root.value?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
const next = async () => {
  if (!validate(step.value)) { await nextTick(); root.value?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus(); return }
  step.value++
  animate()
}
const back = () => { clear(); step.value--; animate() }

const waText = computed(() => [
  t('সাকিনা হেলথ সেন্টার: অ্যাপয়েন্টমেন্ট রিকোয়েস্ট', 'Sakina Health Center: appointment request'),
  result.value && `${t('রেফারেন্স', 'Reference')}: ${result.value.id}`,
  `${t('শাখা', 'Branch')}: ${branchObj.value ? t(branchObj.value.name) : ''}`,
  `${t('ডাক্তার', 'Doctor')}: ${doctorObj.value ? t(doctorObj.value.name) : t('যেকোনো উপলব্ধ বিশেষজ্ঞ', 'Any available specialist')}`,
  methodObj.value && `${t('পদ্ধতি', 'Method')}: ${t(methodObj.value.name)}`,
  `${t('তারিখ ও সময়', 'Date & time')}: ${form.date} ${form.time}`,
  `${t('শিশু', 'Child')}: ${form.child} (${form.age}${form.weight ? `, ${form.weight}` : ''})`,
  `${t('অভিভাবক', 'Parent')}: ${form.guardian}, ${form.mobile}`,
  form.note && `${t('নোট', 'Note')}: ${form.note}`,
])

const submit = async () => {
  if (!validate(4)) return
  failed.value = ''
  // spam protection: honeypot, a minimum fill time, and a per-browser limit
  if (form.website || Date.now() - startedAt.value < 4000) { failed.value = t('অনুগ্রহ করে আবার চেষ্টা করুন।', 'Please try again.'); return }
  if (tooMany('appointments')) { failed.value = t('অল্প সময়ে অনেকগুলো রিকোয়েস্ট পাঠানো হয়েছে। অনুগ্রহ করে হটলাইনে কল করুন।', 'Too many requests in a short time. Please call the hotline.'); return }
  sending.value = true
  try {
    result.value = await submitRequest('appointments', {
      branch: form.branch, doctor: form.doctor, method: form.method || null, date: form.date, time: form.time,
      child_name: form.child, guardian_name: form.guardian, mobile: normaliseDigits(form.mobile), age: form.age, weight: form.weight, note: form.note,
      locale: lang.value, source: 'website',
    })
    step.value = 5
    animate()
  } catch {
    failed.value = t('রিকোয়েস্ট পাঠানো যায়নি। ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করুন, অথবা হটলাইনে কল করুন।', 'The request could not be sent. Check your connection and try again, or call the hotline.')
  } finally { sending.value = false }
}
</script>

<template>
  <div ref="root" class="scroll-mt-36">
    <!-- progress -->
    <ol v-if="step <= 4" class="mb-8 grid grid-cols-4 gap-2" :aria-label="t('ধাপ', 'Steps')">
      <li v-for="(s, i) in stepsMeta" :key="i" class="min-w-0">
        <span class="block h-1.5 rounded-full transition-colors duration-500" :class="i + 1 <= step ? 'bg-teal' : 'bg-line'" />
        <span class="mt-2 block truncate text-[12.5px] font-bold sm:text-[13.5px]" :class="i + 1 === step ? 'text-teal' : 'text-slate'" :aria-current="i + 1 === step ? 'step' : undefined">{{ n(i + 1) }}. {{ s }}</span>
      </li>
    </ol>

    <div class="hidden" aria-hidden="true"><input v-model="form.website" tabindex="-1" autocomplete="off" name="website"></div>

    <div data-step-body>
      <!-- 1 branch & doctor -->
      <div v-if="step === 1">
        <h3 class="text-[22px]">{{ t('কোন শাখায় আসবেন?', 'Which branch suits you?') }}</h3>
        <div class="mt-4 grid gap-3 sm:grid-cols-3" role="radiogroup" :aria-invalid="!!errors.branch">
          <button
            v-for="b in branches" :key="b.slug" type="button" role="radio" :aria-checked="form.branch === b.slug"
            class="group overflow-hidden rounded-2xl border-2 text-left transition" :class="form.branch === b.slug ? 'border-teal ring-4 ring-teal/10' : 'border-line hover:border-teal/50'"
            @click="form.branch = b.slug"
          >
            <span class="block aspect-[16/10] overflow-hidden"><Pic :name="b.cover" :alt="t(b.name)" sizes="240px" class="transition duration-700 group-hover:scale-105" /></span>
            <span class="block p-3.5">
              <span class="flex items-center justify-between font-head text-[16px] font-bold text-ink">{{ t(b.name) }} <AppIcon v-if="form.branch === b.slug" name="check" :size="18" class="text-teal" /></span>
              <span class="text-[13.5px] text-slate">{{ t(b.short) }}</span>
            </span>
          </button>
        </div>
        <p v-if="errors.branch" class="mt-2 text-[13.5px] text-red-600">{{ errors.branch }}</p>

        <h3 class="mt-8 text-[22px]">{{ t('ডাক্তার', 'Doctor') }}</h3>
        <div class="mt-4 flex flex-wrap gap-2.5">
          <button type="button" class="chip" :class="form.doctor === 'any' ? 'chip-on' : ''" :aria-pressed="form.doctor === 'any'" @click="form.doctor = 'any'">{{ t('যেকোনো উপলব্ধ বিশেষজ্ঞ', 'Any available specialist') }}</button>
          <button v-for="d in surgeons" :key="d.slug" type="button" class="chip" :class="form.doctor === d.slug ? 'chip-on' : ''" :aria-pressed="form.doctor === d.slug" @click="form.doctor = d.slug">{{ t(d.name) }}</button>
        </div>
        <p class="mt-3 flex items-start gap-2 text-[14px] text-slate"><AppIcon name="info" :size="17" class="mt-0.5 shrink-0 text-teal" />{{ t('প্রতিটি শাখা প্রতিদিন সকাল ১১টা – সন্ধ্যা ৭টা খোলা। নির্বাচিত ডাক্তারের উপস্থিতি কল করে নিশ্চিত করা হবে।', 'Every branch is open daily 11 am – 7 pm. Your chosen doctor’s availability is confirmed when we call.') }}</p>

        <h3 class="mt-8 text-[22px]">{{ t('পদ্ধতি', 'Method') }} <span class="text-[15px] font-normal text-slate">({{ t('ঐচ্ছিক', 'optional') }})</span></h3>
        <div class="mt-4 flex flex-wrap gap-2.5">
          <button type="button" class="chip" :class="!form.method ? 'chip-on' : ''" :aria-pressed="!form.method" @click="form.method = ''">{{ t('ডাক্তার ঠিক করবেন', 'Doctor will advise') }}</button>
          <button v-for="m in methods" :key="m.slug" type="button" class="chip" :class="form.method === m.slug ? 'chip-on' : ''" :aria-pressed="form.method === m.slug" @click="form.method = m.slug">{{ t(m.nameShort) }}</button>
        </div>
      </div>

      <!-- 2 date & time -->
      <div v-else-if="step === 2">
        <h3 class="text-[22px]">{{ t('পছন্দের তারিখ', 'Preferred date') }}</h3>
        <div class="no-scrollbar -mx-1 mt-4 flex gap-2.5 overflow-x-auto px-1 pb-2" role="radiogroup" :aria-invalid="!!errors.date">
          <button
            v-for="d in days" :key="d.iso" type="button" role="radio" :aria-checked="form.date === d.iso"
            class="flex w-[74px] shrink-0 flex-col items-center rounded-2xl border-2 px-2 py-3 transition" :class="form.date === d.iso ? 'border-teal bg-teal text-white' : 'border-line hover:border-teal/50'"
            @click="form.date = d.iso"
          >
            <span class="text-[12.5px] font-bold" :class="form.date === d.iso ? 'text-white/85' : 'text-slate'">{{ d.today ? t('আজ', 'Today') : d.wd }}</span>
            <span class="font-head text-[22px] font-bold leading-tight">{{ d.day }}</span>
            <span class="text-[12.5px]" :class="form.date === d.iso ? 'text-white/85' : 'text-slate'">{{ d.mon }}</span>
          </button>
        </div>
        <p v-if="errors.date" class="mt-1 text-[13.5px] text-red-600">{{ errors.date }}</p>

        <h3 class="mt-8 text-[22px]">{{ t('পছন্দের সময়', 'Preferred time') }}</h3>
        <div class="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-6" role="radiogroup" :aria-invalid="!!errors.time">
          <button
            v-for="s in slots" :key="s.v" type="button" role="radio" :aria-checked="form.time === s.v" :disabled="s.disabled || !form.date"
            class="rounded-xl border-2 px-2 py-2.5 text-[14.5px] font-bold transition disabled:cursor-not-allowed disabled:opacity-35"
            :class="form.time === s.v ? 'border-teal bg-teal text-white' : 'border-line text-ink hover:border-teal/50'"
            @click="form.time = s.v"
          >
            {{ s.label }}
          </button>
        </div>
        <p v-if="errors.time" class="mt-2 text-[13.5px] text-red-600">{{ errors.time }}</p>
        <p class="mt-3 text-[14px] text-slate">{{ t('এটি আপনার পছন্দের সময়। আমাদের টিম কল করে চূড়ান্ত সময় নিশ্চিত করবে।', 'This is your preferred time; our team will call to confirm the final slot.') }}</p>
      </div>

      <!-- 3 details -->
      <div v-else-if="step === 3" class="grid gap-4 sm:grid-cols-2">
        <div>
          <label class="label" for="bw-child">{{ t('শিশুর নাম', 'Child’s name') }} *</label>
          <input id="bw-child" v-model="form.child" class="field" autocomplete="off" :aria-invalid="!!errors.child">
          <p v-if="errors.child" class="mt-1 text-[13px] text-red-600">{{ errors.child }}</p>
        </div>
        <div>
          <label class="label" for="bw-guardian">{{ t('অভিভাবকের নাম', 'Parent / guardian’s name') }} *</label>
          <input id="bw-guardian" v-model="form.guardian" class="field" autocomplete="name" :aria-invalid="!!errors.guardian">
          <p v-if="errors.guardian" class="mt-1 text-[13px] text-red-600">{{ errors.guardian }}</p>
        </div>
        <div>
          <label class="label" for="bw-mobile">{{ t('মোবাইল নম্বর', 'Mobile number') }} *</label>
          <input id="bw-mobile" v-model="form.mobile" class="field" type="tel" inputmode="tel" placeholder="01XXXXXXXXX" autocomplete="tel" :aria-invalid="!!errors.mobile">
          <p v-if="errors.mobile" class="mt-1 text-[13px] text-red-600">{{ errors.mobile }}</p>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="label" for="bw-age">{{ t('বয়স', 'Age') }} *</label>
            <input id="bw-age" v-model="form.age" class="field" :placeholder="t('যেমন: ৩ মাস', 'e.g. 3 months')" :aria-invalid="!!errors.age">
            <p v-if="errors.age" class="mt-1 text-[13px] text-red-600">{{ errors.age }}</p>
          </div>
          <div>
            <label class="label" for="bw-weight">{{ t('ওজন', 'Weight') }}</label>
            <input id="bw-weight" v-model="form.weight" class="field" :placeholder="t('যেমন: ৮ কেজি', 'e.g. 8 kg')">
          </div>
        </div>
        <div class="sm:col-span-2">
          <label class="label" for="bw-note">{{ t('কিছু জানাতে চান?', 'Anything we should know?') }}</label>
          <textarea id="bw-note" v-model="form.note" rows="3" class="field resize-none" :placeholder="t('অসুখ, অ্যালার্জি, ওষুধ বা অন্য কোনো তথ্য', 'Illness, allergies, medicines or anything else')" />
        </div>
      </div>

      <!-- 4 review -->
      <div v-else-if="step === 4">
        <dl class="divide-y divide-line rounded-2xl border border-line">
          <div v-for="row in [
            [t('শাখা', 'Branch'), branchObj ? t(branchObj.name) : ''],
            [t('ডাক্তার', 'Doctor'), doctorObj ? t(doctorObj.name) : t('যেকোনো উপলব্ধ বিশেষজ্ঞ', 'Any available specialist')],
            [t('পদ্ধতি', 'Method'), methodObj ? t(methodObj.name) : t('ডাক্তার ঠিক করবেন', 'Doctor will advise')],
            [t('তারিখ ও সময়', 'Date & time'), `${dayObj ? `${dayObj.wd}, ${dayObj.day} ${dayObj.mon}` : ''} · ${slotObj?.label ?? ''}`],
            [t('শিশু', 'Child'), `${form.child} (${form.age}${form.weight ? `, ${form.weight}` : ''})`],
            [t('অভিভাবক', 'Parent'), `${form.guardian}, ${form.mobile}`],
          ]" :key="row[0]" class="grid grid-cols-[120px_1fr] gap-3 px-5 py-3.5 sm:grid-cols-[160px_1fr]">
            <dt class="text-[14.5px] text-slate">{{ row[0] }}</dt>
            <dd class="font-bold text-ink">{{ row[1] }}</dd>
          </div>
        </dl>
        <label class="mt-5 flex cursor-pointer items-start gap-3 text-[15px]">
          <input v-model="form.consent" type="checkbox" class="mt-1 h-5 w-5 shrink-0 accent-teal" :aria-invalid="!!errors.consent">
          <span>{{ t('আমি সম্মতি দিচ্ছি যে এই তথ্য শুধুমাত্র অ্যাপয়েন্টমেন্ট ও চিকিৎসাসেবার জন্য ব্যবহার হবে।', 'I agree that these details are used only for this appointment and my child’s care.') }} <NuxtLinkLocale to="/privacy" class="font-bold text-teal underline">{{ t('গোপনীয়তা নীতি', 'Privacy policy') }}</NuxtLinkLocale></span>
        </label>
        <p v-if="errors.consent" class="mt-1 text-[13px] text-red-600">{{ errors.consent }}</p>
        <p v-if="failed" class="mt-4 rounded-xl bg-red-50 px-4 py-3 text-[14.5px] text-red-700" role="alert">{{ failed }}</p>
      </div>

      <!-- 5 confirmation -->
      <div v-else class="text-center">
        <svg width="88" height="88" viewBox="0 0 96 96" fill="none" class="mx-auto" aria-hidden="true">
          <circle cx="48" cy="48" r="46" fill="#f2f8f4" />
          <path d="M30 49l12 12 25-26" stroke="#038161" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        <h3 class="mt-5 text-[26px]">{{ t('আপনার অ্যাপয়েন্টমেন্ট রিকোয়েস্ট পেয়েছি', 'We have your appointment request') }}</h3>
        <p class="mt-2 text-[16px]">{{ t('রেফারেন্স নম্বর', 'Reference number') }}: <strong class="font-head text-[19px] tracking-wide text-teal">{{ result?.id }}</strong></p>
        <p class="mx-auto mt-2 max-w-md text-[15.5px] text-slate">{{ t('এটি এখনো কনফার্মড অ্যাপয়েন্টমেন্ট নয়। নিচের ধাপগুলো শেষ হলে অ্যাপয়েন্টমেন্ট নিশ্চিত হবে।', 'This is not a confirmed appointment yet. It is confirmed once the steps below are complete.') }}</p>

        <ol class="mx-auto mt-8 max-w-md space-y-4 text-left">
          <li class="flex gap-4"><span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-teal text-white"><AppIcon name="check" :size="17" /></span><span><strong class="block text-ink">{{ t('রিকোয়েস্ট জমা হয়েছে', 'Request received') }}</strong><span class="text-[14.5px] text-slate">{{ t('আপনার তথ্য আমাদের টিমের কাছে পৌঁছেছে।', 'Your details have reached our team.') }}</span></span></li>
          <li class="flex gap-4"><span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-teal font-bold text-teal">{{ n(2) }}</span><span><strong class="block text-ink">{{ t('কনফার্মেশন কল', 'Confirmation call') }}</strong><span class="text-[14.5px] text-slate">{{ t('শাখার সময়ের মধ্যে (সকাল ১১টা – সন্ধ্যা ৭টা) আমরা কল করে সময়, ডাক্তার ও পদ্ধতি নিশ্চিত করব।', 'During branch hours (11 am – 7 pm) we call to confirm the time, doctor and method.') }}</span></span></li>
          <li class="flex gap-4"><span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-line font-bold text-slate">{{ n(3) }}</span><span><strong class="block text-ink">{{ t('অ্যাপয়েন্টমেন্ট কনফার্মড', 'Appointment confirmed') }}</strong><span class="text-[14.5px] text-slate">{{ t('কনফার্ম হলে SMS বা হোয়াটসঅ্যাপে বিস্তারিত পাঠানো হবে।', 'Once confirmed, you get the details by SMS or WhatsApp.') }}</span></span></li>
        </ol>

        <div class="mt-8 flex flex-wrap justify-center gap-3">
          <a :href="whatsappLink(site.whatsappNumber, waText)" target="_blank" rel="noopener" class="btn-green"><AppIcon name="whatsapp" :size="19" /> {{ t('হোয়াটসঅ্যাপেও পাঠান', 'Also send on WhatsApp') }}</a>
          <a :href="site.hotlineHref" class="btn-line"><AppIcon name="phone" :size="18" /> {{ n(site.hotlineDisplay) }}</a>
        </div>
        <p v-if="result?.demo" class="mx-auto mt-6 max-w-md rounded-xl bg-mint px-4 py-3 text-[13.5px] text-slate">{{ t('ডেমো মোড: ব্যাকএন্ড যুক্ত হওয়ার আগ পর্যন্ত রিকোয়েস্ট এই ব্রাউজারেই সংরক্ষিত থাকছে। দ্রুত কনফার্মেশনের জন্য হোয়াটসঅ্যাপে পাঠান।', 'Demo mode: until the booking system is connected, requests stay in this browser. Send it on WhatsApp for a quick confirmation.') }}</p>
      </div>
    </div>

    <!-- navigation -->
    <div v-if="step <= 4" class="mt-8 flex items-center justify-between gap-3 border-t border-line pt-6">
      <button v-if="step > 1" type="button" class="btn-line !px-5" @click="back"><AppIcon name="arrow" :size="17" class="rotate-180" /> {{ t('আগের ধাপ', 'Back') }}</button>
      <span v-else />
      <button v-if="step < 4" type="button" class="btn-teal" @click="next">{{ t('পরের ধাপ', 'Continue') }} <AppIcon name="arrow" :size="17" /></button>
      <button v-else type="button" class="btn-teal" :disabled="sending" @click="submit">
        <AppIcon :name="sending ? 'clock' : 'calendar'" :size="18" /> {{ sending ? t('পাঠানো হচ্ছে…', 'Sending…') : t('রিকোয়েস্ট পাঠান', 'Send request') }}
      </button>
    </div>
  </div>
</template>
