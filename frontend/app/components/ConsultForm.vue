<script setup lang="ts">
import { gsap } from 'gsap'
import { site } from '~/data/site'

// Free consultation ("we call you") or a general message. Same submission path and spam protection as booking.
const props = withDefaults(defineProps<{ kind?: 'consult' | 'contact' }>(), { kind: 'consult' })
const t = useT()
const lang = useLang()
const form = reactive({ name: '', mobile: '', age: '', time: '', question: '', website: '' })
const errors = reactive<Record<string, string>>({})
const sending = ref(false)
const failed = ref('')
const result = ref<{ id: string; demo: boolean } | null>(null)
const box = ref<HTMLElement>()
const startedAt = ref(0)
onMounted(() => { startedAt.value = Date.now() })

const times = computed(() => [
  { v: 'morning', l: t('সকাল (১১টা–১টা)', 'Morning (11 am–1 pm)') },
  { v: 'afternoon', l: t('দুপুর (১টা–৪টা)', 'Afternoon (1–4 pm)') },
  { v: 'evening', l: t('বিকাল (৪টা–৭টা)', 'Evening (4–7 pm)') },
])

const submit = async () => {
  for (const k of Object.keys(errors)) delete errors[k]
  failed.value = ''
  if (!form.name.trim()) errors.name = t('আপনার নাম লিখুন', 'Enter your name')
  if (!bdMobile.test(normaliseDigits(form.mobile))) errors.mobile = t('সঠিক মোবাইল নম্বর দিন', 'Enter a valid mobile number')
  if (props.kind === 'contact' && !form.question.trim()) errors.question = t('আপনার মেসেজ লিখুন', 'Write your message')
  if (Object.keys(errors).length) { await nextTick(); box.value?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus(); return }
  if (form.website || Date.now() - startedAt.value < 3000) { failed.value = t('অনুগ্রহ করে আবার চেষ্টা করুন।', 'Please try again.'); return }
  if (tooMany('consultations')) { failed.value = t('অল্প সময়ে অনেকগুলো রিকোয়েস্ট পাঠানো হয়েছে। অনুগ্রহ করে হটলাইনে কল করুন।', 'Too many requests in a short time. Please call the hotline.'); return }
  sending.value = true
  try {
    result.value = await submitRequest('consultations', { kind: props.kind, name: form.name, mobile: normaliseDigits(form.mobile), child_age: form.age, call_time: form.time, message: form.question, locale: lang.value, source: 'website' })
    await nextTick()
    gsap.from(box.value!.querySelectorAll('[data-done]'), { y: 20, opacity: 0, stagger: 0.07, duration: 0.7, ease: 'expo.out' })
  } catch {
    failed.value = t('পাঠানো যায়নি। আবার চেষ্টা করুন, অথবা হটলাইনে কল করুন।', 'Could not send. Try again, or call the hotline.')
  } finally { sending.value = false }
}

const wa = computed(() => whatsappLink(site.whatsappNumber, [
  props.kind === 'consult' ? t('সাকিনা হেলথ সেন্টার: ফ্রি পরামর্শ', 'Sakina Health Center: free consultation') : t('সাকিনা হেলথ সেন্টার: মেসেজ', 'Sakina Health Center: message'),
  result.value && `${t('রেফারেন্স', 'Reference')}: ${result.value.id}`,
  `${t('নাম', 'Name')}: ${form.name}`, `${t('মোবাইল', 'Mobile')}: ${form.mobile}`,
  form.age && `${t('শিশুর বয়স', 'Child’s age')}: ${form.age}`,
  form.question && `${t('প্রশ্ন', 'Question')}: ${form.question}`,
]))
</script>

