import Utils from '@/utils/common';
import Axios from '@/services/axios.js';

export const treeSampleStore = {
  namespaced: true,
  state: {
    newRow: {},
    treeData: [],
  },

  getters: {
    selectedDataItems: (state, getters, rootState) => {
      return state.treeData.filter(item => item.selected === true);
    },

    columns: (state, getters) => {
      return [
        {
          field: 'menuId',
          title: '이름',
          expandable: true,
        },
        {
          field: 'menuNm',
          title: '메뉴명',
          expandable: true,
        },
        {
          field: 'useYn',
          title: '사용',
        },
        {
          cell: 'commandCell',
          width: '360px',
        },
      ];
    },
  },
  actions: {
    async selectTreeSampleList({ commit, getters, dispatch }) {
      try {
        const response = await Axios.post(
          '/api/common/tree/selectTreeSampleList'
        );
        commit('setTreeData', response);
      } catch (error) {
        console.error(error);
      }
    },

    async insertTreeSample({ dispatch }, sample) {
      try {
        const response = await Axios.post(
          '/api/common/tree/insertTreeSample',
          sample
        );
        await dispatch('selectTreeSampleList');
        return true;
      } catch (error) {
        console.error(error);
        return false;
      }
    },

    async deleteTreeSample({ dispatch }, sample) {
      try {
        const response = await Axios.post(
          '/api/common/tree/deleteTreeSample',
          sample
        );
        await dispatch('selectTreeSampleList');
        return true;
      } catch (error) {
        console.error(error);
        return false;
      }
    },

    async updateTreeSample({ dispatch }, sample) {
      try {
        const response = await Axios.post(
          '/api/common/tree/updateTreeSample',
          sample
        );
        await dispatch('selectTreeSampleList');
        return true;
      } catch (error) {
        console.error(error);
        return false;
      }
    },
    async upsertTreeSample({ dispatch }, sample) {
      try {
        const response = await Axios.post(
          '/api/common/tree/upsertTreeSample',
          sample
        );
        await dispatch('selectTreeSampleList');
        return true;
      } catch (error) {
        console.error(error);
        return false;
      }
    },

    updateNewRow({ commit, state }, newRow) {
      commit('setNewRow', newRow);
      commit('updateColumns');
    },
  },
  mutations: {
    setTreeData(state, data) {
      state.treeData = data;
    },
  },
};
