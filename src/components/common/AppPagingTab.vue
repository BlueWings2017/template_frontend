<template>
  <div class="paging-tab-area" :class="{ active: !isTopMenu }">
    <div
      ref="pagingTabAreaDiv"
      @mousedown="mouseDown"
      @mouseup="mouseUp"
      @mousemove="mouseMove"
    >
      <router-link
        class="tab home"
        :class="{ active: currentPage.path === '/' }"
        :to="'/'"
      >
        <IcTabHome :isActive="currentPage.path === '/'" />
      </router-link>
      <template v-for="route in routeTabList" :key="route">
        <div class="tab menu" :class="{ active: currentPage.path === route }">
          <router-link :to="route">
            <span class="text">{{
              getMenuNm(
                menuList
                  .filter(x => x.path !== null && x.path !== undefined)
                  .find(x => x.path.toLowerCase() === route)
              )
            }}</span>
          </router-link>
          <IcTabClose
            :isActive="currentPage.path === route"
            @click="() => onTabCloseClick(route)"
          />
        </div>
      </template>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useStore } from 'vuex';
import { useRouter, useRoute } from 'vue-router';
import IcTabHome from '../icon/IcTabHome.vue';
import IcTabClose from '../icon/IcTabClose.vue';

// Components
const components = { IcTabHome, IcTabClose };

// Store
const store = useStore();
const router = useRouter();
const currentRoute = useRoute();

// Refs
const pagingTabAreaDiv = ref(null);
const isDown = ref(false);
const startX = ref(0);
const scrollLeft = ref(0);

// Computed properties
const locale = computed(() => store.state.common.locale);
const themeColor = computed(() => store.state.common.themeColor);
const isTopMenu = computed(() => store.state.common.isTopMenu);
const currentUser = computed(() => store.state.auth.user);
const routeTabList = computed(() =>
  store.state.common.menuHistory.filter(x =>
    store.state.common.menuList
      .filter(menu => menu.path)
      .find(y => y.path.toLowerCase() === x)
  )
);
const currentPage = computed(() => currentRoute);
const menuList = computed(() => store.state.common.menuList);

// Methods
function getMenuNm(menu) {
  switch (locale.value) {
    case 'ko':
      return menu.menuNm;
    case 'en':
      return menu.menuEngNm;
    case 'ch':
      return menu.menuChnNm;
    default:
      return menu.menuNm;
  }
}

function onColorSetClick(colorSet) {
  store.dispatch('common/setThemeColor', colorSet);
}

function onToggleMenuClick() {
  store.dispatch('common/toggleTopMenu');
}

function onTabCloseClick(route) {
  const rTabList = routeTabList.value;

  const idx = rTabList.indexOf(route);
  if (idx >= 0) {
    rTabList.splice(idx, 1);
  }

  store.dispatch('common/setMenuHistory', rTabList);

  if (currentPage.value.path === route) {
    if (rTabList.length === 0) {
      router.push('/');
    } else if (rTabList.length === idx) {
      router.push(rTabList[rTabList.length - 1]);
    } else {
      router.push(rTabList[idx]);
    }
  }

  emit('initStore', [route]);
}

function handleLogout() {
  store.dispatch('auth/logout').then(() => {
    router.go('/');
  });
}

function mouseDown(e) {
  isDown.value = true;
  startX.value = e.pageX - pagingTabAreaDiv.value.offsetLeft;
  scrollLeft.value = pagingTabAreaDiv.value.scrollLeft;
}

function mouseUp() {
  isDown.value = false;
}

function mouseMove(e) {
  if (!isDown.value) {
    return;
  }

  const x = e.pageX - pagingTabAreaDiv.value.offsetLeft;
  const moveX = x - startX.value;

  pagingTabAreaDiv.value.scrollLeft = scrollLeft.value - moveX;

  e.preventDefault();
}

// Emits
const emit = defineEmits(['initStore']);
</script>
