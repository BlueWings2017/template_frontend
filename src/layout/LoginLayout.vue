<template>
  <div class="login-container" :class="themeColor">
    <div class="contents-wrap">
      <div class="contents-area">
        <div class="contents">
          <router-view />
        </div>
        <AppFooter />
      </div>
    </div>
    <LoadingBar />
  </div>
  <AlertModal />
  <ConfirmModal />
</template>

<script setup>
import { computed } from 'vue';
import { useStore } from 'vuex';
import LoadingBar from '@/components/common/LoadingBar.vue';
import AppFooter from '@/components/common/AppFooter.vue';
import AlertModal from '@/components/modals/AlertModal.vue';
import ConfirmModal from '@/components/modals/ConfirmModal.vue';

const store = useStore();

const themeColor = computed(() => store.state.common.themeColor);
</script>
