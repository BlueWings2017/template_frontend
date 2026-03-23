<template>
  <div class="modal-wrap" :class="{ active: isVisible }" @click="handleCancel">
    <div class="modal center-modal" @click.stop>
      <div class="pop-title-wrap">
        <p class="pop-tit">{{ title }}</p>
        <BtnIcClose @click="handleCancel" />
      </div>
      <div class="contents white stack-column" style="gap: 20px">
        <div
          v-html="contents"
          class="data-area stack-column"
          style="gap: 10px"
        ></div>
        <div class="bottom-button-area none-border">
          <Button :theme-color="'primary'" @click="handleConfirm">
            확인
          </Button>
          <Button class="g-bg" @click="handleCancel"> 취소 </Button>
        </div>
      </div>
    </div>
    <div class="back">&nbsp;</div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useStore } from 'vuex';
import BtnIcClose from '@/components/btn/BtnIcClose.vue';
import { Button } from '@progress/kendo-vue-buttons';

const store = useStore();
const emit = defineEmits(['cancel', 'confirm']);

const isVisible = computed(() => store.state.confirmModal.isVisible);
const title = computed(() => store.state.confirmModal.title);
const contents = computed(() => store.state.confirmModal.contents);
const resolve = computed(() => store.state.confirmModal.resolve);

const closeConfirm = () => {
  store.dispatch('confirmModal/closeConfirm');
};

const handleConfirm = () => {
  if (resolve.value) {
    resolve.value(true);
  }
  closeConfirm();
  emit('confirm');
};

const handleCancel = () => {
  if (resolve.value) {
    resolve.value(false);
  }
  closeConfirm();
  emit('cancel');
};
</script>
