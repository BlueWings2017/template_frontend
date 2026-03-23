<template>
  <Dialog @close="cancel">
    <div class="k-form k-form-horizontal">
      <div class="k-form-field">
        <label for="Employee" class="k-form-label">메뉴 ID</label>
        <div class="k-form-field-wrap">
          <KInput
            :style="{ width: '230px' }"
            name="menuId"
            v-model="itemInEdit.menuId"
          />
        </div>
      </div>
      <div class="k-form-field">
        <label for="Employee" class="k-form-label">메뉴명</label>
        <div class="k-form-field-wrap">
          <KInput
            :style="{ width: '230px' }"
            name="menuNm"
            v-model="itemInEdit.menuNm"
          />
        </div>
      </div>
      <div class="k-form-field">
        <label for="programId" class="k-form-label">프로그램 ID</label>
        <div class="k-form-field-wrap">
          <KInput
            :style="{ width: '230px' }"
            name="programId"
            v-model="itemInEdit.programId"
          />
        </div>
      </div>
      <div class="k-form-field">
        <KLabel editor-id="useYn" class="k-checkbox-label"> 사용여부 </KLabel>
        <div class="k-form-field-wrap">
          <span>
            <Checkbox name="useYn" id="useYn" v-model="useYn" />
          </span>
        </div>
      </div>
    </div>
    <DialogActionsBar layout="start">
      <Button theme-color="primary" @click="save" :svg-icon="saveIcon">
        {{ itemInEdit.isNew ? '추가' : '수정' }}
      </Button>
      <Button @click="cancel" :svg-icon="cancelIcon"> 취소 </Button>
    </DialogActionsBar>
  </Dialog>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { Dialog, DialogActionsBar } from '@progress/kendo-vue-dialogs';
import { Input as KInput, Checkbox } from '@progress/kendo-vue-inputs';
import { Label as KLabel } from '@progress/kendo-vue-labels';
import { Button } from '@progress/kendo-vue-buttons';
import { cancelIcon, saveIcon } from '@progress/kendo-svg-icons';

const props = defineProps({
  dataItem: Object,
});

const emit = defineEmits(['cancel', 'insert', 'update']);

const itemInEdit = ref({
  businessId: '1',
  menuId: '',
  menuNm: '',
  programId: '',
  useYn: 'Y',
});

const useYn = computed({
  get: () => itemInEdit.value.useYn === 'Y',
  set: value => {
    itemInEdit.value.useYn = value ? 'Y' : 'N';
  },
});

onMounted(() => {
  if (props.dataItem) {
    itemInEdit.value = props.dataItem;
  }
});

const cancel = () => {
  emit('cancel');
};

const save = () => {
  if (itemInEdit.value.isNew) {
    emit('insert');
  } else {
    emit('update');
  }
};
</script>
