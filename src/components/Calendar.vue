<template>
  <div class="calendar">
    <div class="calendar__ttl">Даты</div>
    <div class="calendar__block">
      <div class="calendar__month">
        <div class="nav__actions">
          <div class="nav__action" @click="prevMonth" aria-label="prev">
            <svg width="14" height="14" viewBox="0 0 24 24">
              <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
            </svg>
          </div>
          <div class="calendar__period">{{ monthName }} {{ displayYear }}</div>
          <div class="nav__action" @click="nextMonth" aria-label="next">
            <svg width="14" height="14" viewBox="0 0 24 24">
              <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z" />
            </svg>
          </div>
        </div>
      </div>

      <div class="calendar__content">
        <div class="calendar__days-names">
          <div v-for="d in dayNames" :key="d" class="calendar__day-name">
            {{ d }}
          </div>
        </div>
        <div class="calendar__cells">
          <div
            v-for="(cell, idx) in cells"
            :key="idx"
            class="calendar__cell"
            :class="{
              '_other-month': !cell,
              '_cell-day': cell,
              '_active-day': cell && isSelected(cell),
              _current: cell && isToday(cell),
            }"
            @click="onClick(cell)"
          >
            <span v-if="cell">{{ cell.getDate() }}</span>
          </div>
        </div>
      </div>
      <div class="calendar__nav">
        <div class="calendar__p">Выберите срок исполнения</div>
      </div>
    </div>
    <div class="date-create" v-if="selected">
      <p class="calendar__p">
        Срок исполнения: <span>{{ selected }}</span>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from "vue";

const props = defineProps({ modelValue: { type: String, default: "" } });
const emit = defineEmits(["update:modelValue"]);

const months = [
  "Январь",
  "Февраль",
  "Март",
  "Апрель",
  "Май",
  "Июнь",
  "Июль",
  "Август",
  "Сентябрь",
  "Октябрь",
  "Ноябрь",
  "Декабрь",
];
const dayNames = ["пн", "вт", "ср", "чт", "пт", "сб", "вс"];

const today = new Date();
const view = ref(new Date(today.getFullYear(), today.getMonth(), 1));

const selected = ref(props.modelValue || "");

watch(
  () => props.modelValue,
  (v) => {
    selected.value = v || "";
  }
);

const monthName = computed(() => months[view.value.getMonth()]);
const displayYear = computed(() => view.value.getFullYear());

function daysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}

function startOffset(year, month) {
  // make Monday = 0
  const d = new Date(year, month, 1).getDay();
  return (d + 6) % 7;
}

const cells = computed(() => {
  const year = view.value.getFullYear();
  const month = view.value.getMonth();
  const dim = daysInMonth(year, month);
  const offset = startOffset(year, month);
  const total = 42; // 6 weeks grid
  const arr = [];
  for (let i = 0; i < total; i++) {
    const dayIndex = i - offset + 1;
    if (dayIndex >= 1 && dayIndex <= dim) {
      arr.push(new Date(year, month, dayIndex));
    } else {
      arr.push(null);
    }
  }
  return arr;
});

function formatDate(d) {
  if (!d) return "";
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const yy = String(d.getFullYear()).slice(-2);
  return `${dd}.${mm}.${yy}`;
}

function isToday(d) {
  if (!d) return false;
  return (
    d.getFullYear() === today.getFullYear() &&
    d.getMonth() === today.getMonth() &&
    d.getDate() === today.getDate()
  );
}

function isSelected(d) {
  if (!d || !selected.value) return false;
  return formatDate(d) === selected.value;
}

function onClick(d) {
  if (!d) return;
  const v = formatDate(d);
  selected.value = v;
  emit("update:modelValue", v);
}

function prevMonth() {
  view.value = new Date(view.value.getFullYear(), view.value.getMonth() - 1, 1);
}

function nextMonth() {
  view.value = new Date(view.value.getFullYear(), view.value.getMonth() + 1, 1);
}
</script>

<style scoped>
/* Small scoped tweaks (most styles are in global main.css) */
.calendar {
  width: 182px;
}
.calendar__period {
  font-weight: 600;
}
.date-create {
  margin-top: 8px;
}
</style>
