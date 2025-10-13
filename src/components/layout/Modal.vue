<script setup>
import { ref, reactive } from 'vue'

const emit = defineEmits('close-modal')
const mode = ref(0) // 0 - Вход, 1 - Регистрация
const loading = ref(false)
const error = ref(null)

// Данные формы
const formData = reactive({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: ''
})

// Данные авторизованного пользователя
const user = ref(null)
// Список всех пользователей (только для админа)
const usersList = ref([])

async function submitForm() {
  error.value = null

  // Проверка пароля при регистрации
  if (mode.value === 1 && formData.password !== formData.confirmPassword) {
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
      body: JSON.stringify(formData)
    })

    const result = await response.json()

    console.log(result)

    if (!response.ok) {
      error.value = result.message || 'Ошибка сервера'
      loading.value = false
      return
    }

    user.value = result.user || result
    loading.value = false

    // Если админ — получаем список всех пользователей
    // if (user.value?.admin) {
    //   fetchUsers(result.accessToken)
    // }

  } catch (err) {
    error.value = 'Ошибка сети или сервера'
    loading.value = false
    console.error(err)
  }
}

// Сброс формы при смене вкладки
function resetForm() {
  formData.firstName = ''
  formData.lastName = ''
  formData.email = ''
  formData.phone = ''
  formData.password = ''
  formData.confirmPassword = ''
  error.value = null
}

// Logout
function logout() {
  user.value = null
  usersList.value = []
  resetForm()
}

// Получение всех пользователей (для админа)
async function fetchUsers(token) {
  try {
    const response = await fetch(`http://127.0.0.1:3000/api/auth/users/${user.value.id}`, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      }
    })

    const result = await response.json()

    if (response.ok) {
      usersList.value = result.users || []
    }
  } catch (err) {
    console.error('Ошибка при загрузке пользователей', err)
  }
}
</script>

<template>
  <div
      class="fixed inset-0 z-20 bg-gray-900/50 flex justify-center items-center"
      @click="emit('close-modal')"
  >
    <div
        class="bg-black p-5 rounded-xl w-2/3 flex flex-col gap-5 border border-gray-600"
        @click.stop
    >
      <!-- Вкладки Вход / Регистрация -->
      <div v-if="!user" class="flex justify-around bg-zinc-700 rounded-lg p-2">
      <span
          v-for="(name, id) in ['Вход', 'Регистрация']"
          :key="id"
          class="cursor-pointer font-semibold transition-colors hover:text-white text-gray-300"
          :class="{ 'text-white': mode === id }"
          @click="mode=id; resetForm()"
      >
        {{ name }}
      </span>
      </div>

      <!-- Ошибка -->
      <div v-if="error" class="text-red-500 font-semibold text-center">{{ error }}</div>

      <!-- Если пользователь авторизован -->
      <div v-if="user" class="flex flex-col gap-4 text-white">
        <h2 class="text-lg font-bold">Текущий пользователь:</h2>
        <div><strong>Имя:</strong> {{ user.firstName }}</div>
        <div><strong>Фамилия:</strong> {{ user.lastName }}</div>
        <div><strong>Email:</strong> {{ user.email }}</div>
        <div v-if="user.phone"><strong>Телефон:</strong> {{ user.phone }}</div>

        <button
            class="bg-red-500 text-white py-2 px-4 rounded-lg mt-3 hover:brightness-90 transition-all"
            @click="logout"
        >
          Выйти
        </button>

        <!-- Список всех пользователей для админа -->
        <div v-if="user.admin" class="mt-5">
          <h3 class="text-lg font-bold mb-2">Все пользователи:</h3>
          <ul class="list-disc pl-5 space-y-1 text-white">
            <li v-for="u in usersList" :key="u.id">
              {{ u.firstName }} {{ u.lastName }} — {{ u.email }}
            </li>
          </ul>
        </div>
      </div>

      <!-- Форма Входа -->
      <div v-else-if="mode === 0" class="flex flex-col gap-4">
        <div class="flex flex-col gap-2">
          <span class="text-white font-semibold">Email</span>
          <input
              type="text"
              v-model="formData.email"
              placeholder="your@email.com"
              class="bg-zinc-800 p-2 rounded-lg text-white outline-none focus:ring-4 focus:ring-gray-600/50 transition-all"
          />
        </div>
        <div class="flex flex-col gap-2">
          <span class="text-white font-semibold">Пароль</span>
          <input
              type="password"
              v-model="formData.password"
              placeholder="••••••••"
              class="bg-zinc-800 p-2 rounded-lg text-white outline-none focus:ring-4 focus:ring-gray-600/50 transition-all"
          />
        </div>
        <button
            :disabled="loading"
            @click="submitForm"
            class="bg-white text-black py-3 rounded-lg font-semibold hover:brightness-90 transition-all mt-5"
        >
          {{ loading ? 'Загрузка...' : 'Войти' }}
        </button>
      </div>

      <!-- Форма Регистрации -->
      <div v-else class="flex flex-col gap-4">
        <div class="flex gap-4">
          <div class="flex flex-col gap-2 w-full">
            <span class="text-white font-semibold">Имя</span>
            <input
                type="text"
                v-model="formData.firstName"
                placeholder="Александр"
                class="bg-zinc-800 p-2 rounded-lg text-white outline-none focus:ring-4 focus:ring-gray-600/50 transition-all"
            />
          </div>
          <div class="flex flex-col gap-2 w-full">
            <span class="text-white font-semibold">Фамилия</span>
            <input
                type="text"
                v-model="formData.lastName"
                placeholder="Петров"
                class="bg-zinc-800 p-2 rounded-lg text-white outline-none focus:ring-4 focus:ring-gray-600/50 transition-all"
            />
          </div>
        </div>

        <div class="flex flex-col gap-2 w-full">
          <span class="text-white font-semibold">Email</span>
          <input
              type="text"
              v-model="formData.email"
              placeholder="your@email.com"
              class="bg-zinc-800 p-2 rounded-lg text-white outline-none focus:ring-4 focus:ring-gray-600/50 transition-all"
          />
        </div>

        <div class="flex flex-col gap-2 w-full">
          <span class="text-white font-semibold">Телефон</span>
          <input
              type="text"
              v-model="formData.phone"
              placeholder="+7 (999) 999-99-99"
              class="bg-zinc-800 p-2 rounded-lg text-white outline-none focus:ring-4 focus:ring-gray-600/50 transition-all"
          />
        </div>

        <div class="flex flex-col gap-2 w-full">
          <span class="text-white font-semibold">Пароль</span>
          <input
              type="password"
              v-model="formData.password"
              placeholder="••••••••"
              class="bg-zinc-800 p-2 rounded-lg text-white outline-none focus:ring-4 focus:ring-gray-600/50 transition-all"
          />
        </div>

        <div class="flex flex-col gap-2 w-full">
          <span class="text-white font-semibold">Подтвердите пароль</span>
          <input
              type="password"
              v-model="formData.confirmPassword"
              placeholder="••••••••"
              class="bg-zinc-800 p-2 rounded-lg text-white outline-none focus:ring-4 focus:ring-gray-600/50 transition-all"
          />
        </div>

        <button
            :disabled="loading"
            @click="submitForm"
            class="bg-white text-black py-3 rounded-lg font-semibold hover:brightness-90 transition-all mt-5"
        >
          {{ loading ? 'Загрузка...' : 'Создать аккаунт' }}
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Можно добавить дополнительные стили */
</style>
