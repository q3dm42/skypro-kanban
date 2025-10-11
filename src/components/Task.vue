<template>
  <div class="cards__item">
    <div class="cards__card">
      <div class="card__group">
        <div class="card__theme">
          <p :class="categoryClass">{{ category }}</p>
        </div>
        <button class="card__btn" @click="handleClick" aria-label="Open task">
          <div></div>
          <div></div>
          <div></div>
        </button>
      </div>
      <div class="card__content">
        <h3 class="card__title">{{ title }}</h3>
        <div class="card__date">
          <p>{{ date }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
const props = defineProps({
  title: String,
  date: String,
  category: String,
  dataId: [String, Number],
});
const dataId = props.dataId || props.id || null;
const emit = defineEmits(["open"]);
function handleClick() {
  emit("open", dataId);
}
const categoryClass = computed(() => {
  if (props.category === "Web Design") return "_orange";
  if (props.category === "Research") return "_green";
  if (props.category === "Copywriting") return "_purple";
  return "";
});
</script>
