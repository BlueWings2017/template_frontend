<template>
  <div class="contents">
    <AppTitleContainer />
    <div class="stack-column" style="gap: 10px">
      <div class="data-boxs">
        <div class="form-wrap">
          <div class="search-form">
            <div class="data">
              <p class="box-label">코드명 또는 설정 값</p>
              <Input
                :value="searchKey.value"
                @input="event => setSearchKey(event.target.value)"
                @keydown.enter="selectLocaleList"
              />
              <Button
                class="abr"
                theme-color="primary"
                @click="selectLocaleList"
              >
                <BtnIcSearch />
                {{ $t('search') }}
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div class="info-box">
        <p class="fn-14">
          각 언어마다 어순이 다르기 때문에, 완전한 문장 전체를 설정하는 것이
          좋습니다.
        </p>
      </div>
      <div class="data-boxs stack-column" style="gap: 10px">
        <KendoGrid
          ref="kendoGrid"
          :columns="columns"
          :groupable="{ footer: 'visible', enabled: false }"
          :gridItems="gridData"
          :isPaging="true"
          :isMultiSelect="true"
          insertButton="추가"
          :toolbarSettings="{
            total: '건이 검색되었습니다.',
            excel: ['upload', 'download'],
            print: true,
          }"
          :newRow="newRow"
          @deleteRows="handleDeleteRows"
          @updateRows="handleUpsertRows"
          @rowSelected="rowSelected"
          @pageChangeHandler="pageChangeHandler"
          @excelUpload="excelUpload"
          @updateNewRow="updateNewRow"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import '@progress/kendo-theme-default/dist/all.css';
import { ref, computed, onMounted } from 'vue';
import { useStore } from 'vuex';
import { Input } from '@progress/kendo-vue-inputs';
import { Button } from '@progress/kendo-vue-buttons';
import KendoGrid from '@/components/common/Grid/KendoGrid.vue';
import BtnIcSearch from '@/components/btn/BtnIcSearch.vue';
import AppTitleContainer from '@/components/common/AppTitleContainer.vue';
import { updateI18nInstance } from '@/i18n';

const store = useStore();
const searchKey = computed(() => store.state.localeStore.searchKey);
const newRow = computed(() => store.state.localeStore.newRow);
const gridData = computed(() => store.state.localeStore.gridData);
const columns = computed(() => store.getters['localeStore/columns']);

const setSearchKey = key => {
  store.commit('localeStore/setSearchKey', key);
};

const selectLocaleList = async () => {
  await store.dispatch('localeStore/selectLocaleList', {});
};

const handleUpsertRows = async data => {
  await store.dispatch('localeStore/upsertLocales', data);
  await updateI18nInstance(store.i18n);
};

const handleDeleteRows = async data => {
  await store.dispatch('localeStore/deleteLocales', data);
  await updateI18nInstance(store.i18n);
};

const rowSelected = event => {
  console.log('rowSelected', event);
};

const pageChangeHandler = event => {
  console.log('pageChangeHandler', event);
};

const excelUpload = excelData => {
  console.log(excelData);
};

const updateNewRow = async newRow => {
  await store.dispatch('localeStore/updateNewRow', newRow);
};

const openConfirm = async (title, contents, onConfirm, onCancel) => {
  try {
    const result = await store.dispatch('confirmModal/showConfirm', {
      title,
      contents,
    });
    if (result) {
      onConfirm();
    } else {
      onCancel();
    }
  } catch (reject) {
    console.error(`${title} 처리 중 오류 발생:`, reject);
  }
};

onMounted(async () => {
  await selectLocaleList();
});
</script>
