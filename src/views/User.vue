<script setup>
import { onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import TextAndInput from "@/components/ui/TextAndInput.vue";

const router = useRouter();
const userId = ref(null);
const accessToken = ref(null);
const user = ref({});
const searchId = ref("");
const searchError = ref("");
const allUsers = ref([]); // <-- список всех пользователей
const allUsersError = ref("");

const navItems = [{ name: "Профиль" }];



const formFields = {
  profile: [
    { key: "firstName", title: "Имя", placeholder: "Введите имя", type: "text" },
    { key: "lastName", title: "Фамилия", placeholder: "Введите фамилию", type: "text" },
    { key: "email", title: "Email", placeholder: "Введите email", type: "email" },
    { key: "phone", title: "Телефон", placeholder: "+7 (___) ___-__-__", type: "tel" },
  ],
};

const formData = ref({
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  admin: ""
});

function loadUser(id) {
  if (!id) return;

  fetch(`http://127.0.0.1:3000/api/auth/user/${id}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken.value}`,
    },
  })
      .then((res) => res.json())
      .then((result) => {
        if (result.success === false || !result.user) {
          searchError.value = "Пользователь не найден";
          user.value = {};
          return;
        }

        searchError.value = "";
        user.value = result.user;

        formData.value = {
          firstName: user.value.firstName || "",
          lastName: user.value.lastName || "",
          email: user.value.email || "",
          phone: user.value.phone || "",
          birthDate: user.value.birthDate || "",
          gender: user.value.gender || "",
        };
      })
      .catch((err) => {
        console.error(err);
        searchError.value = "Ошибка при запросе";
      });
}

// 🔹 Получение всех пользователей (только если admin)
function loadAllUsers() {
  accessToken.value = localStorage.getItem("accessToken");

  fetch(`http://127.0.0.1:3000/api/auth/users/${user.value.id}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken.value}`,
    },
  })
      .then((res) => res.json())
      .then((result) => {
        if (!result.success || !Array.isArray(result.users)) {
          allUsersError.value = "Ошибка при получении списка";
          allUsers.value = [];
          return;
        }
        allUsersError.value = "";
        allUsers.value = result.users;
      })
      .catch((err) => {
        console.error(err);
        allUsersError.value = "Ошибка при запросе";
      });
}

const deleteUser = (id) => {
  fetch(`http://127.0.0.1:3000/api/auth/delete/${id}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken.value}`,
    },
  })
      .then((res) => res.json())
      .then((result) => {
        if (!result.success) {
          allUsersError.value = "Не удалось удалить";
          return;
        }

        loadAllUsers()
      })
      .catch((err) => {
        console.error(err);
        allUsersError.value = "Ошибка при запросе";
      });
}


onMounted(() => {
  userId.value = router.currentRoute.value.query.userId;
  accessToken.value = localStorage.getItem("accessToken");


  if (userId.value) loadUser(userId.value);
});
</script>

<template>
  <div class="h-screen bg-black text-white flex">
    <!-- Левая панель -->
    <aside class="w-80 bg-[#111] flex flex-col items-center py-8 border-r border-gray-800">
      <div class="w-24 h-24 rounded-full bg-gray-700 flex items-center justify-center text-2xl font-bold mb-4">
        {{ user.firstName }}{{ user.lastName }}
      </div>
      <div class="text-lg font-semibold">{{ user.firstName }} {{ user.lastName }}</div>
      <div class="text-gray-400 text-sm mb-8">{{ user.email }}</div>

      <div class="mt-auto border-t border-gray-800 w-full text-center pt-6">
        <div class="text-red-500 flex items-center justify-center gap-2 hover:text-red-400 transition cursor-pointer">
           Выйти
        </div>
      </div>
    </aside>

    <!-- Правая часть -->
    <main class="flex-1 bg-[#0b0b0b] p-10 overflow-y-auto">
      <!-- Поиск по ID -->
      <div class="bg-[#111] border border-gray-800 rounded-xl p-4 mb-8 flex items-center gap-4">
        <input
            v-model="searchId"
            placeholder="Введите ID пользователя..."
            class="bg-[#1a1a1a] border border-gray-700 rounded p-2 flex-1 text-white outline-none focus:border-gray-500"
        />
        <div
            @click="loadUser(searchId)"
            class="bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded transition cursor-pointer"
        >
          Найти
        </div>
      </div>

      <p v-if="searchError" class="text-red-500 mb-4">{{ searchError }}</p>

      <!-- Меню -->
      <div class="border-b border-gray-800 mb-6 flex gap-10 text-gray-400">
        <div
            v-for="(item, index) in navItems"
            :key="index"
            class="pb-2 cursor-pointer hover:text-white"
            :class="item.name === 'Профиль' ? 'border-b-2 border-white text-white' : ''"
        >
          {{ item.name }}
        </div>
      </div>

      <!-- Основная карточка -->
      <div class="bg-[#111] p-8 rounded-xl border border-gray-800">

        <div class="grid grid-cols-2 gap-6">
          <TextAndInput
              v-for="field in formFields.profile"
              :key="field.key"
              :title="field.title"
              :placeholder="field.placeholder"
              :type="field.type"
              :model-value="user[field.key]"
              v-model="formData[field.key]"
              class="w-full"
          />
        </div>

        <p class="text-gray-500 text-sm mt-8">Участник с 15 января 2023 г.</p>
      </div>

      <!-- Если админ — показать кнопку "Получить всех пользователей" -->
      <div v-if="user.admin" class="mt-10 bg-[#111] border border-gray-800 p-6 rounded-xl">
        <h2 class="text-lg font-semibold mb-4">Панель администратора</h2>

        <div
            @click="loadAllUsers"
            class="bg-blue-700 hover:bg-blue-600 px-4 py-2 rounded transition cursor-pointer inline-block"
        >
          Получить всех пользователей
        </div>

        <p v-if="allUsersError" class="text-red-500 mt-2">{{ allUsersError }}</p>

        <div v-if="allUsers.length" class="mt-6">
          <h3 class="text-gray-300 mb-2">Список пользователей:</h3>
          <div class="space-y-2">
            <div
                v-for="usr in allUsers"
                :key="usr.id"
                class="border-b border-gray-700 pb-2 text-gray-400"
            >
              <div class="cursor-pointer" @click="deleteUser(usr.id)">
                <b>{{ usr.id }}</b> — {{ usr.firstName }} {{ usr.lastName }} ({{ usr.email }})
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<style scoped>
input[disabled] {
  opacity: 0.7;
  cursor: not-allowed;
}
</style>
