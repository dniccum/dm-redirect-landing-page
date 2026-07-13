<script setup lang="ts">
import { computed, onMounted } from "vue";

const redirectUrl = computed<string>(() => {
  if (import.meta.env.VITE_REDIRECT_URL) {
    return import.meta.env.VITE_REDIRECT_URL;
  }
  return `https://dashboard.disciplesmade.com`
})

onMounted(() => {
  setTimeout(() => {
    window.location.href = redirectUrl.value;
  }, 1500)
})

</script>

<template>
  <main class="flex flex-1 bg-white lg:items-center font-sans antialiased">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16 pt-20 lg:pt-0 text-center flex flex-col items-center md:flex-row gap-12 md:gap-8 lg:gap-16 xl:gap-32">
      <div>
        <img alt="Disciples Made Logo" class="max-w-[180px] md:max-w-[300px]" src="./assets/disciples-made-logo.png" />
      </div>
      <div class="text-center w-full md:flex flex-col justify-center md:min">
        <h1 class="font-heading text-4xl lg:text-5xl text-dm-teal mb-2">We have moved.</h1>
        <p class="font-sans font-light text-dm-gray text-lg mb-6">We will redirect you shortly...</p>
        <p class="font-sans font-light text-dm-teal text-sm hover:text-dm-accent hover:underline italic">
          <a :href="redirectUrl" target="_blank">(Go Now)</a>
        </p>
      </div>
    </div>
  </main>
</template>

<style scoped>

</style>
