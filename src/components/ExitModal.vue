<template>
  <div
    :style="{ display: visible ? 'block' : 'none' }"
    class="pop-exit"
    id="popExit"
  >
    <div class="pop-exit__container">
      <div class="pop-exit__block">
        <div class="pop-exit__ttl">
          <h2>Выйти из аккаунта?</h2>
        </div>
        <div class="pop-exit__form">
          <div class="pop-exit__form-group">
            <button class="pop-exit__exit-yes _hover01" @click="onYes">
              Да, выйти
            </button>
            <button class="pop-exit__exit-no _hover03" @click="$emit('close')">
              Нет, остаться
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({ visible: Boolean });
const emits = defineEmits(["close"]);
function onYes() {
  emits("close");
  // Navigate to the app root — index.html (SPA entry).
  window.location.href = "/";
}
</script>

<style scoped>
.pop-exit {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.4);
}
.pop-exit__block {
  background: var(--bg-card);
  max-width: 370px;
  width: 100%;
  padding: 40px;
  border-radius: 10px;
  border: 0.7px solid var(--border);
}
.pop-exit__form-group {
  display: flex;
  gap: 10px;
  justify-content: center;
}
.pop-exit__exit-yes {
  background: var(--accent);
  color: #fff;
  padding: 8px 12px;
  border-radius: 4px;
  border: none;
}
.pop-exit__exit-no {
  background: transparent;
  border: 0.7px solid var(--accent);
  color: var(--accent);
  padding: 8px 12px;
  border-radius: 4px;
}
</style>
