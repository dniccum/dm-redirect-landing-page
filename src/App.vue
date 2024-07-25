<script setup lang="ts">
import { computed, onMounted } from "vue";

const redirectUrl = computed<string>(() => {
  if (import.meta.env.VITE_REDIRECT_URL) {
    return import.meta.env.VITE_REDIRECT_URL;
  }
  return `https://app.thecultivateapp.com`
})

onMounted(() => {
  setTimeout(() => {
    window.location.href = redirectUrl.value;
  }, 1500)
})

</script>

<template>
  <main class="flex flex-1 bg-[#2e4135] lg:items-center font-sans antialiased">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16 pt-20 lg:pt-0 text-center flex flex-col items-center md:flex-row gap-12 md:gap-8 lg:gap-16 xl:gap-32">
      <div>
        <img alt="Cultivate Logo" class="max-w-[180px] md:max-w-[300px]" src="./assets/cultivate-logo.svg" />
      </div>
      <div class="text-center w-full md:flex flex-col justify-center md:min">
        <h1 class="font-serif text-4xl lg:text-5xl text-white mb-2">We have moved.</h1>
        <p class="font-sans font-300 text-[#F2F0E9] text-lg mb-6">We will redirect you shortly...</p>
        <p class="font-sans font-300 text-[#E9F9D3] text-sm hover:underline italic">
          <a :href="redirectUrl" target="_blank">(Go Now)</a>
        </p>
      </div>
    </div>
  </main>
</template>

<style scoped>

</style>
