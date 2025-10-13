<script setup>
import Logo from '@/assets/icons/logo.svg'
import UserSVG from '@/assets/icons/user-svgrepo-com.svg'
import Modal from '@/components/layout/Modal.vue'
import {ref} from "vue";

const headerWheel = ref()
const showModal = ref(false)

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
    <div class="flex gap-8 justify-center items-center">
      <router-link to="/auth" >
        <UserSVG class="h-6 w-6 cursor-pointer"/>
      </router-link>
      <div class="btn">
        Заказать сейчас
      </div>
    </div>
  </div>
</template>

<style scoped>

</style>