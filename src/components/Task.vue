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
import { getCategoryClass } from "../utils/themeColors";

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

const categoryClass = computed(() => getCategoryClass(props.category));
</script>

<style scoped>
.cards__item { margin-bottom: 10px; }
.cards__card {
  background: var(--bg-card);
  border-radius: 8px;
  box-shadow: 0 1px 2px rgba(16, 24, 40, 0.04);
  padding: 12px;
  border: 1px solid var(--border);
}
.card__group { display: flex; align-items: center; justify-content: space-between; }
.card__content { margin-top: 10px; }
.card__title { font-size: 14px; margin: 0 0 6px 0; color: var(--text-primary); }
.card__date p { margin: 0; font-size: 12px; color: #94a6be; }

.card__theme p { display: inline-block; padding: 4px 10px; border-radius: 12px; font-size: 11px; font-weight: 600; margin: 0; }
.card__theme p._orange { background: var(--pill-orange-bg); color: var(--pill-orange-color); }
.card__theme p._green { background: var(--pill-green-bg); color: var(--pill-green-color); }
.card__theme p._purple { background: var(--pill-purple-bg); color: var(--pill-purple-color); }

.card__btn { background: transparent; border: none; cursor: pointer; }
.card__btn div { width: 3px; height: 3px; background: #94a6be; margin: 2px 0; }
</style>
