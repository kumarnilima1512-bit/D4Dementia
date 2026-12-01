<script setup lang="ts">
withDefaults(
  defineProps<{
    compact?: boolean
  }>(),
  {
    compact: false,
  },
)

const customLogoAvailable = ref(true)
const customLogoPath = '/images/logo.png'

const handleLogoError = () => {
  customLogoAvailable.value = false
}
</script>

<template>
  <a href="#top" class="group inline-flex items-center gap-3 focus-ring" aria-label="D4 Dementia home">
    <img
      v-if="customLogoAvailable"
      :src="customLogoPath"
      alt="D4 Dementia"
      class="h-14 w-auto max-w-[280px] shrink-0 object-contain object-left transition-transform duration-300 group-hover:scale-[1.02] sm:h-16"
      @error="handleLogoError"
    >
    <template v-else>
      <!-- <img
        src="/brand-mark.svg"
        alt=""
        class="h-11 w-11 shrink-0 transition-transform duration-300 group-hover:scale-105 sm:h-12 sm:w-12"
      > -->
      <span :class="compact ? 'hidden sm:block' : 'block'">
        <span class="block font-display text-lg font-extrabold leading-none text-[#2B145C] sm:text-xl">D4 Dementia</span>
        <span class="mt-1 block text-[10px] font-bold uppercase tracking-[0.15em] text-purple-600">Care today. Better tomorrow.</span>
      </span>
    </template>
  </a>
</template>
