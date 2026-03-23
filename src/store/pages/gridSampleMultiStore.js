import Utils from '@/utils/common';
import Axios from '@/services/axios.js';

export const gridSampleMultiStore = {
  namespaced: true,
  state: {
    //Grid

    group: [
      {
        field: 'gender',
        aggregates: [
          { field: 'age', aggregate: 'average' },
          { field: 'salary', aggregate: 'average' },
        ],
      },
    ],
    newRow: {
      gender: '',
      mobileNo: '',
      sysRegDt: '2024-07-05',
      useYn: 'Y',
      salary: 100000,
      age: 40,
      role: 'ROLE_USER',
    },
    gridData: [],
  },

  getters: {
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
          field: 'name',
          title: '이름',
          cell: 'inputCell',
        },
        {
          field: 'mobileNo',
          title: '휴대폰 번호',
          cell: 'phoneCell',
        },
        {
          field: 'sysRegDt',
          title: '가입일자',
          cell: 'dateCell',
        },
        {
          field: 'useYn',
          title: '활성화여부',
          cell: 'checkCell',
          checkValue: { true: 'Y', false: 'N' },
        },
        {
          field: 'salary',
          title: '급여',
          cell: 'numCell',
          groupfooterTemplate: '평균',
          agg: 'average',
        },
        {
          field: 'age',
          title: '나이',
          cell: 'numCell',
          groupfooterTemplate: '평균',
          agg: 'average',
        },
        {
          field: 'role',
          title: '권한',
          cell: 'selectCell',
          options: [
            { cd: 'ROLE_ADMIN', cdNm: '관리' },
            { cd: 'ROLE_VISIT', cdNm: '방문' },
            { cd: 'ROLE_USER', cdNm: '가입자' },
          ],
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
    async selectSampleList({ commit, getters, dispatch }) {
      try {
        const response = await Axios.post(
          '/api/common/sample/selectSampleList'
        );
        commit('setGridData', response);
      } catch (error) {
        console.error(error);
      }
    },
    async insertSamples({ dispatch }, sampleList) {
      try {
        const response = await Axios.post(
          '/api/common/sample/insertSamples',
          sampleList
        );
        await dispatch('selectSampleList');
        return true;
      } catch (error) {
        console.error(error);
        return false;
      }
    },
    async deleteSamples({ dispatch }, sampleList) {
      try {
        const response = await Axios.post(
          '/api/common/sample/deleteSamples',
          sampleList
        );
        await dispatch('selectSampleList');
        return true;
      } catch (error) {
        console.error(error);
        return false;
      }
    },
    async updateSamples({ dispatch }, sampleList) {
      try {
        const response = await Axios.post(
          '/api/common/sample/updateSamples',
          sampleList
        );
        await dispatch('selectSampleList');
        return true;
      } catch (error) {
        console.error(error);
        return false;
      }
    },
    async upsertSamples({ dispatch }, sampleList) {
      console.log(sampleList);
      try {
        const response = await Axios.post(
          '/api/common/sample/upsertSamples',
          sampleList
        );
        await dispatch('selectSampleList');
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
    setGridData(state, data) {
      state.gridData = data;
    },
  },
};
