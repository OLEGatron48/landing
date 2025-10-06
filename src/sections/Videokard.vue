<script setup>
import { ref } from "vue"
import cardVideocard from '@/components/ui/CardVideocard.vue'
import lightning from '@/assets/icons/lightning-svgrepo-com.svg'
import processor from '@/assets/icons/processor-svgrepo-com.svg'
import videcardLaptop from '@/assets/images/high-angle-laptop-hard-drive-arrangement.jpg'
import processorImage from '@/assets/images/smart-mikrocip-fon-na-tehnologii-krupnym-planom-materinskoi-platy.jpg'


const data = ref([
  {
    id: 0,
    dataCard: [
      {
        name: 'Графическая система',
        svgIcon: lightning,
        image: videcardLaptop,
        dataText: [
          {
            leftSide: 'Видеокарта',
            rightSide: 'NVIDIA RTX 4080 16GB'
          },
          {
            leftSide: 'CUDA ядра',
            rightSide: '9728'
          },
          {
            leftSide: 'Ray Tracing',
            rightSide: '3-го поколения'
          },
          {
            leftSide: 'DLSS',
            rightSide: '3.0 AI'
          },
        ],
      }
    ]
  },
  {
    id: 1,
    dataCard: [
      {
        name: 'Процессор и память',
        svgIcon: processor,
        image: processorImage,
        dataText: [
          {
            leftSide: 'Процессор',
            rightSide: 'Intel Core i9-13900H'
          },
          {
            leftSide: 'Ядра/Потоки',
            rightSide: '14 ядер / 20 потоко'
          },
          {
            leftSide: 'Оперативная память',
            rightSide: '64GB DDR5 5200MHz'
          },
          {
            leftSide: 'Накопитель',
            rightSide: '2TB NVMe SSD Gen4'
          },
        ],
      }
    ]
  },
])
</script>

<template>
<div
    v-background-illumination
    v-show-elem="{ many: true, screens: 1 }"
    v-slide-to="'l'"
    class="2xl:h-screen transition-all duration-900">
  <div class="flex flex-col justify-center items-center p-15">
    <div
        v-show-elem
        class="flex overflow-hidden gap-2 text-white text-4xl mb-2"
    >Непревзойденная производительность</div>
    <div
      v-show-elem
      class="flex overflow-hidden gap-1 text-gray-700 text-xl mb-30"
    >Мощь и скорость для самых требовательных задач</div>
    <div class="flex  flex-col 2xl:flex-row gap-8 w-full items-center justify-center">
      <div
          v-for="dat in data"
          :key="dat.id"
          class="overflow-hidden w-full 2xl:w-1/4"
      >
        <cardVideocard
            :name="dat.dataCard[0].name"
            :data-card="dat.dataCard[0].dataText"
            :svg="dat.dataCard[0].svgIcon"
            :image="dat.dataCard[0].image"
            inner-elem
        />
      </div>
    </div>
  </div>
</div>
</template>

<style>

</style>