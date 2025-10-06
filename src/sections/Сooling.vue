<script setup>
import RightAndLeft from "@/components/layout/RightAndLeft.vue";
import {ref} from "vue";
import coolingSystem from '@/assets/images/woliul-hasan-d328-T8BifU-unsplash.jpg'

const data = ref([
  {
    name: 'Продвинутая система охлаждения',
    description: 'Инновационная технология охлаждения для максимальной производительности даже при экстремальных нагрузках.',
    image: coolingSystem,
    dataSides: [
      {
        leftSide: 'Технология',
        rightSide: 'Vapor Chamber'
      },
      {
        leftSide: 'Вентиляторы',
        rightSide: 'Dual AeroBlade 3D'
      },
      {
        leftSide: 'Термопаста',
        rightSide: 'Liquid Metal'
      },
      {
        leftSide: 'Режимы',
        rightSide: 'AI Smart Control'
      },
    ]
  }
])
</script>

<template>
<div  v-slide-to="'l'" class="bg-black">
  <right-and-left
      is-reverse="true"
      :name="data[0].name"
      :description="data[0].description"
      :data-sides="data[0].dataSides"
      :image="data[0].image"
  />
</div>
</template>

<style scoped>

</style>