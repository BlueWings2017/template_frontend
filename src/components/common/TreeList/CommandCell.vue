<template>
  <td class="k-command-cell">
    <Button v-if="!isInEdit" @click="addChildHandler" type="button">
      하위 추가
    </Button>
    <Button
      theme-color="primary"
      class="k-grid-edit-command"
      @click="editHandler"
    >
      수정
    </Button>

    <Button class="k-grid-remove-command" @click="removeHandler"> 삭제 </Button>
  </td>
</template>

<script setup>
import { computed } from 'vue';
import { Button } from '@progress/kendo-vue-buttons';

const props = defineProps({
  field: String,
  dataItem: Object,
  format: String,
  className: String,
  columnIndex: Number,
  columnsCount: Number,
  rowType: String,
  level: Number,
  expanded: Boolean,
  editor: String,
});

const emit = defineEmits(['addchild', 'save', 'edit', 'cancel', 'remove']);

const isInEdit = computed(() => props.dataItem['inEdit']);
const isNew = computed(() => props.dataItem.isNew);

const editText = computed(() => {
  if (isInEdit.value) {
    return isNew.value ? 'Add' : 'Update';
  } else {
    return 'Edit';
  }
});

const removeText = computed(() => {
  if (isInEdit.value) {
    return isNew.value ? 'Discard' : 'Cancel';
  } else {
    return 'Remove';
  }
});

const addChildHandler = () => {
  emit('addchild', props.dataItem);
};

const editHandler = () => {
  const command = isInEdit.value ? 'save' : 'edit';
  emit(command, props.dataItem);
};

const removeHandler = () => {
  const command = isInEdit.value ? 'cancel' : 'remove';
  emit(command, props.dataItem);
};
</script>
