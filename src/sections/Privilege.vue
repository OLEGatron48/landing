<script setup>
import Card from '@/components/ui/Card.vue'
import Screen from '@/assets/images/screen.jpg'
import Laptop from '@/assets/images/laptop.jpg'
import Speed from '@/assets/images/speed.jpg'
import {ref} from "vue";
import interest from "@/directives/interest.js";

const cards = ref([
  {
    image: Screen,
    title: 'Экран с кристальной чёткостью',
    text: 'Живое изображение которое не забудешь'
  },
  {
    image: Laptop,
    title: '24 часа свободы от подзарядки',
    text: 'Работай. Играй. Без остановки.'
  },
  {
    image: Speed,
    title: 'Новый стандарт портативной силы',
    text: 'В 2 раза мощнее конкурентов'
  }
])
</script>

<template>
    <div v-slide-to="'r'" class="2xl:h-screen p-15 bg-black">
      <div v-scroll-side class="flex flex-col gap-4">
        <div v-show-elem class="flex overflow-hidden gap-[10px] text-7xl text-white">Экран 2K с кристальной чёткостью</div>
        <div v-show-elem class="flex overflow-hidden gap-[10px] text-3xl text-gray-600">Картинка, которую не забудешь</div>
        <div
            class="grid gird-rows-4 2xl:grid-cols-4  grid-cols-1 2xl:grid-rows-1 gap-y-4 2xl:gap-x-4 mt-15 text-white"
        >
          <Card
              v-show-scale
              v-for="(card, i) in cards"
              :key="i"
              :image="card.image"
              :title="card.title"
              :text="card.text"
              class="h-150"
              :class="{ 'row-span-2 md:col-span-2': i === 1 }"
          />
        </div>
      </div>
    </div>
</template>

<style scoped>

</style>