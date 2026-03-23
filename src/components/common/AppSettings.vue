<template>
  <div class="settings-wrap" :class="{ top: isTopMenu }">
    <div class="" @click="closeTab()" :title="t('closeTab')">
      {{ t('closeTab') }}
    </div>
    <div class="" @click="reload()" :title="t('refresh')">
      <IcRefresh />
    </div>
    <div class="setting-btn">
      <IcSettings />
      <div class="settings">
        <div class="tit">{{ t('themeColor') }}</div>
        <ul class="setting-list">
          <li
            class="pink"
            :class="{ active: themeColor === 'pink' }"
            @click="onColorSetClick('pink')"
          >
            <span class=""></span>Pink
          </li>
          <li
            class="orange"
            :class="{ active: themeColor === 'orange' }"
            @click="onColorSetClick('orange')"
          >
            <span class=""></span>Orange
          </li>
          <li
            class="blue"
            :class="{ active: themeColor === 'blue' }"
            @click="onColorSetClick('blue')"
          >
            <span class=""></span>Blue
          </li>
          <li
            class="green"
            :class="{ active: themeColor === 'green' }"
            @click="onColorSetClick('green')"
          >
            <span class=""></span>Green
          </li>
          <li
            class="aqua"
            :class="{ active: themeColor === 'aqua' }"
            @click="onColorSetClick('aqua')"
          >
            <span class=""></span>AquaBlue
          </li>
          <li
            class="darks"
            :class="{ active: themeColor === 'dark' }"
            @click="onColorSetClick('dark')"
          >
            <span class=""></span>Dark
          </li>
        </ul>
        <div
          class="tit"
          @click="onToggleMenuClick()"
          :title="t('menuLocation')"
        >
          {{ t('menuLocation') }}
          <span class="toggle-wrap">
            <span class="toggle" :class="{ active: isTopMenu }"></span>
          </span>
        </div>
        <div class="tit" @click="onLocaleToggleClick()">
          {{ t('locale') }}
        </div>
        <ul class="setting-list locale" :class="{ active: isLocale }">
          <li
            v-for="loc in localeArr"
            :key="loc"
            @click="onLocaleClick(loc)"
            :class="{ active: locale === loc }"
          >
            {{ t(loc) }}
          </li>
        </ul>
      </div>
    </div>
    <div class="member">
      {{ tempUser.userNm }}
      <div class="member-list">
        <p class="" @click="handleLogout">{{ t('logout') }}</p>
        <p class="" @click="handleUserUpd">
          {{ t('modifyUserInfo') }}
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useStore } from 'vuex';
import { useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';
import IcRefresh from '@/components/icon/IcRefresh.vue';
import IcSettings from '@/components/icon/IcSettings.vue';
import CommonUtils from '@/utils/common';

const store = useStore();
const router = useRouter();
const { t } = useI18n();
const emit = defineEmits(['initStore']);

const localeArr = ['ko', 'en', 'zh'];
const isLocale = ref(false);
const tempUser = ref('');

const userInfo = ref({
  userSeq: '',
  userNm: '',
  phoneNumber: '',
  id: '',
  password: '',
  email: '',
  role: '',
});

const isAlertModalOpen = ref(false);
const alertModalTitle = ref('');
const alertModalContents = ref('내용');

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

onMounted(() => {
  tempUser.value = CommonUtils.getNewObject(currentUser.value);
});

const onColorSetClick = colorSet => {
  store.dispatch('common/setThemeColor', colorSet);
};

const onToggleMenuClick = () => {
  store.dispatch('common/toggleTopMenu');
};

const onLocaleToggleClick = () => {
  isLocale.value = !isLocale.value;
};

const reload = () => {
  window.location.reload(true);
};

const closeTab = () => {
  const routeTabs = routeTabList.value;
  store.dispatch('common/setMenuHistory', []);
  router.push('/');
  emit('initStore', routeTabs);
};

const handleLogout = () => {
  store.dispatch('auth/logout').then(() => {
    router.go('/');
  });
};

const handleUserUpd = () => {
  const userAuth = store.state.auth.user;

  userInfo.value = {
    userSeq: userAuth.userSeq,
  };
};

const onLocaleClick = newLocale => {
  store.dispatch('common/setLocale', newLocale);
};
</script>
