<script setup>
import Header from "@/components/layout/Header.vue";


</script>

<template>
  <router-view v-slot="{ Component }">
    <transition name="fade">
      <component :is="Component" />
    </transition>
  </router-view>

</template>

<style scoped>
</style>
