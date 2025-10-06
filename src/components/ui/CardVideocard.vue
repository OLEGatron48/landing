<script setup>
import displaySVG from '@/assets/icons/display.svg'
import ElemScroller from "@/components/ui/ElemScroller.vue"
import Headphones from "@/sections/Headphones.vue";

const props = defineProps({
  name: {
    required: true
  },
  svg: {
    required: true
  },
  image: {
    required: true
  },
  dataCard: {
    required: true
  }
})
</script>

<template>
    <div class="flex flex-col p-10 gap-6 bg-gray-900 rounded-lg border border-blue-500">
      <div class="flex items-center gap-4">
        <component :is="props.svg" />
        <span class="text-xl text-white font-bold text-center">{{ props.name }}</span>
      </div>
      <div class="flex flex-col gap-2">
        <ElemScroller
            v-for="dat in props.dataCard"
            :right-side="dat.rightSide"
            :left-side="dat.leftSide"
            :custom-class-left="'text-gray-400 font-medium'"
            :custom-class-right="'text-white font-meduium'"
        />
      </div>
      <div class="w-full h-40 rounded-lg imageFresh" :style="{ backgroundImage: `url(${props.image})` }"></div>
    </div>
</template>

<style scoped>

</style>