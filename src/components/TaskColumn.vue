<template>
  <div class="main__column column">
    <div class="column__title">
      <p>{{ title }}</p>
    </div>
    <div class="cards">
      <slot />
    </div>
  </div>
</template>

<script setup>
const props = defineProps({ title: String });
</script>

<style scoped>
.main__column {
  width: 260px;
  background: var(--column-bg);
  padding: 8px;
  border-radius: 8px;
}
.column__title p {
  margin: 0 0 12px 0;
  font-weight: 600;
  color: var(--text-primary);
}
.cards {
  min-height: 60px;
}

@media (max-width: 768px) {
  .main__column {
    width: 100% !important;
    padding-left: 8px;
    padding-right: 8px;
  }
  .cards {
    min-height: 40px;
  }
}

@media (max-width: 1024px) and (min-width: 769px) {
  .main__column {
    width: 260px;
    padding-left: 8px;
    padding-right: 8px;
  }
}
</style>
