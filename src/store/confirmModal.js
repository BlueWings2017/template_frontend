export const confirmModal = {
  namespaced: true,
  state: {
    isVisible: false,
    title: '',
    contents: '',
    confirmCallback: null,
    cancelCallback: null,
  },
  actions: {
    showConfirm({ commit }, { title, contents }) {
      return new Promise((resolve, reject) => {
        commit('showConfirm', { title, contents, resolve, reject });
      });
    },
    closeConfirm({ commit }) {
      commit('closeConfirm');
    },
  },
  mutations: {
    showConfirm(state, { title, contents, resolve, reject }) {
      state.isVisible = true;
      state.title = title;
      state.contents = contents;
      state.resolve = resolve;
      state.reject = reject;
    },
    closeConfirm(state) {
      state.isVisible = false;
      state.title = '';
      state.contents = '';
      state.resolve = null;
      state.reject = null;
    },
  },
};
