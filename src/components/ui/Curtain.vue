<script setup>
import { nextTick, onMounted, ref } from "vue"

const isLoading = ref(false)

onMounted(async () => {
  setTimeout(() => {
    isLoading.value = true
  }, 80)
})
</script>

<template>
  <div
      class="fixed inset-0 z-1 bg-black text-white origin-top curtainAnim"
      :class="isLoading ? 'scale-y-0' : 'scale-y-100'"
  >
  </div>
</template>

<style scoped>

</style>