<template>
  <div class="contents" style="overflow: auto">
    <h3 class="content-title">그리드 사용 가이드 (다중로우 수정)</h3>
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
                      :isMultiSelect="true"
                      :insertButton="'추가'"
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
import XLSX from 'xlsx';
import { useStore } from 'vuex';
import { ref, computed, onMounted } from 'vue';

const store = useStore();

const newRow = computed(() => store.state.gridSampleMultiStore.newRow);
const group = computed(() => store.state.gridSampleMultiStore.group);
const gridData = computed(() => store.state.gridSampleMultiStore.gridData);
const columns = computed(() => store.getters['gridSampleMultiStore/columns']);

const selectSampleList = async () => {
  await store.dispatch('gridSampleMultiStore/selectSampleList');
};

const handleUpsertRows = async data => {
  await store.dispatch('gridSampleMultiStore/upsertSamples', data);
};

const handleDeleteRows = async data => {
  await store.dispatch('gridSampleMultiStore/deleteSamples', data);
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
  await store.dispatch('gridSampleMultiStore/updateNewRow', newRow);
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
  await selectSampleList();
});
</script>
