<script setup lang="ts">
defineProps({
  dataSvg: {
    required: true
  },
  dataTitle: {
    required: true
  },
  dataText: {
    required: true
  }
})

</script>

<template>
  <div class="overflow-hidden">
    <div inner-elem class="flex flex-col justify-center items-center gap-2 w-96 2xl:h-50
        bg-white/10 backdrop-blur-xs px-8 rounded-lg py-4">
      <component :is="dataSvg" class="hidden 2xl:block"/>
      <span class="text-xl text-white">{{ dataTitle }}</span>
      <span class="hidden 2xl:block text-gray-500">{{ dataText }}</span>
    </div>
  </div>
</template>

<style scoped>

</style>