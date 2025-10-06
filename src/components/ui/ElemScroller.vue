<script setup>

const props = defineProps({
  leftSide: {
    required: true
  },
  rightSide: {
    required: true
  },
  customClassLeft: {
    default: false
  },
  customClassRight: {
    default: false
  }
})

</script>

<template>
  <div class="flex justify-between bg-gray-900 rounded-lg">
    <span
        :class="props.customClassLeft || 'text-white 2xl:font-medium'"
    >
      {{ props.leftSide }}
    </span>
    <div
        :class="props.customClassRight
         ||
          'text-white 2xl:font-medium 2xl:py-px 2xl:px-3 2xl:bg-gradient-to-r 2xl:from-blue-400 2xl:to-purple-700 2xl:rounded-lg'"
    >
      {{ props.rightSide }}
    </div>
  </div>
</template>

<style scoped>

</style>