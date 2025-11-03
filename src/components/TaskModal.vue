<template>
  <div
    :style="{ display: visible ? 'block' : 'none' }"
    class="pop-browse"
    id="popBrowse"
  >
    <div class="pop-browse__container">
      <div class="pop-browse__block">
        <div class="pop-browse__content">
          <div class="pop-browse__top-block">
            <h3 class="pop-browse__ttl">{{ task?.title || "Задача" }}</h3>
            <div class="card__theme">
              <p :class="taskCategoryClass">{{ task?.category }}</p>
            </div>
          </div>

          <div class="status">
            <div class="status__themes">
              <div
                v-for="s in statuses"
                :key="s.id"
                :class="['status__theme', { _active: s.id === task?.columnId }]"
              >
                <p>{{ s.title }}</p>
              </div>
            </div>
          </div>

          <div class="pop-browse__wrap">
            <form class="pop-browse__form form-browse">
              <div class="form-browse__block">
                <label class="subttl">Описание задачи</label>
                <textarea
                  class="form-browse__area"
                  readonly
                  placeholder="Введите описание задачи..."
                  >{{ task?.description || "" }}</textarea
                >
              </div>
            </form>
            <div class="pop-browse__calendar">
              <Calendar v-model="displayDate" />
            </div>
          </div>
        </div>

        <div class="pop-browse__btn-browse">
          <div class="btn-group">
            <button
              class="btn-browse__edit _btn-bor _hover03"
              @click="$emit('close')"
            >
              Редактировать задачу
            </button>
            <button
              class="btn-browse__delete _btn-bor _hover03"
              @click="$emit('delete', task?.id)"
            >
              Удалить задачу
            </button>
          </div>
          <button
            class="btn-browse__close _btn-bg _hover01"
            @click="$emit('close')"
          >
            Закрыть
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, watch } from "vue";
import { getCategoryClass } from "../utils/themeColors";

const props = defineProps({ visible: Boolean, task: Object });
import Calendar from "./Calendar.vue";

const taskCategoryClass = computed(() => {
  const base = getCategoryClass(props.task?.category);
  return base ? `${base} _active-category` : "";
});

const displayDate = ref(props.task?.date || "");

watch(
  () => props.task,
  (t) => {
    displayDate.value = t?.date || "";
  }
);

const statuses = [
  { id: 1, title: "Без статуса" },
  { id: 2, title: "Нужно сделать" },
  { id: 3, title: "В работе" },
  { id: 4, title: "Тестирование" },
  { id: 5, title: "Готово" },
];
</script>

<style scoped>
.pop-browse__block {
  background: var(--bg-card);
  border-radius: 10px;
  border: 0.7px solid var(--border);
  padding: 20px 30px 48px;
  width: 630px;
}
.pop-browse__top-block {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.pop-browse__ttl {
  font-size: 20px;
  font-weight: 600;
  margin: 0;
  color: var(--text-primary);
}
.pop-browse__content .card__theme p {
  padding: 5px 12px;
  border-radius: 14px;
  font-size: 11px;
  font-weight: 600;
  margin: 0;
}
.pop-browse__content .card__theme p._orange {
  background: var(--pill-orange-bg);
  color: var(--pill-orange-color);
}
.pop-browse__content .card__theme p._green {
  background: var(--pill-green-bg);
  color: var(--pill-green-color);
}
.pop-browse__content .card__theme p._purple {
  background: var(--pill-purple-bg);
  color: var(--pill-purple-color);
}

.pop-browse__btn-browse {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 20px;
}
.pop-browse__btn-browse .btn-group {
  display: flex;
  gap: 8px;
}
.btn-browse__edit,
.btn-browse__delete,
.btn-browse__close {
  font-size: 14px;
  padding: 6px 12px;
  border-radius: 4px;
}
.btn-browse__edit._btn-bor {
  border: 0.7px solid var(--accent);
  color: var(--accent);
  background: transparent;
}
.btn-browse__close._btn-bg {
  background: var(--accent);
  color: var(--bg-card);
  border: none;
}
</style>
