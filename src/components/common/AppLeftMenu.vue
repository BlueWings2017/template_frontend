<template>
  <div class="left-menu-wrap" :class="{ active: !isTopMenu, hide: isMenuHide }">
    <p class="btn-menu-slide" @click="onToggleMenuSlideClick" v-if="!isTopMenu">
      <img
        :src="
          require(`@/assets/images/common/fixicon/ic-menu-hidden-arrow.svg`)
        "
        :class="{ active: isMenuHide }"
        alt=""
      />
    </p>
    <router-link :to="'/'">
      <h1 class="logo">
        <img
          :src="require(`@/assets/images/common/logo_w.png`)"
          alt=""
          style="height: 80%; width: 100%"
        />
      </h1>
    </router-link>
    <div class="left-menus">
      <ul class="one-depth">
        <template v-for="depth1 in menuDepth1" :key="depth1.menuId">
          <li
            class="one"
            :class="{ active: depth1.isActive }"
            @mouseover="onMenuMouseover(depth1)"
          >
            <MenuIcon :iconType="depth1.menuId" :isActive="depth1.isActive" />
            <span>{{ getMenuNm(depth1) }}</span>
            <ul
              class="two-depth"
              v-if="getSubMenu(depth1.menuId).length > 0 && depth1.isActive"
            >
              <template
                v-for="depth2 in getSubMenu(depth1.menuId)"
                :key="depth2.menuId"
              >
                <li class="two" :class="{ active: depth2.isActive }">
                  <div
                    v-if="!depth2.path"
                    class="boxs"
                    @click="onMenuClick(depth2)"
                  >
                    <span>{{ getMenuNm(depth2) }}</span>
                    <span
                      v-if="getSubMenu(depth2.menuId).length > 0"
                      class="arr"
                    >
                      <IcMenuArrow :isActive="depth2.isActive" />
                    </span>
                  </div>
                  <router-link v-else class="boxs" :to="depth2.path">
                    <span>{{ getMenuNm(depth2) }}</span>
                  </router-link>
                  <ul
                    class="three-depth"
                    v-if="
                      !depth2.path &&
                      getSubMenu(depth2.menuId).length > 0 &&
                      depth2.isActive
                    "
                  >
                    <template
                      v-for="depth3 in getSubMenu(depth2.menuId)"
                      :key="depth3.menuId"
                    >
                      <li class="three" :class="{ active: depth3.isActive }">
                        <div
                          v-if="!depth3.path"
                          class="boxs"
                          @click="onMenuClick(depth3)"
                        >
                          <span>{{ getMenuNm(depth3) }}</span>
                          <span
                            v-if="getSubMenu(depth3.menuId).length > 0"
                            class="arr"
                          >
                            <IcMenuArrow :isActive="depth3.isActive" />
                          </span>
                        </div>
                        <router-link v-else class="boxs" :to="depth3.path">
                          <span>{{ getMenuNm(depth3) }}</span>
                        </router-link>
                        <ul
                          class="four-depth"
                          v-if="
                            !depth3.path &&
                            getSubMenu(depth3.menuId).length > 0 &&
                            depth3.isActive
                          "
                        >
                          <template
                            v-for="depth4 in getSubMenu(depth3.menuId)"
                            :key="depth4.menuId"
                          >
                            <li
                              class="four"
                              :class="{ active: depth4.isActive }"
                            >
                              <router-link v-if="depth4.path" :to="depth4.path">
                                <span>{{ getMenuNm(depth4) }}</span>
                              </router-link>
                              <div
                                v-else
                                class="boxs"
                                @click="onMenuClick(depth4)"
                              >
                                <span>{{ getMenuNm(depth4) }}</span>
                              </div>
                            </li>
                          </template>
                        </ul>
                      </li>
                    </template>
                  </ul>
                </li>
              </template>
            </ul>
          </li>
        </template>
      </ul>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useStore } from 'vuex';
import MenuIcon from '@/components/menu/MenuIcon.vue';
import IcMenuArrow from '@/components/menu/IcMenuArrow.vue';

const store = useStore();

const locale = computed(() => store.state.common.locale);
const isTopMenu = computed(() => store.state.common.isTopMenu);
const isMenuHide = computed(() => store.state.common.isMenuHide);
const menuList = computed(() =>
  store.state.common.menuList.filter(x => x.displayYn === 'Y')
);
const menuDepth1 = computed(() =>
  menuList.value.filter(x => x.upMenuId === null)
);

const getSubMenu = menuId => {
  return menuList.value.filter(x => x.upMenuId === menuId);
};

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

const onMenuClick = menu => {
  if (menu.upMenuId === null) {
    if (!menu.isActive) {
      menuList.value
        .filter(x => x.upMenuId === null && x.menuId !== menu.menuId)
        .forEach(x => (x.isActive = false));
    }
  }

  menuList.value.find(x => x.menuId === menu.menuId).isActive = !menu.isActive;
};

const onMenuMouseover = menu => {
  menuList.value
    .filter(x => x.upMenuId == null && x.menuId !== menu.menuId)
    .forEach(x => (x.isActive = false));
  menuList.value.find(x => x.menuId === menu.menuId).isActive = true;
};

const onToggleMenuClick = () => {
  store.dispatch('common/toggleTopMenu');
};

const onToggleMenuSlideClick = () => {
  store.dispatch('common/toggleTopMenuHide');
  setTimeout(() => {
    window.dispatchEvent(new Event('resize'));
  }, 500);
};
</script>
