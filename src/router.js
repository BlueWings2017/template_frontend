import { createWebHistory, createRouter } from 'vue-router';
import store from './store';

// Layouts
import DefaultLayout from './layout/DefaultLayout.vue';
import FullLayout from './layout/FullLayout.vue';
import LoginLayout from './layout/LoginLayout.vue';

// Pages
import IndexPage from './pages/common/IndexPage.vue';
import LoginPage from './pages/common/LoginPage.vue';
import ErrorPage404 from './pages/error/ErrorPage404.vue';

const appStore = store;

// Generate menu components dynamically from the store
const menuComponent = appStore.state.common.menuList
  .filter(x => x.directory && x.path)
  .map(menu => {
    return {
      layout: menu.layout,
      path: menu.path,
      component: () => import('@/pages' + menu.directory),
    };
  });

const routes = [
  {
    path: '/',
    component: DefaultLayout,
    redirect: '/',
    children: [
      {
        path: '',
        component: IndexPage,
      },
      ...menuComponent.filter(x => !x.layout || x.layout === 'DefaultLayout'),
    ],
  },
  {
    path: '/login',
    component: LoginLayout,
    children: [
      {
        path: '',
        component: LoginPage,
      },
      ...menuComponent.filter(x => x.layout === 'LoginLayout'),
    ],
  },
  {
    path: '/error404',
    component: LoginLayout,
    children: [
      {
        path: '',
        component: ErrorPage404,
      },
    ],
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/error404',
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, from, next) => {
  const publicPages = [
    '/login',
    '/error404',
    ...appStore.state.common.menuList
      .filter(x => x.authYn === 'N')
      .map(menu => menu.path),
  ];
  let authRequired = !publicPages.includes(to.path);

  if (authRequired && to.path.includes(process.env.VUE_APP_FILEROOT)) {
    authRequired = false;
  }

  const loggedIn = appStore.state.auth.status.loggedIn;

  if (authRequired && !loggedIn) {
    appStore.dispatch('common/setMenuList', []);
    next('/login');
  } else {
    const history = appStore.state.common.menuHistory;
    if (
      to.path !== '/' &&
      !history.includes(to.path) &&
      routes
        .find(route => route.component === DefaultLayout)
        ?.children?.some(child => child.path.toLowerCase() === to.path)
    ) {
      history.push(to.path);
    }

    appStore.dispatch('common/setMenuHistory', history);
    next();
  }
});

router.onError(error => {
  if (error.name === 'ChunkLoadError') {
    window.location.reload(true);
  }
});

export default router;
