<script setup>
import ElemScroller from "@/components/ui/ElemScroller.vue";
import laptop from '@/assets/images/laptop.jpg'
import {ref} from "vue";

const props = defineProps({
  isReverse: {
    default: false
  },
  name: {
    required: true
  },
  description: {
    required: true
  },
  dataSides: {
    required: true
  },
  image: {
    required: true
  }
})


</script>

<template>
<div v-show-elem="{ many: true, screens: 1 }" class="flex flex-col min-h-[80vh]
     2xl:flex-row 2xl:h-screen px-4 py-30 2xl:p-40 2xl:gap-8 gap-4"
     :class="{ '2xl:flex-row-reverse': props.isReverse }">
    <div class="flex flex-col w-full 2xl:w-1/2 ">
      <div
          v-show-elem
          class="flex gap-2 overflow-hidden text-white text-4xl font-semibold"
      >{{ props.name }}</div>
      <div
          v-show-elem
          class="flex gap-2 overflow-hidden text-gray-400 text-2xl font-semibold wrap-break-word mt-2 mb-10"
      >{{ props.description }}</div>
      <div class="flex flex-col gap-4">
        <div
            v-for="data in props.dataSides"
            class="overflow-hidden"
        >
          <elem-scroller
              inner-elem
              class="px-6 py-2"
              :right-side="data.rightSide"
              :left-side="data.leftSide"
              custom-class-left="text-gray-600 font bold"
              custom-class-right="text-white font-bold"
          />
        </div>
      </div>
    </div>
    <div
        v-show-scale
        class="imageFresh w-full h-[300px] 2xl:h-full 2xl:w-1/2 rounded-xl
                transition-all duration-50 hover:scale-101"
         :style="{ backgroundImage: `url(${props.image})` }"
    >
    </div>
</div>
</template>

<style scoped>

</style>