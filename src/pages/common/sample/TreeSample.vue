<template>
  <div class="contents" style="overflow: auto">
    <app-title-container></app-title-container>
    <div class="data-boxs" style="height: 100%">
      <div class="stack-column" style="gap: 40px">
        <v-row>
          <v-col :cols="4">
            <CardTitle>Tree view Sample</CardTitle>
            <Card style="height: 100%">
              <CardBody>
                <v-row>
                  <div class="info-box" style="width: 100%">
                    <p class="fn-14">
                      뎁스별 아이콘 적용 <br />
                      메뉴에 속성 주어 아이콘 적용 가능
                    </p>
                  </div>
                </v-row>
                <v-row>
                  <v-col>
                    <TreeView
                      :dataItems="treeData"
                      :subItemsField="'subMenu'"
                      :textField="'menuNm'"
                    >
                    </TreeView>
                  </v-col>
                </v-row>
              </CardBody>
            </Card>
          </v-col>
          <v-col :cols="8">
            <CardTitle>Tree Sample</CardTitle>
            <Card>
              <CardBody>
                <v-row>
                  <v-col :cols="12">
                    <TreeList
                      :columns="columns"
                      :dataItems="treeData"
                      :subItemsField="'subMenu'"
                      @insert="handleInsertData"
                      @delete="handleDeleteData"
                      @update="handleUpdateData"
                    ></TreeList>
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
import { useStore } from 'vuex';
import { computed, onMounted } from 'vue';
import AppTitleContainer from '@/components/common/AppTitleContainer.vue';
import TreeList from '@/components/common/TreeList/TreeList.vue';
import TreeView from '@/components/common/TreeView/TreeView.vue';

const store = useStore();

const treeData = computed(() => store.state.treeSampleStore.treeData);
const columns = computed(() => store.getters['treeSampleStore/columns']);

const selectTreeSampleList = async () => {
  await store.dispatch('treeSampleStore/selectTreeSampleList');
};

const handleInsertData = async data => {
  await store.dispatch('treeSampleStore/insertTreeSample', data);
};

const handleUpdateData = async data => {
  await store.dispatch('treeSampleStore/updateTreeSample', data);
};

const handleDeleteData = async data => {
  await store.dispatch('treeSampleStore/deleteTreeSample', data);
};

onMounted(async () => {
  await selectTreeSampleList();
});
</script>
