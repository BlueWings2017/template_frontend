<template>
  <div class="login-wrap">
    <p :class="['img', 'active', `img-${currentImageIndex + 1}`]">&nbsp;</p>
    <div class="image-selector">
      <span
        v-for="(dot, index) in 5"
        :key="index"
        :class="['dot', { active: currentImageIndex === index }]"
        @click="selectImage(index)"
      ></span>
    </div>
    <div class="login-form">
      <div class="stack-column" style="gap: 40px">
        <h1 class="logo">
          <img :src="require(`@/assets/images/common/logo_w.png`)" alt="" />
        </h1>
        <div class="stack-column" style="gap: 25px">
          <div class="stack-column" style="gap: 10px">
            <p class="fn-14 bold">{{ $t('id') }}</p>
            <Input
              v-model="userId"
              :placeholder="$t('id')"
              autocomplete="username"
              @keyup.enter="handleLogin"
            ></Input>
          </div>
          <div class="stack-column" style="gap: 10px">
            <p class="fn-14 bold">{{ $t('password') }}</p>
            <Input
              type="password"
              v-model="userPassword"
              :placeholder="$t('password')"
              autocomplete="current-password"
              @keyup.enter="handleLogin"
            ></Input>
          </div>
          <div class="stack-row justify-content-space-between">
            <Checkbox :label="$t('saveId')" v-model="idSave" />
          </div>
          <Button :theme-color="'primary'" @click="handleLogin">
            {{ $t('login') }}
          </Button>
          <div class="stack-row justify-content-center" style="gap: 10px">
            <span class="g-text pointer">{{ $t('findId') }}</span>
            <span class="g-text">|</span>
            <span class="g-text pointer">{{ $t('findPw') }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onBeforeUnmount, onMounted } from 'vue';
import { useStore } from 'vuex';
import { useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { Button } from '@progress/kendo-vue-buttons';
import { Checkbox, Input } from '@progress/kendo-vue-inputs';

const { t } = useI18n();
const store = useStore();
const router = useRouter();

const idSave = ref(false);
const currentImageIndex = ref(
  parseInt(localStorage.getItem('currentImageIndex'), 10) || 0
);
const message = ref('');
const userId = ref(localStorage.getItem('userId') || '');
const userPassword = ref('');
const imageInterval = ref(null);
const status = computed(() => store.state.auth.status);
const loggedIn = computed(() => status.value.loggedIn);

onMounted(() => {
  if (loggedIn.value) {
    router.push('/');
  } else {
    if (userId.value) {
      idSave.value = true;
    }
  }
});

const selectImage = index => {
  currentImageIndex.value = index;
  localStorage.setItem('currentImageIndex', index);
};

const handleLogin = () => {
  if (userId.value == null || userId.value === '') {
    store.dispatch('alertModal/showAlert', {
      title: t('alarm'),
      contents: '아이디를 입력해 주세요.',
    });
    return;
  } else if (userPassword.value == null || userPassword.value === '') {
    store.dispatch('alertModal/showAlert', {
      title: t('alarm'),
      contents: '비밀번호를 입력해 주세요.',
    });
    return;
  } else {
    login();
  }
};

const login = async () => {
  const loginUser = {
    id: userId.value,
    password: userPassword.value,
  };

  if (idSave.value) {
    localStorage.setItem('userId', userId.value);
  } else {
    localStorage.removeItem('userId');
  }

  try {
    const response = await store.dispatch('auth/login', loginUser);
    console.log(response);
    if (response && response.accessToken) {
      router.go('/');
    } else if (response && response.user && response.user.useYn !== 'Y') {
      store.dispatch('alertModal/showAlert', {
        title: t('alarm'),
        contents: '활성화되지 않은 계정입니다. 관리자에게 문의하세요.',
      });
    } else {
      store.dispatch('confirmModal/showConfirm', {
        title: t('login'),
        contents: '접속중인 사용자입니다. 로그아웃 후 접속하시겠습니까?',
      });
    }
  } catch (error) {
    message.value =
      (error.response && error.response.data && error.response.data.message) ||
      error.message ||
      error.toString();
    const status = error.response && error.response.status;
    if (status === 401 || status === 500) {
      store.dispatch('alertModal/showAlert', {
        title: t('alarm'),
        contents: '아이디 또는 비밀번호를 잘못 입력했습니다.',
      });
    }
  }
};

onBeforeUnmount(() => {
  clearInterval(imageInterval);
});
</script>

<style scoped>
.image-selector {
  position: absolute;
  bottom: 10px;
  left: 10px;
  display: flex;
  justify-content: center;
}

.dot {
  height: 10px;
  width: 10px;
  margin: 0 5px;
  background-color: #bbb;
  border-radius: 50%;
  display: inline-block;
  cursor: pointer;
}

.dot.active {
  background-color: #717171;
}
</style>
