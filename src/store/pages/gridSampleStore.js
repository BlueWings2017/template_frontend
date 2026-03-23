import Utils from '@/utils/common';
import Axios from '@/services/axios.js';

export const gridSampleStore = {
  namespaced: true,
  state: {
    //Grid
    newRow: {
      gender: '',
      mobileNo: '',
      sysRegDt: '2024-07-05',
      useYn: 'Y',
      salary: 100000,
      age: 40,
      role: 'ROLE_USER',
    },
    group: [
      {
        field: 'gender',
        aggregates: [
          { field: 'age', aggregate: 'average' },
          { field: 'salary', aggregate: 'average' },
        ],
      },
    ],

    gridData: [],
  },

  getters: {
    selectedDataItems: (state, getters, rootState) => {
      return state.gridData.filter(item => item.selected === true);
    },

    columns: (state, getters) => {
      return [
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
          title: '수정/삭제',
          cell: 'commandCell',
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

    async insertSample({ dispatch }, sample) {
      try {
        const response = await Axios.post(
          '/api/common/sample/insertSample',
          sample
        );
        await dispatch('selectSampleList');
        return true;
      } catch (error) {
        console.error(error);
        return false;
      }
    },

    async deleteSample({ dispatch }, sample) {
      try {
        const response = await Axios.post(
          '/api/common/sample/deleteSample',
          sample
        );
        await dispatch('selectSampleList');
        return true;
      } catch (error) {
        console.error(error);
        return false;
      }
    },

    async updateSample({ dispatch }, sample) {
      try {
        const response = await Axios.post(
          '/api/common/sample/updateSample',
          sample
        );
        await dispatch('selectSampleList');
        return true;
      } catch (error) {
        console.error(error);
        return false;
      }
    },
    async upsertSample({ dispatch }, sample) {
      try {
        const response = await Axios.post(
          '/api/common/sample/upsertSample',
          sample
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
