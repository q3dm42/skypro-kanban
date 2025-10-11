<template>
  <div
    :style="{ display: visible ? 'block' : 'none' }"
    class="pop-browse"
    id="popBrowse"
  >
    <div class="pop-browse__container">
      <div class="pop-browse__block">
        <div class="pop-browse__content">
          <div class="pop-browse__top-block">
            <h3 class="pop-browse__ttl">{{ task?.title || "Задача" }}</h3>
            <div :class="['categories__theme', 'theme-top', taskCategoryClass]">
              <p :class="taskCategoryClass">{{ task?.category }}</p>
            </div>
          </div>
          <div class="pop-browse__wrap">
            <form class="pop-browse__form form-browse">
              <div class="form-browse__block">
                <label class="subttl">Описание задачи</label>
                <textarea class="form-browse__area" readonly>{{
                  task?.description || ""
                }}</textarea>
              </div>
            </form>
          </div>
          <div class="pop-browse__btn-browse">
            <div class="btn-group">
              <button
                class="btn-browse__edit _btn-bor _hover03"
                @click="$emit('close')"
              >
                Редактировать задачу
              </button>
              <button
                class="btn-browse__delete _btn-bor _hover03"
                @click="$emit('delete', task?.id)"
              >
                Удалить задачу
              </button>
            </div>
            <button
              class="btn-browse__close _btn-bg _hover01"
              @click="$emit('close')"
            >
              Закрыть
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({ visible: Boolean, task: Object });

const taskCategoryClass =
  props.task?.category === "Web Design"
    ? "_orange _active-category"
    : props.task?.category === "Research"
    ? "_green _active-category"
    : "";
</script>
