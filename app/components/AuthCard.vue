<script setup lang="ts">
import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail, ShieldCheck, UserRound } from '@lucide/vue'

type AuthMode = 'signin' | 'register'

const mode = ref<AuthMode>('signin')
const showPassword = ref(false)
const showConfirmPassword = ref(false)
const identifier = ref('')
const fullName = ref('')
const username = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const rememberMe = ref(false)
const formMessage = ref('')

const switchMode = (nextMode: AuthMode) => {
  mode.value = nextMode
  formMessage.value = ''
}

const handleSubmit = () => {
  formMessage.value = mode.value === 'signin'
    ? 'Your sign-in details are ready to connect to the secure account service.'
    : 'Your registration details are ready to connect to the secure account service.'
}
</script>

<template>
  <div class="w-full max-w-[500px] rounded-[2rem] border border-purple-100 bg-white/95 p-5 shadow-[0_28px_80px_rgba(70,31,142,0.16)] backdrop-blur sm:p-8">
    <div class="mb-7 flex rounded-2xl bg-[#f7f1ff] p-1.5" role="tablist" aria-label="Account access options">
      <button
        type="button"
        role="tab"
        :aria-selected="mode === 'signin'"
        class="focus-ring min-h-12 flex-1 rounded-xl px-4 text-sm font-extrabold transition"
        :class="mode === 'signin' ? 'bg-white text-[#4f1fa2] shadow-sm' : 'text-[#76698d] hover:text-[#4f1fa2]'"
        @click="switchMode('signin')"
      >
        Sign In
      </button>
      <button
        type="button"
        role="tab"
        :aria-selected="mode === 'register'"
        class="focus-ring min-h-12 flex-1 rounded-xl px-4 text-sm font-extrabold transition"
        :class="mode === 'register' ? 'bg-white text-[#4f1fa2] shadow-sm' : 'text-[#76698d] hover:text-[#4f1fa2]'"
        @click="switchMode('register')"
      >
        Register
      </button>
    </div>

    <div class="mb-7">
      <p class="mb-2 text-sm font-bold uppercase tracking-[0.16em] text-[#7a4ac3]">{{ mode === 'signin' ? 'Welcome back' : 'Create your account' }}</p>
      <h1 class="font-display text-3xl font-extrabold tracking-[-0.04em] text-[#281166] sm:text-4xl">
        {{ mode === 'signin' ? 'Continue your care journey' : 'Start with D4 Dementia' }}
      </h1>
      <p class="mt-3 text-sm leading-6 text-[#76698d]">
        {{ mode === 'signin' ? 'Sign in to access activities, progress insights, and connected support.' : 'Create a secure account for personalized activities and connected support.' }}
      </p>
    </div>

    <form class="space-y-4" @submit.prevent="handleSubmit">
      <label v-if="mode === 'register'" class="block">
        <span class="mb-2 block text-sm font-bold text-[#38205f]">Full name</span>
        <span class="relative block">
          <UserRound class="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#8a70b1]" aria-hidden="true" />
          <input v-model="fullName" required type="text" autocomplete="name" placeholder="Enter your full name" class="focus-ring min-h-14 w-full rounded-2xl border border-purple-100 bg-[#fcfaff] pl-12 pr-4 text-base text-[#2b155e] outline-none placeholder:text-[#aa9cbc] focus:border-purple-400">
        </span>
      </label>

      <label v-if="mode === 'register'" class="block">
        <span class="mb-2 block text-sm font-bold text-[#38205f]">Username</span>
        <span class="relative block">
          <UserRound class="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#8a70b1]" aria-hidden="true" />
          <input v-model="username" required type="text" autocomplete="username" placeholder="Choose a username" class="focus-ring min-h-14 w-full rounded-2xl border border-purple-100 bg-[#fcfaff] pl-12 pr-4 text-base text-[#2b155e] outline-none placeholder:text-[#aa9cbc] focus:border-purple-400">
        </span>
      </label>

      <label v-if="mode === 'register'" class="block">
        <span class="mb-2 block text-sm font-bold text-[#38205f]">Email address</span>
        <span class="relative block">
          <Mail class="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#8a70b1]" aria-hidden="true" />
          <input v-model="email" required type="email" autocomplete="email" placeholder="you@example.com" class="focus-ring min-h-14 w-full rounded-2xl border border-purple-100 bg-[#fcfaff] pl-12 pr-4 text-base text-[#2b155e] outline-none placeholder:text-[#aa9cbc] focus:border-purple-400">
        </span>
      </label>

      <label v-else class="block">
        <span class="mb-2 block text-sm font-bold text-[#38205f]">Email or username</span>
        <span class="relative block">
          <UserRound class="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#8a70b1]" aria-hidden="true" />
          <input v-model="identifier" required type="text" autocomplete="username" placeholder="Enter email or username" class="focus-ring min-h-14 w-full rounded-2xl border border-purple-100 bg-[#fcfaff] pl-12 pr-4 text-base text-[#2b155e] outline-none placeholder:text-[#aa9cbc] focus:border-purple-400">
        </span>
      </label>

      <label class="block">
        <span class="mb-2 block text-sm font-bold text-[#38205f]">Password</span>
        <span class="relative block">
          <LockKeyhole class="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#8a70b1]" aria-hidden="true" />
          <input v-model="password" required :type="showPassword ? 'text' : 'password'" autocomplete="new-password" placeholder="Enter your password" class="focus-ring min-h-14 w-full rounded-2xl border border-purple-100 bg-[#fcfaff] pl-12 pr-12 text-base text-[#2b155e] outline-none placeholder:text-[#aa9cbc] focus:border-purple-400">
          <button type="button" class="focus-ring absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-xl text-[#8065a4] hover:bg-purple-100" :aria-label="showPassword ? 'Hide password' : 'Show password'" @click="showPassword = !showPassword">
            <EyeOff v-if="showPassword" class="h-5 w-5" aria-hidden="true" />
            <Eye v-else class="h-5 w-5" aria-hidden="true" />
          </button>
        </span>
      </label>

      <label v-if="mode === 'register'" class="block">
        <span class="mb-2 block text-sm font-bold text-[#38205f]">Confirm password</span>
        <span class="relative block">
          <LockKeyhole class="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#8a70b1]" aria-hidden="true" />
          <input v-model="confirmPassword" required :type="showConfirmPassword ? 'text' : 'password'" autocomplete="new-password" placeholder="Re-enter your password" class="focus-ring min-h-14 w-full rounded-2xl border border-purple-100 bg-[#fcfaff] pl-12 pr-12 text-base text-[#2b155e] outline-none placeholder:text-[#aa9cbc] focus:border-purple-400">
          <button type="button" class="focus-ring absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-xl text-[#8065a4] hover:bg-purple-100" :aria-label="showConfirmPassword ? 'Hide password' : 'Show password'" @click="showConfirmPassword = !showConfirmPassword">
            <EyeOff v-if="showConfirmPassword" class="h-5 w-5" aria-hidden="true" />
            <Eye v-else class="h-5 w-5" aria-hidden="true" />
          </button>
        </span>
      </label>

      <div v-if="mode === 'signin'" class="flex flex-wrap items-center justify-between gap-3 pt-1 text-sm">
        <label class="inline-flex items-center gap-2 font-medium text-[#76698d]">
          <input v-model="rememberMe" type="checkbox" class="h-4 w-4 rounded border-purple-300 text-purple-600 focus:ring-purple-300">
          Remember me
        </label>
        <button type="button" class="font-bold text-[#6324b4] hover:underline">Forgot password?</button>
      </div>

      <button type="submit" class="focus-ring inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-[#6d2bc8] px-6 text-base font-extrabold text-white shadow-lg shadow-purple-200 transition hover:-translate-y-0.5 hover:bg-[#5520ad]">
        {{ mode === 'signin' ? 'Sign In' : 'Create Account' }}
        <ArrowRight class="h-5 w-5" aria-hidden="true" />
      </button>

      <p v-if="formMessage" class="rounded-2xl bg-emerald-50 px-4 py-3 text-sm font-medium leading-6 text-emerald-800" aria-live="polite">
        {{ formMessage }}
      </p>
    </form>

    <div class="mt-6 flex items-start gap-3 rounded-2xl bg-[#f9f5ff] px-4 py-3 text-xs leading-5 text-[#76698d]">
      <ShieldCheck class="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
      <span>Your account information is designed to stay private and protected.</span>
    </div>
  </div>
</template>
