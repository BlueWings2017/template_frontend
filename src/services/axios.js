import axios from 'axios';
import authHeader from './auth-header';
import authService from './auth.service';

function onErrer(error) {
  if (error.request.status === 401) {
    authService.logout();
  } else {
    throw error;
  }
}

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

class Axios {
  async getBlob(url, params) {
    try {
      const response = await axiosInstance.get(url, {
        responseType: 'blob',
        params,
      });
      return response.data;
    } catch (error) {
      onErrer(error);
    }
  }

  async get(url, params) {
    try {
      const response = await axiosInstance.get(url, { params });
      return response.data;
    } catch (error) {
      onErrer(error);
    }
  }

  async post(url, data) {
    try {
      const response = await axiosInstance.post(url, data);
      return response.data;
    } catch (error) {
      onErrer(error);
    }
  }

  async getApi(url, params) {
    try {
      const response = await axiosInstance.get(url, { params });
      return response.data;
    } catch (error) {
      console.log(error);
      //onErrer(error);
      throw error;
    }
  }

  async put(url, data) {
    try {
      const response = await axiosInstance.put(url, data);
      return response.data;
    } catch (error) {
      onErrer(error);
    }
  }

  async delete(url, params) {
    try {
      const response = await axiosInstance.delete(url, { params });
      return response.data;
    } catch (error) {
      onErrer(error);
    }
  }

  async formPost(url, data) {
    try {
      const response = await axiosInstance.post(url, data, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    } catch (error) {
      onErrer(error);
    }
  }
}

export default new Axios();
