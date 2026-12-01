<script setup lang="ts">
import { ArrowLeft, Brain, HeartHandshake, Mic, ShieldCheck } from '@lucide/vue'

useHead({
  title: 'Sign In or Register | D4 Dementia',
  meta: [
    { name: 'description', content: 'Sign in or create a secure D4 Dementia account for personalized activities and connected support.' },
  ],
})
</script>

<template>
  <main class="relative min-h-screen overflow-hidden bg-[#f8f1ff]">
    <div class="absolute inset-0 bg-[radial-gradient(circle_at_10%_15%,rgba(216,190,255,0.58),transparent_32%),radial-gradient(circle_at_90%_80%,rgba(237,215,255,0.7),transparent_35%)]" aria-hidden="true" />

    <div class="relative z-10 mx-auto flex min-h-screen w-full max-w-[1440px] flex-col px-5 py-5 sm:px-8 lg:px-10 lg:py-8">
      <div class="flex items-center justify-between">
        <BrandLogo />
        <NuxtLink to="/" class="focus-ring inline-flex min-h-11 items-center gap-2 rounded-full border border-purple-200 bg-white/80 px-4 text-sm font-bold text-[#4f1fa2] transition hover:bg-white">
          <ArrowLeft class="h-4 w-4" aria-hidden="true" />
          Back to home
        </NuxtLink>
      </div>

      <div class="grid flex-1 items-center gap-10 py-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16 lg:py-14">
        <section class="hidden max-w-[560px] lg:block" aria-labelledby="auth-intro-heading">
          <p class="mb-4 inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white/70 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.16em] text-[#6f40b5]">
            <ShieldCheck class="h-4 w-4 text-emerald-600" aria-hidden="true" />
            Safe. Accessible. Multilingual.
          </p>
          <h1 id="auth-intro-heading" class="font-display text-5xl font-extrabold leading-[1.05] tracking-[-0.055em] text-[#281166] xl:text-6xl">
            Care that stays connected.
          </h1>
          <p class="mt-6 max-w-[470px] text-lg leading-8 text-[#66587d]">
            Sign in to keep your activities, progress, and support journey together in one calm, caring space.
          </p>

          <div class="mt-10 grid max-w-[490px] gap-4 sm:grid-cols-3">
            <div class="rounded-3xl border border-white/80 bg-white/65 p-4 shadow-sm">
              <Brain class="h-7 w-7 text-[#6929bf]" aria-hidden="true" />
              <p class="mt-4 text-sm font-extrabold leading-5 text-[#321767]">Personalized activities</p>
            </div>
            <div class="rounded-3xl border border-white/80 bg-white/65 p-4 shadow-sm">
              <Mic class="h-7 w-7 text-[#6929bf]" aria-hidden="true" />
              <p class="mt-4 text-sm font-extrabold leading-5 text-[#321767]">Voice-ready support</p>
            </div>
            <div class="rounded-3xl border border-white/80 bg-white/65 p-4 shadow-sm">
              <HeartHandshake class="h-7 w-7 text-[#6929bf]" aria-hidden="true" />
              <p class="mt-4 text-sm font-extrabold leading-5 text-[#321767]">Connected care</p>
            </div>
          </div>
        </section>

        <section class="flex justify-center lg:justify-end" aria-label="Account access form">
          <AuthCard />
        </section>
      </div>
    </div>
  </main>
</template>
