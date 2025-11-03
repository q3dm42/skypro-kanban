<template>
  <div class="main__block">
    <div class="main__content">
      <slot />
    </div>
  </div>
</template>

<script setup></script>

<style scoped>
.main__block {
  padding: 8px 0;
}
.main__content {
  display: flex;
  align-items: flex-start;
  flex-wrap: nowrap; /* keep columns in a single row on desktop */
}
</style>
