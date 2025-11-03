<template>
  <div class="wrapper">
    <ExitModal :visible="modals.exit" @close="closeModals" />
    <NewCardModal
      :visible="modals.newCard"
      @close="closeModals"
      @create="createTask"
    />
    <TaskModal
      :visible="modals.task"
      :task="activeTask"
      @close="closeModals"
      @delete="deleteTask"
    />
    <BaseHeader
      :theme="theme"
      :settings-visible="settingsVisible"
      @open-new="openNewCard"
      @open-settings="openSettings"
      @toggle-theme="onToggleTheme"
      @open-exit="openExit"
      @close-settings="settingsVisible = false"
    />

    <main class="main">
      <div class="container">
        <div
          v-if="isLoading"
          class="loading-global"
          ref="loadingRef"
          tabindex="0"
        >
          <div class="spinner" aria-hidden="true"></div>
          <p class="loading-text">Данные загружаются</p>
        </div>

        <div v-else>
          <TaskDesk v-if="tasks.length">
            <TaskColumn v-for="col in columns" :key="col.id" :title="col.title">
              <Task
                v-for="task in tasksByColumn(col.id)"
                :key="task.id"
                :title="task.title"
                :date="task.date"
                :category="task.category"
                @open="openTask"
                :data-id="task.id"
              />
            </TaskColumn>
          </TaskDesk>

          <div v-else class="empty-state">Задач нет</div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { reactive, ref, onMounted, watch } from "vue";
import BaseHeader from "../components/BaseHeader.vue";
import TaskDesk from "../components/TaskDesk.vue";
import TaskColumn from "../components/TaskColumn.vue";
import Task from "../components/Task.vue";
import TaskModal from "../components/TaskModal.vue";
import NewCardModal from "../components/NewCardModal.vue";
import ExitModal from "../components/ExitModal.vue";

const columns = ref([
  { id: 1, title: "Без статуса" },
  { id: 2, title: "Нужно сделать" },
  { id: 3, title: "В работе" },
  { id: 4, title: "Тестирование" },
  { id: 5, title: "Готово" },
]);

const modals = reactive({ newCard: false, task: false, exit: false });
const settingsVisible = ref(false);
const theme = ref("light");
const activeTask = ref(null);
const isLoading = ref(true);
const loadingRef = ref(null);

function tasksByColumn(columnId) {
  return tasks.filter((t) => t.columnId === columnId);
}

function openNewCard() {
  modals.newCard = true;
}

function openTask(taskId) {
  const t = tasks.find((x) => x.id === taskId || x.id === Number(taskId));
  if (t) {
    activeTask.value = t;
    modals.task = true;
  }
}

function openExit() {
  modals.exit = true;
}

function openSettings(e) {
  if (e && e.stopPropagation) e.stopPropagation();
  settingsVisible.value = true;
}

function onToggleTheme(checked) {
  theme.value = checked ? "dark" : "light";
}

onMounted(() => {
  const saved = localStorage.getItem("app-theme");
  if (saved) {
    theme.value = saved;
  } else {
    const prefersDark =
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    theme.value = prefersDark ? "dark" : "light";
  }
  document.documentElement.setAttribute("data-theme", theme.value);
  // simulate loading
  if (loadingRef.value && loadingRef.value.focus) {
    // focus for accessibility while loading
    loadingRef.value.focus();
  }
  setTimeout(() => {
    isLoading.value = false;
  }, 800);
});

const tasks = reactive([
  {
    id: 101,
    topic: "Design",
    title: "Задача 1",
    date: "30.10.23",
    status: "open",
    category: "Web Design",
    columnId: 1,
  },
  {
    id: 102,
    topic: "Research",
    title: "Задача 2",
    date: "31.10.23",
    status: "open",
    category: "Research",
    columnId: 1,
  },
  {
    id: 103,
    topic: "Design",
    title: "Задача 3",
    date: "01.11.23",
    status: "open",
    category: "Web Design",
    columnId: 1,
  },
  {
    id: 104,
    topic: "Copy",
    title: "Задача 4",
    date: "02.11.23",
    status: "open",
    category: "Copywriting",
    columnId: 1,
  },
  {
    id: 105,
    topic: "Research",
    title: "Задача 5",
    date: "03.11.23",
    status: "open",
    category: "Research",
    columnId: 1,
  },
  {
    id: 201,
    topic: "Research",
    title: "Задача 6",
    date: "04.11.23",
    status: "open",
    category: "Research",
    columnId: 2,
  },
  {
    id: 301,
    topic: "Research",
    title: "Задача 7",
    date: "05.11.23",
    status: "in-progress",
    category: "Research",
    columnId: 3,
  },
  {
    id: 302,
    topic: "Copy",
    title: "Задача 8",
    date: "06.11.23",
    status: "in-progress",
    category: "Copywriting",
    columnId: 3,
  },
  {
    id: 303,
    topic: "Design",
    title: "Задача 9",
    date: "07.11.23",
    status: "in-review",
    category: "Web Design",
    columnId: 3,
  },
  {
    id: 401,
    topic: "Research",
    title: "Задача 10",
    date: "08.11.23",
    status: "testing",
    category: "Research",
    columnId: 4,
  },
  {
    id: 501,
    topic: "Research",
    title: "Задача 11",
    date: "09.11.23",
    status: "done",
    category: "Research",
    columnId: 5,
  },
]);

watch(theme, (val) => {
  document.documentElement.setAttribute("data-theme", val);
  localStorage.setItem("app-theme", val);
});

function closeModals() {
  modals.newCard = false;
  modals.task = false;
  modals.exit = false;
  activeTask.value = null;
}

function createTask(payload) {
  // payload: { title, date, category, columnId }
  const id = Date.now();
  tasks.push({ id, ...payload });
  closeModals();
}

function deleteTask(taskId) {
  const idx = tasks.findIndex(
    (t) => t.id === taskId || t.id === Number(taskId)
  );
  if (idx !== -1) tasks.splice(idx, 1);
  closeModals();
}
</script>

<style scoped>
.loading-global {
  display: flex;
  align-items: center;
  gap: 12px;
  justify-content: center;
  padding: 40px 0;
}
.spinner {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 3px solid rgba(86, 94, 239, 0.12);
  border-top-color: var(--accent);
  animation: spin 1s linear infinite;
}
.loading-text {
  margin: 0;
  color: var(--text-muted);
  font-size: 14px;
}

.empty-state {
  padding: 60px 0;
  text-align: center;
  color: var(--text-muted);
  font-size: 16px;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
