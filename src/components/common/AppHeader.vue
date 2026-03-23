<template>
  <div class="header-wrap" :class="{ active: isTopMenu }">
    <div class="header">
      <router-link :to="'/'">
        <h1 class="logo">
          <img :src="require(`@/assets/images/common/logo_w.png`)" alt="" />
        </h1>
      </router-link>
      <ul
        class="one-depth"
        :class="{ hover: isMenuOpen && menuList.find(x => x.isActive) }"
        @mouseleave="onMenuMouseleave"
        v-if="isTopMenu"
      >
        <template
          v-for="depth1 in menuList.filter(x => x.upMenuId == null)"
          :key="depth1"
        >
          <li
            :class="{ one: true, hover: depth1.isActive && isMenuOpen }"
            @click="onMenuMouseover(depth1)"
          >
            <MenuIcon
              :iconType="depth1.menuId"
              :isActive="depth1.isActive && isMenuOpen"
            />
            <span>{{ getMenuNm(depth1) }}</span>
            <ul
              class="two-depth"
              v-if="
                menuList.filter(x => x.upMenuId == depth1.menuId).length > 0
              "
            >
              <template
                v-for="depth2 in menuList.filter(
                  x => x.upMenuId == depth1.menuId
                )"
                :key="depth2"
              >
                <li
                  class="two"
                  :class="{ active: depth2.isActive }"
                  @click="onMenuMouseover(depth2, depth1)"
                >
                  <div v-if="!depth2.path" class="boxs">
                    <span class="">{{ depth2.menuNm }}</span>

                    <span
                      v-if="
                        menuList.filter(x => x.upMenuId == depth2.menuId)
                          .length > 0
                      "
                      class="arr"
                    >
                      <IcMenuArrow :isActive="depth2.isActive" />
                    </span>
                  </div>
                  <router-link
                    v-else
                    class="boxs"
                    :to="depth2.path"
                    @click="onMenuMouseleave($event)"
                  >
                    <span class="">{{ getMenuNm(depth2) }}</span>
                  </router-link>
                  <ul
                    class="three-depth"
                    v-if="
                      !depth2.path &&
                      menuList.filter(x => x.upMenuId == depth2.menuId).length >
                        0 &&
                      depth2.isActive
                    "
                  >
                    <template
                      v-for="depth3 in menuList.filter(
                        x => x.upMenuId == depth2.menuId
                      )"
                      :key="depth3"
                    >
                      <router-link
                        v-if="depth3.path"
                        :to="depth3.path"
                        @click="onMenuMouseleave($event)"
                      >
                        <li class="three">
                          <span>{{ getMenuNm(depth3) }}</span>
                        </li>
                      </router-link>
                      <li v-else class="three">
                        <span>{{ getMenuNm(depth3) }}</span>
                      </li>
                    </template>
                  </ul>
                </li>
              </template>
            </ul>
          </li>
        </template>
      </ul>
      <AppSettings v-if="isTopMenu" />
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useStore } from 'vuex';
import { useRoute, useRouter } from 'vue-router';
import MenuIcon from '@/components/menu/MenuIcon.vue';
import IcMenuArrow from '@/components/menu/IcMenuArrow.vue';
import AppSettings from '@/components/common/AppSettings.vue';

const store = useStore();
const route = useRoute();
const router = useRouter();

const isMenuOpen = ref(false);

const locale = computed(() => store.state.common.locale);
const isTopMenu = computed(() => store.state.common.isTopMenu);
const menuList = computed(() =>
  store.state.common.menuList.filter(x => x.displayYn === 'Y')
);

const getMenuNm = menu => {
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
};

const onMenuMouseover = (menu, d1Menu) => {
  if (d1Menu) {
    menuList.value
      .filter(x => x.upMenuId !== d1Menu.menuId)
      .forEach(x => (x.isActive = false));
    menuList.value
      .filter(x => x.upMenuId === d1Menu.menuId && x.menuId !== menu.menuId)
      .forEach(x => (x.isActive = false));
  } else {
    menuList.value
      .filter(x => x.upMenuId === null && x.menuId !== menu.menuId)
      .forEach(x => (x.isActive = false));
  }

  menuList.value.find(x => x.menuId === menu.menuId).isActive = true;
  isMenuOpen.value = true;
};

const onMenuMouseleave = e => {
  menuList.value.forEach(x => (x.isActive = false));
  isMenuOpen.value = false;
  if (e) {
    e.stopPropagation();
  }
};
</script>

<style scoped>
/* Add your styles here */
</style>
s