<template>
  <div ref="box">
    <div v-if="result" class="py-8 text-center">
      <span data-done class="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-mint text-teal"><AppIcon name="check" :size="38" /></span>
      <h3 data-done class="mt-5 text-[24px]">{{ t('ধন্যবাদ! আমরা আপনাকে কল করব।', 'Thank you! We will call you.') }}</h3>
      <p data-done class="mt-2">{{ t('রেফারেন্স', 'Reference') }}: <strong class="text-teal">{{ result.id }}</strong></p>
      <p data-done class="mx-auto mt-2 max-w-sm text-[15px] text-slate">{{ t('শাখার সময়ের মধ্যে (সকাল ১১টা – সন্ধ্যা ৭টা) আমাদের টিম আপনার পছন্দের সময়ে কল করবে।', 'Our team will call at your preferred time during branch hours (11 am – 7 pm).') }}</p>
      <div data-done class="mt-6 flex flex-wrap justify-center gap-3">
        <a :href="wa" target="_blank" rel="noopener" class="btn-green"><AppIcon name="whatsapp" :size="18" /> {{ t('হোয়াটসঅ্যাপেও পাঠান', 'Also send on WhatsApp') }}</a>
        <button type="button" class="btn-line" @click="result = null">{{ t('আবার লিখুন', 'Write again') }}</button>
      </div>
      <p v-if="result.demo" data-done class="mx-auto mt-5 max-w-sm text-[13px] text-slate">{{ t('ডেমো মোড: ব্যাকএন্ড যুক্ত হওয়ার আগ পর্যন্ত তথ্য এই ব্রাউজারেই থাকছে।', 'Demo mode: until the system is connected, details stay in this browser.') }}</p>
    </div>
    <form v-else novalidate class="grid gap-4 sm:grid-cols-2" @submit.prevent="submit">
      <div class="hidden" aria-hidden="true"><input v-model="form.website" tabindex="-1" autocomplete="off"></div>
      <div>
        <label class="label" :for="`cf-name-${kind}`">{{ t('আপনার নাম', 'Your name') }} *</label>
        <input :id="`cf-name-${kind}`" v-model="form.name" class="field" autocomplete="name" :aria-invalid="!!errors.name">
        <p v-if="errors.name" class="mt-1 text-[13px] text-red-600">{{ errors.name }}</p>
      </div>
      <div>
        <label class="label" :for="`cf-mobile-${kind}`">{{ t('মোবাইল নম্বর', 'Mobile number') }} *</label>
        <input :id="`cf-mobile-${kind}`" v-model="form.mobile" class="field" type="tel" inputmode="tel" placeholder="01XXXXXXXXX" autocomplete="tel" :aria-invalid="!!errors.mobile">
        <p v-if="errors.mobile" class="mt-1 text-[13px] text-red-600">{{ errors.mobile }}</p>
      </div>
      <div v-if="kind === 'consult'">
        <label class="label" for="cf-age">{{ t('শিশুর বয়স', 'Child’s age') }}</label>
        <input id="cf-age" v-model="form.age" class="field" :placeholder="t('যেমন: ২ মাস', 'e.g. 2 months')">
      </div>
      <div v-if="kind === 'consult'">
        <label class="label" for="cf-time">{{ t('কখন কল করলে সুবিধা?', 'Best time to call') }}</label>
        <select id="cf-time" v-model="form.time" class="field appearance-none">
          <option value="">{{ t('যেকোনো সময়', 'Any time') }}</option>
          <option v-for="x in times" :key="x.v" :value="x.v">{{ x.l }}</option>
        </select>
      </div>
      <div class="sm:col-span-2">
        <label class="label" :for="`cf-q-${kind}`">{{ kind === 'consult' ? t('আপনার প্রশ্ন', 'Your question') : t('মেসেজ', 'Message') }}{{ kind === 'contact' ? ' *' : '' }}</label>
        <textarea :id="`cf-q-${kind}`" v-model="form.question" rows="4" class="field resize-none" :aria-invalid="!!errors.question" :placeholder="t('যা জানতে চান লিখুন', 'Ask us anything')" />
        <p v-if="errors.question" class="mt-1 text-[13px] text-red-600">{{ errors.question }}</p>
      </div>
      <p v-if="failed" class="rounded-xl bg-red-50 px-4 py-3 text-[14.5px] text-red-700 sm:col-span-2" role="alert">{{ failed }}</p>
      <div class="sm:col-span-2">
        <button v-magnetic="0.15" type="submit" class="btn-teal w-full !py-4" :disabled="sending">
          <AppIcon :name="sending ? 'clock' : 'phone'" :size="19" /> {{ sending ? t('পাঠানো হচ্ছে…', 'Sending…') : kind === 'consult' ? t('আমাকে কল করুন', 'Call me back') : t('মেসেজ পাঠান', 'Send message') }}
        </button>
      </div>
    </form>
  </div>
</template>
