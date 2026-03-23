import Axios from '../services/axios';

const userState = JSON.parse(sessionStorage.getItem('userState'));
let menuList = [];
const loggedIn = userState && userState.status.loggedIn;
let menuParams = {};

if (loggedIn) {
  menuParams = {
    id: userState.user.id,
  };
}

try {
  let data = await Axios.post('/api/menu/getlist', menuParams);
  menuList = data.map(x => {
    return { ...x, isActive: false };
  });
} catch (error) {
  console.error(error);
}

const isTopMenu = localStorage.getItem('isTopMenu');
const isMenuHide = localStorage.getItem('isMenuHide');
const themeColor = localStorage.getItem('themeColor');
const locale = localStorage.getItem('locale');
const tab = localStorage.getItem('tab');
const hidePopup = localStorage.getItem('hidePopup');

const initialState = {
  isTopMenu: isTopMenu ? isTopMenu === 'true' : false,
  isMenuHide: isMenuHide ? isMenuHide === 'true' : false,
  themeColor: themeColor ? themeColor : 'pink',
  locale: locale ? locale : 'ko',
  locales: {},
  menuHistory: tab ? JSON.parse(tab) : [],
  menuList: menuList,
  hidePopup: hidePopup ? JSON.parse(hidePopup) : [],
};

export const common = {
  namespaced: true,
  state: initialState,
  getters: {
    locales: state => state.locales,
  },
  actions: {
    async selectLocaleList({ commit }) {
      try {
        const response = await Axios.post(
          '/api/common/locale/selectLocaleList',
          {}
        );
        const locales = response.reduce((acc, locale) => {
          acc.ko = acc.ko || {};
          acc.en = acc.en || {};
          acc.zh = acc.zh || {};

          acc.ko[locale.localeCd] = locale.ko;
          acc.en[locale.localeCd] = locale.en;
          acc.zh[locale.localeCd] = locale.zh;

          return acc;
        }, {});
        commit('setLocales', locales);
      } catch (error) {
        console.log(error);
      }
    },
    toggleTopMenu({ commit }) {
      commit('toggleTopMenu');
    },
    toggleTopMenuHide({ commit }) {
      commit('toggleTopMenuHide');
    },
    setThemeColor({ commit }, value) {
      commit('setThemeColor', value);
    },
    setLocale({ commit }, value) {
      commit('setLocale', value);
    },
    setMenuList({ commit }, value) {
      commit('setMenuList', value);
    },
    setMenuHistory({ commit }, value) {
      commit('setMenuHistory', value);
    },
    setHidePopup({ commit }, value) {
      commit('setHidePopup', value);
    },
  },
  mutations: {
    setLocales(state, locales) {
      state.locales = locales;
    },
    toggleTopMenu(state) {
      state.isTopMenu = !state.isTopMenu;
      localStorage.setItem('isTopMenu', state.isTopMenu);
    },
    toggleTopMenuHide(state) {
      state.isMenuHide = !state.isMenuHide;
      localStorage.setItem('isMenuHide', state.isMenuHide);
    },
    setThemeColor(state, value) {
      state.themeColor = value;
      $('body').attr('class', value);
      localStorage.setItem('themeColor', state.themeColor);
    },
    setLocale(state, value) {
      state.locale = value;
      localStorage.setItem('locale', state.locale);
    },
    setMenuList(state, value) {
      state.menuList = value;
    },
    setMenuHistory(state, value) {
      localStorage.setItem('tab', JSON.stringify(value));
      state.menuHistory = value;
    },
    setHidePopup(state, value) {
      localStorage.setItem('hidePopup', JSON.stringify(value));
      state.hidePopup = value;
    },
  },
};
