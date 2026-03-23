<template>
  <div class="join-wrap center-box">
    <div class="data-boxs error404 stack-row" style="gap: 40px">
      <p class="img">
        <img
          :src="require('@/assets/images/common/img-404.png')"
          alt="404 Image"
        />
      </p>
      <div class="stack-column" style="gap: 40px">
        <div class="stack-column" style="gap: 20px">
          <p class="img">
            <img
              :src="require('@/assets/images/common/img-404-text.svg')"
              alt="404 Text"
            />
          </p>
          <p class="err-text1">페이지를 찾을 수 없습니다.</p>
        </div>

        <!-- 하단 버튼 영역 -->
        <div class="bottom-button-area none-border">
          <Button @click="goBack"> 이전 페이지 </Button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { Button } from '@progress/kendo-vue-buttons';
import { useRouter } from 'vue-router';

// Use Vue Router for navigation
const router = useRouter();

const goBack = () => {
  router.back();
};
</script>

<style scoped>
.join-wrap {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
}

.data-boxs.error404 {
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
}

.stack-row {
  display: flex;
  flex-direction: row;
}

.stack-column {
  display: flex;
  flex-direction: column;
}

.bottom-button-area {
  display: flex;
  justify-content: center;
}

.none-border {
  border: none;
}

.img {
  margin: 0;
}

.err-text1 {
  font-size: 1.5rem;
  color: #ff0000;
}
</style>
