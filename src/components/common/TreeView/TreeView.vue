<template>
  <div>
    <TreeView
      :dataItems="treeDataItems"
      :expandIcons="true"
      size="large"
      :children-field="subItemsField"
      :ariaMultiselectable="false"
      :text-field="textField"
      @expandchange="onItemClick"
      @itemclick="onItemClick"
      item="item"
    >
      <template v-slot:item="{ props }">
        <span>
          <SvgIcon
            :icon="getIconByDepth(props.item.depth)"
            :key="props.item.text"
          />
          {{ props.item[textField] }}
        </span>
      </template>
    </TreeView>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue';
import { TreeView, processTreeViewItems } from '@progress/kendo-vue-treeview';
import { createDataTree } from '@progress/kendo-vue-treelist';
import { SvgIcon } from '@progress/kendo-vue-common';
import {
  checkboxIndeterminateIcon,
  kpiStatusDenyIcon,
  kpiStatusOpenIcon,
  minusIcon,
} from '@progress/kendo-svg-icons';

const props = defineProps({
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
  textField: {
    type: String,
    required: true,
    default: 'menuNm',
  },
});

const dataTree = ref([]);
const expand = ref({
  ids: [],
  idField: 'menuNm',
});
const select = ref(['']);

const getIconByDepth = depth => {
  switch (depth) {
    case 0:
      return checkboxIndeterminateIcon;
    case 1:
      return kpiStatusDenyIcon;
    case 2:
      return kpiStatusOpenIcon;
    case 3:
      return minusIcon;
    default:
      return '';
  }
};

const createDataTreeWithDepth = (items, depth = 0) => {
  return items.map(item => {
    const newItem = { ...item, depth };
    if (item[props.subItemsField] && item[props.subItemsField].length > 0) {
      newItem[props.subItemsField] = createDataTreeWithDepth(
        item[props.subItemsField],
        depth + 1
      );
    }
    return newItem;
  });
};

const onItemClick = event => {
  select.value = [event.itemHierarchicalIndex];
  onExpandChange(event);
};

const onExpandChange = event => {
  let ids = expand.value.ids.slice();
  const index = ids.indexOf(event.item.menuNm);
  index === -1 ? ids.push(event.item.menuNm) : ids.splice(index, 1);
  expand.value = {
    ids,
    idField: 'menuNm',
  };
};

const treeDataItems = computed(() =>
  processTreeViewItems(dataTree.value, {
    select: select.value,
    expand: expand.value,
    childrenField: props.subItemsField,
  })
);

watch(
  () => props.dataItems,
  newVal => {
    const tree = createDataTree(
      newVal,
      i => i.menuId,
      i => i.upMenuId,
      props.subItemsField
    );

    dataTree.value = createDataTreeWithDepth(tree);
  },
  { immediate: true }
);
</script>
