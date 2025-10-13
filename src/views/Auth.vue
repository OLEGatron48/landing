<script setup lang="ts">
import Arrow from '@/assets/icons/arrow-u-up-left-svgrepo-com.svg'
import Lock from '@/assets/icons/lock-svgrepo-com.svg'
import { ref } from "vue";
import TextAndInput from '@/components/ui/TextAndInput.vue';
import { useRouter } from 'vue-router'; // Импортируем useRouter

const router = useRouter(); // Получаем экземпляр роутера

const mode = ref(0);
const loading = ref(false)
const error = ref(null)
const user = ref(null)

// Данные формы
const formData = ref({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: ''
});

// Константа с полями формы
const formFields = {
  login: [
    { title: 'Email', placeholder: 'Введите ваш email', type: 'email', key: 'email' },
    { title: 'Пароль', placeholder: 'Введите ваш пароль', type: 'password', key: 'password' }
  ],
  register: [
    { title: 'Имя', placeholder: 'Введите ваше имя', type: 'text', key: 'firstName' },
    { title: 'Фамилия', placeholder: 'Введите вашу фамилию', type: 'text', key: 'lastName' },
    { title: 'Email', placeholder: 'Введите ваш email', type: 'email', key: 'email' },
    { title: 'Телефон', placeholder: 'Введите ваш телефон', type: 'tel', key: 'phone' },
    { title: 'Пароль', placeholder: 'Придумайте пароль', type: 'password', key: 'password' },
    { title: 'Подтвердите пароль', placeholder: 'Повторите пароль', type: 'password', key: 'confirmPassword' }
  ]
};

// Обработчик отправки формы
const handleSubmit = () => {
  if (mode.value === 0) {
    console.log('Вход:', {
      email: formData.value.email,
      password: formData.value.password
    });
  } else {
    console.log('Регистрация:', formData.value);
  }
};

async function submitForm() {
  error.value = null

  // Проверка пароля при регистрации
  if (mode.value === 1 && formData.value.password !== formData.value.confirmPassword) {
    error.value = 'Пароли не совпадают'
    return
  }

  loading.value = true

  try {
    const url =
        mode.value === 0
            ? 'http://127.0.0.1:3000/api/auth/login'
            : 'http://127.0.0.1:3000/api/auth/register'


    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...formData.value }),
    })

    const result = await response.json()

    if (!response.ok) {
      error.value = result.message || 'Ошибка сервера'
      loading.value = false
      return
    }

    user.value = result.user || result
    loading.value = false

    localStorage.setItem('accessToken', result.accessToken);

    await router.push({
      path: '/profile',
      query: {
        userId: user.value.id
      }
    })

  } catch (err) {
    error.value = 'Ошибка сети или сервера'
    loading.value = false
    console.error(err)
  }


}

</script>

<template>
  <div class="flex flex-col justify-center items-center gap-4 py-20">
    <div class="w-1/3 flex">
      <div class="flex gap-4 hover:bg-gray-600/20 rounded-lg p-4 transition-all cursor-pointer">
        <Arrow class="w-6 h-6"/>
        <router-link to="/">
          <span class="font-semibold text-white">На главную</span>
        </router-link>
      </div>
    </div>

    <div class="px-5 py-10 border border-gray-600 rounded-lg bg-zinc-950 flex flex-col items-center gap-4 w-1/3">
      <div class="p-2 bg-white rounded-lg">
        <Lock class="w-6 h-6"/>
      </div>
      <span class="text-white text-3xl">Добро пожаловать</span>
      <span class="text-gray-600 text-xl text-center">Войдите в свой аккаунт или создайте новый</span>

      <!-- Вкладки Вход / Регистрация -->
      <div class="flex justify-around w-full bg-zinc-700 rounded-lg p-2">
        <span
            v-for="(name, id) in ['Вход', 'Регистрация']"
            :key="id"
            class="cursor-pointer font-semibold transition-colors hover:text-white text-gray-300"
            :class="{ 'text-white': mode === id }"
            @click="mode = id"
        >
          {{ name }}
        </span>
      </div>

      <!-- Форма через v-for -->
      <div class="flex flex-col gap-4 w-full">
          <!-- Поля для входа -->
          <TextAndInput v-if="!mode"
              v-for="field in formFields.login"
              :key="field.key"
              :title="field.title"
              :placeholder="field.placeholder"
              :type="field.type"
              v-model="formData[field.key]"
              class="w-full"
          />

        <template v-else>
          <!-- Поля для регистрации -->
          <div
               class="gap-4"
               :key="field.key"
               v-for="field in formFields.register">
            <TextAndInput
                :title="field.title"
                :placeholder="field.placeholder"
                :type="field.type"
                v-model="formData[field.key]"
            />
          </div>
        </template>
      </div>

      <!-- Кнопка отправки -->
      <div
          @click="submitForm"
          class="text-center mt-10 bg-white w-full text-black p-3 rounded-lg hover:brightness-80 transition-all font-semibold cursor-pointer"
      >
        {{ mode === 0 ? 'Войти' : 'Зарегистрироваться' }}
      </div>
    </div>
  </div>
</template>

<style scoped>
</style>