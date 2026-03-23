<template>
  <div class="contents" style="overflow: auto">
    <AppTitleContainer></AppTitleContainer>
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
                      :insertPopup="true"
                      @toggleInsertPopup="toggleInsertPopup"
                      @insertRow="handleInsertData"
                      @updateRow="handleUpdateData"
                      @deleteRow="handleDeleteData"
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
    <InsertPopSample
      :insertPopTitle="'사용자 추가/수정'"
      :visible="isOpenInsertPop"
      :columns="columns"
      :defaultData="editItem"
      @close="toggleInsertPopup"
      @insert="handleInsertData"
      @update="handleUpdateData"
    ></InsertPopSample>
  </div>
</template>

<script setup>
import '@progress/kendo-theme-default/dist/all.css';
import { Card, CardBody, CardTitle } from '@progress/kendo-vue-layout';
import KendoGrid from '@/components/common/Grid/KendoGrid.vue';
import InsertPopSample from '@/components/modals/gridSamplePop/InsertPopSample.vue';
import AppTitleContainer from '@/components/common/AppTitleContainer.vue';
import { useStore } from 'vuex';
import { ref, computed, onMounted } from 'vue';

const store = useStore();

const isOpenInsertPop = ref(false);
const editItem = ref({});

const group = computed(() => store.state.gridSamplePopStore.group);
const gridData = computed(() => store.state.gridSamplePopStore.gridData);
const newRow = computed(() => store.state.gridSamplePopStore.newRow);
const columns = computed(() => store.getters['gridSamplePopStore/columns']);

const selectSampleList = async () => {
  await store.dispatch('gridSamplePopStore/selectSampleList');
};

const toggleInsertPopup = () => {
  isOpenInsertPop.value = !isOpenInsertPop.value;
};

const handleInsertData = async data => {
  await store.dispatch('gridSamplePopStore/insertSample', data);
};

const handleUpdateData = async data => {
  await store.dispatch('gridSamplePopStore/updateSample', data);
};

const handleDeleteData = async data => {
  await store.dispatch('gridSamplePopStore/deleteSample', data);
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
  await store.dispatch('gridSamplePopStore/updateNewRow', newRow);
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
