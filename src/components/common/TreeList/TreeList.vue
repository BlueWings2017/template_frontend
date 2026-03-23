<template>
  <div class="example-wrapper">
    <TreeList
      :dataItems="processedData"
      :editField="editField"
      :expand-field="expandField"
      :sub-items-field="subItemsField"
      @expandchange="onExpandChange"
      :columns="columns"
      toolbar="toolbar"
    >
      <template v-slot:toolbar>
        <Button title="추가" theme-color="primary" @click="openAddDialog">
          추가
        </Button>
      </template>
      <template v-slot:commandCell="{ props }">
        <CommandCell
          :data-item="props.dataItem"
          :editField="editField"
          @edit="edit"
          @remove="handleDelete"
          @addchild="openAddChildDialog"
        />
      </template>
    </TreeList>
    <TreeDialog
      v-if="itemInEdit"
      :data-item="itemInEdit"
      @insert="insert"
      @update="update"
      @cancel="cancel"
    />
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue';
import {
  TreeList,
  mapTree,
  extendDataItem,
  createDataTree,
  modifySubItems,
  removeItems,
} from '@progress/kendo-vue-treelist';
import { Button } from '@progress/kendo-vue-buttons';
import { useStore } from 'vuex';
import TreeDialog from './TreeDialog.vue';
import CommandCell from './CommandCell.vue';

const props = defineProps({
  columns: {
    type: Array,
    required: true,
    default: () => [],
  },
  dataItems: {
    type: Array,
    required: true,
    default: () => [],
  },
  subItemsField: {
    type: String,
    required: true,
    default: 'subMenu',
  },
});

const emit = defineEmits(['delete', 'insert', 'update']);

const store = useStore();

const expandField = 'expanded';
const editField = 'inEdit';
const itemInEdit = ref(undefined);
const expanded = ref([]);
const dataTree = ref([]);
const parentItem = ref(null);

const processedData = computed(() => addExpandField(dataTree.value));

watch(
  () => props.dataItems,
  newVal => {
    dataTree.value = createDataTree(
      newVal,
      i => i.menuId,
      i => i.upMenuId,
      props.subItemsField
    );
  },
  { immediate: true }
);

const openAddDialog = () => {
  itemInEdit.value = createNewItem();
};

const openAddChildDialog = dataItem => {
  parentItem.value = dataItem;
  itemInEdit.value = createNewItem();
};

const addRecord = () => {
  if (itemInEdit.value) {
    dataTree.value = [itemInEdit.value, ...dataTree.value];
  }
};

const addChild = () => {
  if (itemInEdit.value) {
    dataTree.value = modifySubItems(
      dataTree.value,
      props.subItemsField,
      item => item.menuId === parentItem.value.menuId,
      subItems => [itemInEdit.value, ...subItems]
    );
    expanded.value = [...expanded.value, parentItem.value.menuId];
  }
};

const edit = dataItem => {
  itemInEdit.value = extendDataItem(dataItem, props.subItemsField);
  itemInEdit.value.isInEdit = true;
};

const handleDelete = dataItem => {
  openConfirm(
    '삭제 확인',
    '<p>하위 항목도 삭제됩니다.</p><p>선택한 항목을 삭제하시겠습니까?</p>',
    () => {
      remove(dataItem);
    },
    () => {
      console.log('삭제 취소');
    }
  );
};

const remove = dataItem => {
  dataTree.value = removeItems(
    dataTree.value,
    props.subItemsField,
    i => i.menuId === dataItem.menuId
  );
  emit('delete', dataItem);
};

const insert = () => {
  if (parentItem.value) {
    addChild();
  } else {
    addRecord();
  }
  emit('insert', itemInEdit.value);
  itemInEdit.value = undefined;
  parentItem.value = null;
};

const update = () => {
  emit('update', itemInEdit.value);
  itemInEdit.value = undefined;
  parentItem.value = null;
};

const cancel = () => {
  itemInEdit.value = undefined;
  parentItem.value = null;
};

const onExpandChange = e => {
  expanded.value = e.value
    ? expanded.value.filter(id => id !== e.dataItem.menuId)
    : [...expanded.value, e.dataItem.menuId];
};

const addExpandField = dataTree => {
  return mapTree(dataTree, props.subItemsField, item =>
    extendDataItem(item, props.subItemsField, {
      [expandField]: expanded.value.includes(item.menuId),
    })
  );
};

const createNewItem = () => {
  return {
    seq: new Date().getTime(),
    menuId: '',
    menuNm: '',
    businessId: '1',
    isNew: true,
    upMenuId: parentItem.value ? parentItem.value.menuId : null,
    useYn: 'Y',
    authYn: 'Y',
  };
};

const openConfirm = async (title, contents, onConfirm, onCancel) => {
  try {
    const result = await store.dispatch('confirmModal/showConfirm', {
      title,
      contents,
    });
    if (result) {
      if (onConfirm) onConfirm();
    } else {
      if (onCancel) onCancel();
    }
  } catch (reject) {
    console.error(`${title} 처리 중 오류 발생:`, reject);
  }
};
</script>
