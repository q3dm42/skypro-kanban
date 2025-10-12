<template>
  <header class="header">
    <div class="container">
      <div class="header__block">
        <div class="header__logo">
          <img :src="currentLogo" alt="logo" />
        </div>
        <nav class="header__nav">
          <button
            class="header__btn-main-new _hover01"
            @click="$emit('open-new')"
          >
            Создать новую задачу
          </button>
          <button
            class="header__user _hover02"
            @click="$emit('open-settings', $event)"
          >
            Ivan Ivanov
          </button>
        </nav>
      </div>
    </div>
  </header>
</template>

<script setup>
import { computed } from "vue";
import logo from "../assets/images/logo.svg";
import logoDark from "../assets/images/logo_dark.svg";

const props = defineProps({ theme: { type: String, default: "light" } });

const currentLogo = computed(() => (props.theme === "dark" ? logoDark : logo));
</script>
