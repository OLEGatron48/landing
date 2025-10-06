<script setup>
defineProps({
  image: {
    required: true
  },
  title: {
    required: true
  },
  text: {
    required: true
  }
})
</script>

<template>
  <div class="overflow-hidden rounded-4xl">
    <div
        class="imageFresh flex flex-col p-6 gap-6 justify-end
    hover:scale-102 transition-transform duration-300 w-full h-full"
        :style="{ backgroundImage: `url(${image})` }"
    >
      <span class="text-3xl">{{ title }}</span>
      <span class="text-3xl text-gray-400">{{ text }}</span>
    </div>
  </div>

</template>

<style scoped>

</style>