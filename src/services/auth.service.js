import axios from 'axios';
import authHeader from './auth-header';

const authInstance = axios.create({
  baseURL: '/api/auth/',
});

authInstance.interceptors.request.use(
  config => {
    // trigger 'loading=true' event here
    $('.loading-wrap').show();
    return config;
  },
  error => {
    // trigger 'loading=false' event here
    $('.loading-wrap').hide();
    return Promise.reject(error);
  }
);

authInstance.interceptors.response.use(
  response => {
    // trigger 'loading=false' event here
    $('.loading-wrap').hide();
    return response;
  },
  error => {
    // trigger 'loading=false' event here
    $('.loading-wrap').hide();
    return Promise.reject(error);
  }
);

const axiosInstance = axios.create({
  headers: {
    ...authHeader(),
  },
});

axiosInstance.interceptors.request.use(
  config => {
    // trigger 'loading=true' event here
    $('.loading-wrap').show();
    return config;
  },
  error => {
    // trigger 'loading=false' event here
    $('.loading-wrap').hide();
    return Promise.reject(error);
  }
);

axiosInstance.interceptors.response.use(
  response => {
    // trigger 'loading=false' event here
    $('.loading-wrap').hide();
    return response;
  },
  error => {
    // trigger 'loading=false' event here
    $('.loading-wrap').hide();
    return Promise.reject(error);
  }
);

class AuthService {
  login(user) {
    return authInstance.post('signin', user).then(response => {
      if (response.data.accessToken) {
        const userState = {
          status: { loggedIn: true },
          user: {
            ...response.data.user,
            accessToken: response.data.accessToken,
          },
        };
        sessionStorage.setItem('userState', JSON.stringify(userState));
        localStorage.setItem('tab', JSON.stringify([]));
      }

      return response.data;
    });
  }

  //로그아웃
  logout() {
    try {
      axiosInstance.post('/api/user/signout');
    } catch {}

    //유저정보 삭제 > accessToken 폐기
    const userState = JSON.parse(sessionStorage.getItem('userState'));
    userState.status.loggedIn = false;
    userState.user.accessToken = null;

    sessionStorage.setItem('userState', JSON.stringify(userState));
    window.location = '/login';
  }
  //회원가입
  register(user, roles) {
    return authInstance.post('signup', {
      userId: user.userId,
      phoneNumber: user.phoneNumber,
      email: user.email,
      password: user.password,
      roles: roles,
    });
  }
}

export default new AuthService();
