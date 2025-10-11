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
  // For now just close and navigate to signin
  window.location.href = "/modal/signin.html";
}
</script>
