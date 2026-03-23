<template>
  <h3 class="content-title">{{ currentMenuNm }}</h3>
</template>

<script setup>
import { computed } from 'vue';
import { useStore } from 'vuex';
import { useRoute } from 'vue-router';

const store = useStore();
const route = useRoute();

const currentMenuNm = computed(() => {
  const menu = store.state.common.menuList
    .filter(x => x.path)
    .find(x => x.path.toLowerCase() === route.path.toLowerCase());

  if (!menu) {
    return '';
  }

  switch (store.state.common.locale) {
    case 'en':
      return menu.menuEngNm;
    case 'ch':
      return menu.menuChnNm;
    default:
      return menu.menuNm;
  }
});
</script>
