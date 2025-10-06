<script setup>
import rightAndLeft from '@/components/layout/RightAndLeft.vue'
import {ref} from "vue";
import audio from '@/assets/images/scena-svazannaa-s-3d-muzykoi.jpg'

const data = ref([
  {
    name: 'Премиальная аудиосистема',
    description: 'Погрузитесь в мир профессионального звука с продвинутой аудиосистемой, настроенной экспертами.',
    image: audio,
    dataSides: [
      {
        leftSide: 'Динамики',
        rightSide: '6 динамиков Hi-Fi'
      },
      {
        leftSide: 'Сабвуфер',
        rightSide: 'Dual Force-Cancelling'
      },
      {
        leftSide: 'Технология',
        rightSide: 'DTS:X Ultra'
      },
      {
        leftSide: 'Микрофоны',
        rightSide: 'AI Noise Cancellation'
      },
    ]
  }
])
</script>

<template>
<div v-background-illumination v-slide-to="'r'">
  <right-and-left
    :name="data[0].name"
    :description="data[0].description"
    :data-sides="data[0].dataSides"
    :image="data[0].image"
  />
</div>
</template>

<style scoped>

</style>