<script setup>
import programs from '@/assets/images/programs.jpg'
import {ref} from 'vue'
import elemScroller from '@/components/ui/ElemScroller.vue'
import display from '@/assets/icons/display.svg'
import CardScroller from "@/components/ui/CardScroller.vue"
import refresh from '@/assets/icons/refresh.svg'
import smile from '@/assets/icons/emotesmile.svg'

const data = ref([
  {
    leftSide: 'Разрешение',
    rightSide: '2560 x 1600 (QHD+)'
  },
  {
    leftSide: 'Частота обновления',
    rightSide: '165 Гц'
  },
  {
    leftSide: 'Время отклика',
    rightSide: '3 мс'
  },
  {
    leftSide: 'Яркость',
    rightSide: '400 нит'
  },
  {
    leftSide: 'Цветовой охват',
    rightSide: '100% DCI-P3'
  }
])

const dataCard = ref([
  {
    dataSVG: display,
    dataTitle: 'Точная цветопередача',
    dataText: 'Профессиональная калибровка цвета для работы с графикой'
  },
  {
    dataSVG: refresh,
    dataTitle: 'Высокая плавность',
    dataText: 'Частота 165 Гц для максимально плавного изображения'
  },
  {
    dataSVG: smile,
    dataTitle: 'Защита зрения',
    dataText: 'Технологии защиты глаз для комфортной работы'
  },
])
</script>

<template>
  <div
      v-show-elem="{ many: true, screens: 3 }"
      class="relative h-[300vh] bg-black"
  >
    <div
        v-scroll-side
        class="sticky top-0 rounded-xl h-screen p-4 2xl:p-8 flex flex-col items-center
        imageFresh justify-center "
        :style="{ backgroundImage: `url(${programs})` }"
    >
      <div class="overflow-hidden mb-2 2xl:mb-40">
        <div inner-elem class="bg-white/10 backdrop-blur-xs rounded-lg flex flex-col p-4 gap-2 2xl:gap-4">
          <div class="2xl:mb-4">
            <div class="text-xl 2xl:text-3xl text-white">OLED QHD+ DISPLAY</div>
            <div class="text-lg 2xl:text-xl text-gray-500 ">Профессиональный дисплей с расширенными возможностями</div>
          </div>
          <elem-scroller
              class="px-6 py-2"
              v-for="dat in data"
              :left-side="dat.leftSide"
              :right-side="dat.rightSide"
          />
        </div>
      </div>
      <div class="flex flex-col 2xl:flex-row gap-1 2xl:gap-8">
        <card-scroller
            v-for="datCard in dataCard"
            :data-svg="datCard.dataSVG"
            :data-text="datCard.dataText"
            :data-title="datCard.dataTitle"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
</style>