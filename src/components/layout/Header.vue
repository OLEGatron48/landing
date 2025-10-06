<script setup>
import Logo from '@/assets/icons/logo.svg'
import {ref} from "vue";

const headerWheel = ref()

window.addEventListener('wheel', (e) => {
  if (e.deltaY > 0)
    headerWheel.value.style.transform = 'translateY(-100px)'
  else
    headerWheel.value.style.transform = 'translateY(0px)'
})
</script>

<template>
  <div
      ref="headerWheel"
      class="fixed top-0 z-15 flex w-screen
      justify-between px-15 py-5 text-white origin-left curtainAnim
      transition-all duration-300"
  >
    <Logo class="fill-black w-15 h-15 cursor-pointer"/>
    <div class="btn">
      Заказать сейчас
    </div>
  </div>
</template>

<style scoped>

</style>