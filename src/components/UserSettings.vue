<template>
  <div
    ref="root"
    :style="{ display: visible ? 'block' : 'none' }"
    class="header__pop-user-set pop-user-set"
    id="user-set-target"
  >
    <p class="pop-user-set__name">{{ name }}</p>
    <p class="pop-user-set__mail">{{ email }}</p>
    <div class="pop-user-set__theme">
      <p>Темная тема</p>
      <input
        type="checkbox"
        class="checkbox"
        :checked="theme === 'dark'"
        @change="$emit('toggle-theme', $event.target.checked)"
      />
    </div>
    <button type="button" class="_hover03" @click="$emit('open-exit')">
      Выйти
    </button>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";

const props = defineProps({
  visible: Boolean,
  theme: String,
  name: { type: String, default: "Ivan Ivanov" },
  email: { type: String, default: "ivan.ivanov@gmail.com" },
});
const emit = defineEmits(["toggle-theme", "open-exit", "close"]);

const root = ref(null);

function handleDocumentClick(e) {
  if (!props.visible) return;
  if (root.value && !root.value.contains(e.target)) {
    emit("close");
  }
}

onMounted(() => document.addEventListener("click", handleDocumentClick));
onBeforeUnmount(() =>
  document.removeEventListener("click", handleDocumentClick)
);
</script>

<style scoped>
.header__pop-user-set {
  position: absolute;
  top: 61px;
  right: 0;
  width: 220px;
}
.pop-user-set__name {
  font-weight: 700;
  margin-bottom: 6px;
}
.pop-user-set__mail {
  color: #94a6be;
  margin-bottom: 12px;
  font-size: 13px;
}
.pop-user-set__theme {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}
</style>
