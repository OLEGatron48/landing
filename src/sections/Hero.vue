<script setup>
import heroImage from '@/assets/images/heroImage.jpg'
import Header from "@/components/layout/Header.vue"
import {onMounted, ref} from "vue"

const isVisible = ref(false)
const fillText = 'Красиво.Быстро.Надёжно.'
const displayedText = ref('')

const filledText = () => {
  let i = 0
  const speed = 100

  const interval = setInterval(() => {
    displayedText.value += fillText[i]

    if (fillText[i] === '.') displayedText.value += '\n'
    if (i+1 >= fillText.length) clearInterval(interval)

    i++
  }, speed)

}

onMounted(async () => {
  setTimeout(() => {
    isVisible.value = true
  }, 50)

  filledText()
})
</script>

<template>
  <div class="overflow-hidden">
    <div
        v-scroll-side
        class="origin-bottom pb-10 2xl:pb-30
        flex items-end h-screen imageFresh curtainAnim px-5 2xl:px-20"
        :class="isVisible ? 'scale-y-100' : 'scale-y-0'"
        :style="{ backgroundImage: `url(${heroImage})` }"
    >
      <div class="text-8xl font-black bg-gradient-to-r from-pink-300 to-red-900 bg-clip-text text-transparent
    whitespace-pre-line">{{ displayedText }}</div>
    </div>
  </div>
</template>

<style scoped>

</style>