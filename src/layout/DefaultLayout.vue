<template>
  <div
    class="container"
    :class="themeColor"
    @mousedown="mouseDown"
    @mouseup="mouseUp"
    @mousemove="mouseMove"
  >
    <AppHeader />
    <div class="contents-wrap">
      <AppLeftMenu />
      <div class="contents-area">
        <div class="open-page-wrap">
          <AppPagingTab @initStore="initStore" />
          <!-- 상단메뉴 있을때 안보이게 처리 -->
          <AppSettings v-if="!isTopMenu" @initStore="initStore" />
          <!-- <AppSettings/> -->
        </div>
        <router-view />
      </div>
    </div>
    <LoadingBar />
  </div>
  <AlertModal />
  <ConfirmModal />
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useStore } from 'vuex';
import { useRouter } from 'vue-router';

import AppHeader from '../components/common/AppHeader.vue';
import AppLeftMenu from '../components/common/AppLeftMenu.vue';
import AppSettings from '../components/common/AppSettings.vue';
import AppPagingTab from '@/components/common/AppPagingTab.vue';
import LoadingBar from '@/components/common/LoadingBar.vue';
import AlertModal from '@/components/modals/AlertModal.vue';
import ConfirmModal from '@/components/modals/ConfirmModal.vue';

// Setup store and router
const store = useStore();
const router = useRouter();

// Reactive state
const isDown = ref(false);
const startX = ref(0);
const scrollLeft = ref(0);
const startY = ref(0);
const scrollTop = ref(0);
const selectedScrollElX = ref(null);
const selectedScrollElY = ref(null);

// Computed properties
const themeColor = computed(() => store.state.common.themeColor);
const currentUser = computed(() => store.state.auth.user);
const isTopMenu = computed(() => store.state.common.isTopMenu);

// Methods
const logOut = () => {
  store.dispatch('auth/logout');
  router.push('/login');
};

const initStore = routes => {
  routes.forEach(route => {
    let storeObjName = '';
    try {
      // URL PATH로 STORE객체에서 화면의 STORE를 검색
      storeObjName = Object.keys(store.state).filter(x =>
        x.toLowerCase().includes(route.split('/')[1].toLowerCase())
      );

      // 검색된 STORE를 반복하며 init Mutation을 호출한다.
      storeObjName.forEach(store => {
        try {
          store.commit(store + '/init');
        } catch {}
      });
    } catch {}
  });
};

const mouseDown = e => {
  // 인풋인경우 드레그 적용하지 않음.
  if (e.target.tagName.toLowerCase() === 'input') {
    return true;
  }

  selectedScrollElY.value = null;
  selectedScrollElX.value = null;

  // 요소찾기
  let $this = this;

  // 자기자신 확인
  const scrollArr = ['auto', 'scroll'];
  if (
    $(e.target).get(0).scrollWidth - $(e.target).get(0).offsetWidth > 0 &&
    !selectedScrollElX.value &&
    scrollArr.includes($(e.target).css('overflow-x'))
  ) {
    selectedScrollElX.value = e.target;
  }
  if (
    $(e.target).get(0).scrollHeight - $(e.target).get(0).offsetHeight > 0 &&
    !selectedScrollElY.value &&
    scrollArr.includes($(e.target).css('overflow-y'))
  ) {
    selectedScrollElY.value = e.target;
  }

  // 부모요소 확인
  if (!selectedScrollElX.value && !selectedScrollElY.value) {
    $(e.target)
      .parents()
      .each(function (idx, el) {
        if (
          el.scrollWidth - el.offsetWidth > 0 &&
          !selectedScrollElX.value &&
          scrollArr.includes($(el).css('overflow-x'))
        ) {
          selectedScrollElX.value = el;
        }

        if (
          el.scrollHeight - el.offsetHeight > 0 &&
          !selectedScrollElY.value &&
          scrollArr.includes($(el).css('overflow-y'))
        ) {
          selectedScrollElY.value = el;
        }

        if (selectedScrollElX.value && selectedScrollElY.value) {
          return false;
        }
      });
  }

  if (selectedScrollElX.value) {
    isDown.value = true;
    startX.value = e.pageX;
    scrollLeft.value = selectedScrollElX.value.scrollLeft;
  }

  if (selectedScrollElY.value) {
    isDown.value = true;
    startY.value = e.pageY;
    scrollTop.value = selectedScrollElY.value.scrollTop;
  }
};

const mouseUp = () => {
  if (isDown.value) {
    isDown.value = false;
  }
};

const mouseMove = e => {
  if (!isDown.value) {
    return;
  }

  if (selectedScrollElX.value) {
    const x = e.pageX;
    const moveX = x - startX.value;

    selectedScrollElX.value.scrollLeft = scrollLeft.value - moveX;
  }

  if (selectedScrollElY.value) {
    const y = e.pageY;
    const moveY = y - startY.value;

    selectedScrollElY.value.scrollTop = scrollTop.value - moveY;
  }
};
</script>
