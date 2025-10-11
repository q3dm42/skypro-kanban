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
    <UserSettings
      :visible="settingsVisible"
      :theme="theme"
      @toggle-theme="onToggleTheme"
      @open-exit="openExit"
    />

    <BaseHeader
      :theme="theme"
      @open-new="openNewCard"
      @open-settings="openSettings"
    />

    <main class="main">
      <div class="container">
        <TaskDesk>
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
import UserSettings from "../components/UserSettings.vue";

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

function openSettings() {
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
});

const tasks = reactive([
  {
    id: 101,
    title: "Название задачи",
    date: "30.10.23",
    category: "Web Design",
    columnId: 1,
  },
  {
    id: 102,
    title: "Название задачи",
    date: "30.10.23",
    category: "Research",
    columnId: 1,
  },
  {
    id: 103,
    title: "Название задачи",
    date: "30.10.23",
    category: "Web Design",
    columnId: 1,
  },
  {
    id: 104,
    title: "Название задачи",
    date: "30.10.23",
    category: "Copywriting",
    columnId: 1,
  },
  {
    id: 105,
    title: "Название задачи",
    date: "30.10.23",
    category: "Research",
    columnId: 1,
  },

  {
    id: 201,
    title: "Название задачи",
    date: "30.10.23",
    category: "Research",
    columnId: 2,
  },

  {
    id: 301,
    title: "Название задачи",
    date: "30.10.23",
    category: "Research",
    columnId: 3,
  },
  {
    id: 302,
    title: "Название задачи",
    date: "30.10.23",
    category: "Copywriting",
    columnId: 3,
  },
  {
    id: 303,
    title: "Название задачи",
    date: "30.10.23",
    category: "Web Design",
    columnId: 3,
  },

  {
    id: 401,
    title: "Название задачи",
    date: "30.10.23",
    category: "Research",
    columnId: 4,
  },

  {
    id: 501,
    title: "Название задачи",
    date: "30.10.23",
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
