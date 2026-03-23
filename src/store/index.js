import { createStore } from 'vuex';
import { common } from './common';
import { auth } from './auth.module';
import { alertModal } from './alertModal';
import { confirmModal } from './confirmModal';
import { localeStore } from './pages/localeStore';
import { gridSampleMultiStore } from './pages/gridSampleMultiStore';
import { gridSampleStore } from './pages/gridSampleStore';
import { gridSamplePopStore } from './pages/gridSamplePopStore';
import { treeSampleStore } from './pages/treeSampleStore';
const store = createStore({
  modules: {
    common,
    auth,
    alertModal,
    confirmModal,
    localeStore,
    gridSampleStore,
    gridSamplePopStore,
    gridSampleMultiStore,
    treeSampleStore,
  },
});

export default store;
