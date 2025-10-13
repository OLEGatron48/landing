<script setup>
import { ref, watch, onMounted } from "vue";

const data = ref('')

const props = defineProps({
  title: String,
  placeholder: String,
  type: String,
  modelValue: {
    required: false,
    default: ''
  }
})

const emit = defineEmits(['update:modelValue'])

// Устанавливаем начальное значение при монтировании
onMounted(() => {
  data.value = props.modelValue || ''
})

// Отслеживаем изменения в input и эмитим наружу
watch(data, (newValue) => {
  emit('update:modelValue', newValue)
})

// Отслеживаем изменения извне ТОЛЬКО если значение действительно изменилось
watch(() => props.modelValue, (newValue) => {
  // Важно: обновляем data только если значение действительно отличается
  // Это предотвращает бесконечный цикл
  if (newValue !== data.value) {
    data.value = newValue || ''
  }
}, { immediate: true })
</script>

<template>
  <div class="flex flex-col gap-2 w-full">
    <span class="text-white font-semibold">{{ props.title }}</span>
    <input
        :type="props.type"
        v-model="data"
        :placeholder="props.placeholder"
        class="bg-zinc-800 p-2 rounded-lg text-white outline-none focus:ring-4 focus:ring-gray-600/50 transition-all"
    />
  </div>
</template>