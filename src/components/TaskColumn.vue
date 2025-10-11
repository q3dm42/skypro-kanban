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
