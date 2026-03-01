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
                <textarea class="form-browse__area" readonly>{{
                  task?.description || ""
                }}</textarea>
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

const props = defineProps({ visible: Boolean, task: Object });
import Calendar from "./Calendar.vue";

const taskCategoryClass = computed(() => {
  const c = props.task?.category;
  if (!c) return "";
  if (c === "Web Design") return "_orange _active-category";
  if (c === "Research") return "_green _active-category";
  if (c === "Copywriting") return "_purple _active-category";
  return "";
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
