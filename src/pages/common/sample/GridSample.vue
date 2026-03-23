<template>
  <div class="contents" style="overflow: auto">
    <h3 class="content-title">그리드 사용 가이드</h3>

    <div class="data-boxs">
      <div class="stack-column" style="gap: 40px">
        <v-row>
          <v-col :cols="12">
            <CardTitle>Grid</CardTitle>

            <Card>
              <CardBody>
                <v-row>
                  <v-col :cols="12">
                    <KendoGrid
                      ref="kendoGrid"
                      :columns="columns"
                      :group="group"
                      :groupable="{ footer: 'visible', enabled: false }"
                      :gridItems="gridData"
                      :isPaging="true"
                      :insertButton="'추가'"
                      :insertPopTitle="'사용자 추가/수정'"
                      :toolbarSettings="{
                        total: '건이 검색되었습니다.',
                        excel: ['upload', 'download'],
                        print: true,
                      }"
                      :newRow="newRow"
                      :isMultiSelect="false"
                      @insertRow="handleInsertData"
                      @updateRow="handleUpdateData"
                      @deleteRow="handleDeleteData"
                      @rowSelected="rowSelected"
                      @pageChangeHandler="pageChangeHandler"
                      @excelUpload="excelUpload"
                    />
                  </v-col>
                </v-row>
              </CardBody>
            </Card>
          </v-col>
        </v-row>
      </div>
    </div>
  </div>
</template>

<script setup>
import '@progress/kendo-theme-default/dist/all.css';
import { Card, CardBody, CardTitle } from '@progress/kendo-vue-layout';
import KendoGrid from '@/components/common/Grid/KendoGrid.vue';
import { useStore } from 'vuex';
import { computed, onMounted } from 'vue';

const store = useStore();

const group = computed(() => store.state.gridSampleStore.group);
const gridData = computed(() => store.state.gridSampleStore.gridData);
const newRow = computed(() => store.state.gridSampleStore.newRow);
const columns = computed(() => store.getters['gridSampleStore/columns']);
const selectedDataItems = computed(
  () => store.getters['gridSampleStore/selectedDataItems']
);
const areAllSelected = computed(
  () => store.getters['gridSampleStore/areAllSelected']
);

onMounted(() => {
  store.dispatch('gridSampleStore/selectSampleList');
});

const handleInsertData = async data => {
  await store.dispatch('gridSampleStore/insertSample', data);
};

const handleUpdateData = async data => {
  await store.dispatch('gridSampleStore/updateSample', data);
};

const handleDeleteData = async data => {
  await store.dispatch('gridSampleStore/deleteSample', data);
};

const rowSelected = event => {
  console.log('rowSelected', event);
};

const pageChangeHandler = event => {
  console.log('pageChangeHandler');
};

const excelUpload = excelData => {
  console.log(excelData);
};

const openConfirm = async (title, contents, onConfirm, onCancel) => {
  try {
    const result = await store.dispatch('confirmModal/showConfirm', {
      title,
      contents,
    });
    if (result) {
      if (onConfirm) onConfirm(); // 사용자가 "확인" 선택
    } else {
      if (onCancel) onCancel(); // 사용자가 "취소" 선택
    }
  } catch (reject) {
    console.error(`${title} 처리 중 오류 발생:`, reject);
  }
};
</script>
