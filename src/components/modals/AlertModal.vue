<template>
  <div class="modal-wrap" :class="{ active: isVisible }" @click="handleClose">
    <div class="modal center-modal" @click.stop>
      <div class="pop-title-wrap">
        <p class="pop-tit">{{ title }}</p>
        <BtnIcClose @click="handleClose" />
      </div>
      <div class="contents white stack-column" style="gap: 20px">
        <div
          v-html="contents"
          class="data-area stack-column"
          style="gap: 10px"
        ></div>
        <div class="bottom-button-area none-border">
          <Button class="g-bg" @click="handleClose"> 확인 </Button>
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

const isVisible = computed(() => store.state.alertModal.isVisible);
const title = computed(() => store.state.alertModal.title);
const contents = computed(() => store.state.alertModal.contents);
const callback = computed(() => store.state.alertModal.callback);

const closeAlert = () => {
  store.dispatch('alertModal/closeAlert');
};

const handleClose = () => {
  if (callback.value) {
    callback.value();
  }
  closeAlert();
};
</script>
