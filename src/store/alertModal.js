export const alertModal = {
  namespaced: true,
  state: {
    isVisible: false,
    title: '',
    contents: '',
    callback: null,
  },
  actions: {
    showAlert({ commit }, { title, contents, callback = null }) {
      commit('showAlert', { title, contents, callback });
    },
    closeAlert({ commit }) {
      commit('closeAlert');
    },
  },
  mutations: {
    showAlert(state, { title, contents, callback }) {
      state.isVisible = true;
      state.title = title;
      state.contents = contents;
      state.callback = callback;
    },
    closeAlert(state) {
      state.isVisible = false;
      state.title = '';
      state.contents = '';
      state.callback = null;
    },
  },
};
