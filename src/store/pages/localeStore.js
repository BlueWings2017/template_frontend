import Utils from '@/utils/common';
import Axios from '@/services/axios.js';
import { i18n } from '../../i18n';

export const localeStore = {
  namespaced: true,
  state: {
    searchKey: '',
    //Grid
    newRow: {
      localeCd: '',
      ko: '',
      en: '',
      zh: '',
      useYn: 'Y',
      sysRegDt: new Date(),
    },

    gridData: [],
  },

  getters: {
    param: state => {
      return { searchKey: state.searchKey };
    },
    selectedDataItems: (state, getters, rootState) => {
      return state.gridData.filter(item => item.selected === true);
    },

    areAllSelected: (state, getters, rootState) => {
      return (
        getters.selectedDataItems.length === state.gridData.length &&
        getters.selectedDataItems.length !== 0
      );
    },
    columns: (state, getters) => {
      return [
        {
          field: 'selected',
          width: '45px',
          cell: 'checkCell',
          columnMenu: false,
          headerSelectionValue: getters.areAllSelected,
        },
        {
          field: 'localeCd',
          title: '코드',
          cell: 'inputCell',
          editable: false,
        },
        {
          field: 'ko',
          title: '한국어',
          cell: 'inputCell',
        },
        {
          field: 'en',
          title: '영어',
          cell: 'inputCell',
        },
        {
          field: 'zh',
          title: '중국어',
          cell: 'inputCell',
        },
        {
          field: 'useYn',
          title: '사용 여부',
          cell: 'checkCell',
          checkValue: { true: 'Y', false: 'N' },
        },

        {
          title: '수정',
          cell: 'editCell',
          insert: false,
          print: false,
          excel: false,
        },
      ];
    },
  },
  actions: {
    async selectLocaleList({ commit, getters, dispatch }) {
      try {
        const response = await Axios.post(
          '/api/common/locale/selectLocaleList',
          getters.param
        );
        commit('setGridData', response);
      } catch (error) {
        dispatch(
          'alertModal/showAlert',
          {
            title: '오류',
            contents: error,
          },
          { root: true }
        );
        console.error(error);
      }
    },
    async insertLocales({ dispatch }, localeList) {
      try {
        const response = await Axios.post(
          '/api/common/locale/insertLocales',
          localeList
        );
        await dispatch('selectLocaleList');
        return true;
      } catch (error) {
        console.error(error);
        return false;
      }
    },
    async deleteLocales({ dispatch }, localeList) {
      try {
        const response = await Axios.post(
          '/api/common/locale/deleteLocales',
          localeList
        );
        await dispatch('selectLocaleList');
        return true;
      } catch (error) {
        console.error(error);
        return false;
      }
    },
    async updateLocales({ dispatch }, localeList) {
      try {
        const response = await Axios.post(
          '/api/common/locale/updateLocales',
          localeList
        );
        await dispatch('selectLocaleList');
        return true;
      } catch (error) {
        console.error(error);
        return false;
      }
    },
    async upsertLocales({ dispatch }, localeList) {
      try {
        const response = await Axios.post(
          '/api/common/locale/upsertLocales',
          localeList
        );
        await dispatch('selectLocaleList');
        return true;
      } catch (error) {
        const errorMessage = i18n.global.t(error.response.data.message, {
          key: error.response.data.key,
          value: error.response.data.value,
        });
        dispatch(
          'alertModal/showAlert',
          {
            title: i18n.global.t('error'),
            contents: errorMessage,
          },
          { root: true }
        );
        return false;
      }
    },
    updateNewRow({ commit, state }, newRow) {
      commit('setNewRow', newRow);
      commit('updateColumns');
    },
  },
  mutations: {
    setSearchKey(state, data) {
      state.searchKey = data;
    },
    setGridData(state, data) {
      state.gridData = data;
    },
  },
};
