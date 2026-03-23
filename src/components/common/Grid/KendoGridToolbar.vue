<template>
  <div
    class="stack-row justify-content-space-between"
    style="margin-bottom: 10px"
    v-if="settings && (settings.total || settings.excel || settings.print)"
  >
    <div class="stack-row" style="gap: 10px; max-width: 100%">
      <p class="fn-14 bold" v-if="settings.sum && settings.sum.field">
        {{ settings.sum.prefix || '' }}
        <span class="c-text">{{ settings.sumfield || 0 }}</span>
        {{ settings.sum.postfix || '' }}
      </p>
      <p class="fn-14 bold" v-if="settings.total">
        {{ $t('total') }}
        <span class="c-text">{{ oriGridData.length || 0 }}</span>
        {{
          settings.total && settings.total !== ''
            ? settings.total
            : $t('totalCommonText')
        }}
      </p>
    </div>
    <div class="stack-row" style="gap: 10px; max-width: 100%">
      <input
        type="file"
        ref="fileInput"
        @change="excelUpload"
        style="display: none"
        v-if="settings.excel && settings.excel.length > 0"
      />
      <DropDownButton
        :items="settings.excel"
        :item-render="'itemRender'"
        class="excel-button"
        v-if="settings.excel && settings.excel.length > 0"
      >
        <img :src="require(`@/assets/images/common/btn/ic-btn-xls.png`)" />
        {{ $t('excel') }}
        <template v-slot:itemRender="{ props }">
          <div v-if="props.item === 'upload'" @click="$refs.fileInput.click()">
            <p class="fn-14 bold">
              <SvgIcon :icon="uploadIcon" :size="'medium'" />
              {{ $t(props.item) }}
            </p>
          </div>
          <div v-if="props.item === 'download'" @click="excelDownload">
            <p class="fn-14 bold">
              <SvgIcon :icon="downloadIcon" :size="'medium'" />
              {{ $t(props.item) }}
            </p>
          </div>
        </template>
      </DropDownButton>
      <Button class="line-bg small" v-if="settings.print" @click="print">
        <BtnIcPrint />
        {{ $t('print') }}
      </Button>

      <Button class="small" @click="handleInesrt">추가</Button>

      <Button class="small" v-if="isMultiSelect" @click="handleSave"
        >저장</Button
      >
      <Button class="small" v-if="isMultiSelect" @click="handleDelete"
        >삭제</Button
      >
      <Button class="small" v-if="isMultiSelect" @click="handleReset"
        >원상 복구</Button
      >
    </div>
  </div>
</template>

<script setup>
import { DropDownButton, Button } from '@progress/kendo-vue-buttons';
import { SvgIcon } from '@progress/kendo-vue-common';
import BtnIcPrint from '@/components/btn/BtnIcPrint.vue';
import {
  downloadIcon,
  uploadIcon,
  filePdfIcon,
} from '@progress/kendo-svg-icons';
import { defineProps, defineEmits, onMounted, ref } from 'vue';

// Props
const props = defineProps({
  settings: {
    type: Object,
    required: true,
    default: () => ({}),
  },
  isMultiSelect: {
    type: Boolean,
    required: true,
  },
  tempGridData: {
    type: Array,
    required: true,
    default: () => [],
  },
  oriGridData: {
    type: Array,
    required: true,
    default: () => [],
  },
});

// Emits
const emit = defineEmits([
  'excelUpload',
  'excelDownload',
  'print',
  'insertTempRow',
  'deleteRows',
  'resetRows',
  'updateRows',
]);

const fileInput = ref(null);

const icons = {
  downloadIcon,
  uploadIcon,
  filePdfIcon,
};

// Methods
function excelUpload(e) {
  emit('excelUpload', e);
}

function excelDownload() {
  emit('excelDownload');
}

function print() {
  emit('print');
}

function handleInesrt() {
  emit('insertTempRow');
}

function handleDelete() {
  const items = props.tempGridData.filter(el => el.selected === true);
  emit('deleteRows', items);
}

function handleReset() {
  emit('resetRows');
}

function handleSave() {
  const items = props.tempGridData.filter(el => el.selected === true);
  emit('updateRows', items);
}

onMounted(() => {
  const excelButton = document.querySelector('.excel-button .k-button');
  if (excelButton) {
    excelButton.classList.add('line-bg', 'small');
  }
});
</script>

<style scoped>
/* Add any styles if necessary */
</style>
