<template>
  <div
    :style="{ display: visible ? 'block' : 'none' }"
    class="pop-new-card"
    id="popNewCard"
  >
    <div class="pop-new-card__container">
      <div class="pop-new-card__block">
        <div class="pop-new-card__content">
          <h3 class="pop-new-card__ttl">Создание задачи</h3>
          <button class="pop-new-card__close" @click="$emit('close')">✕</button>
          <div class="pop-new-card__wrap">
            <form
              class="pop-new-card__form form-new"
              @submit.prevent="onCreate"
            >
              <div class="form-new__block">
                <label for="formTitle" class="subttl">Название задачи</label>
                <input
                  v-model="title"
                  class="form-new__input"
                  type="text"
                  id="formTitle"
                  placeholder="Введите название задачи..."
                />
              </div>
              <div class="form-new__block">
                <label for="textArea" class="subttl">Описание задачи</label>
                <textarea
                  v-model="description"
                  class="form-new__area"
                  id="textArea"
                  placeholder="Введите описание задачи..."
                ></textarea>
              </div>
              <div class="pop-new-card__categories categories">
                <p class="categories__p subttl">Категория</p>
                <div class="categories__themes">
                  <div
                    :class="[
                      'categories__theme',
                      {
                        _orange: category === 'Web Design',
                        '_active-category': category === 'Web Design',
                      },
                    ]"
                    @click="category = 'Web Design'"
                  >
                    <p class="_orange">Web Design</p>
                  </div>
                  <div
                    :class="[
                      'categories__theme',
                      {
                        _green: category === 'Research',
                        '_active-category': category === 'Research',
                      },
                    ]"
                    @click="category = 'Research'"
                  >
                    <p class="_green">Research</p>
                  </div>
                  <div
                    :class="[
                      'categories__theme',
                      {
                        _purple: category === 'Copywriting',
                        '_active-category': category === 'Copywriting',
                      },
                    ]"
                    @click="category = 'Copywriting'"
                  >
                    <p class="_purple">Copywriting</p>
                  </div>
                </div>
              </div>
            </form>
            <div class="pop-new-card__calendar">
              <Calendar v-model="date" />
            </div>
          </div>
          <div class="pop-new-card__footer">
            <button
              class="form-new__create _hover01"
              type="submit"
              @click="onCreate"
            >
              Создать задачу
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import Calendar from "./Calendar.vue";
const props = defineProps({ visible: Boolean });
const emits = defineEmits(["close", "create"]);

const title = ref("");
const description = ref("");
const date = ref("");
const category = ref("Web Design");

function onCreate() {
  emits("create", {
    title: title.value || "Без названия",
    date: date.value || "",
    category: category.value,
    columnId: 1,
  });
  title.value = "";
  description.value = "";
  date.value = "";
  category.value = "Web Design";
}
</script>

<style scoped>
.pop-new-card {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  min-width: 375px;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
}
.pop-new-card__block {
  background: var(--bg-card);
  max-width: 630px;
  width: 100%;
  padding: 20px 30px 48px;
  border-radius: 10px;
  border: 0.7px solid var(--border);
}
.pop-new-card__ttl {
  color: var(--text-primary);
  font-size: 20px;
  font-weight: 600;
}
.pop-new-card__close {
  position: absolute;
  top: 12px;
  right: 12px;
  background: transparent;
  border: none;
  font-size: 18px;
  cursor: pointer;
}
.form-new__input,
.form-new__area {
  width: 100%;
  padding: 12px;
  border-radius: 8px;
  border: 0.7px solid rgba(148, 166, 190, 0.4);
  background: transparent;
}
.categories__theme p {
  padding: 4px 10px;
  border-radius: 12px;
  font-weight: 600;
}
</style>
