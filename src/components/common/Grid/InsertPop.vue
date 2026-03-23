<template>
  <div class="modal-wrap" :class="{ active: visible }" @click="onClose">
    <div class="modal middle-modal" @click.stop>
      <div class="pop-title-wrap">
        <p class="pop-tit">{{ title }}</p>
        <BtnIcClose @click="onClose" />
      </div>
      <div class="contents white stack-column" style="gap: 20px">
        <div class="data-area stack-column insert-pop">
          <div class="form-wrap">
            <div
              v-for="column in insertColumns"
              :key="column.field"
              class="write-form"
            >
              <p class="label" :for="column.field">
                {{ column.title }}
              </p>
              <Input
                v-if="
                  (column.cell === 'inputCell' && !column.insertTyp) ||
                  column.insertTyp === 'input'
                "
                :style="
                  isInvalid(column.field) ? { border: 'solid red 1px' } : {}
                "
                :key="resetKey"
                :pattern="column.pattern"
                :type="column.type"
                :value="rowData[column.field]"
                :disabled="column.disabled"
                :readonly="column.disabled"
                :id="column.field"
                :validity-styles="false"
                @input="e => handleChange(column.field, e.target.value)"
              />
              <InputId
                v-if="column.insertTyp === 'id'"
                :defaultValue="rowData[column.field]"
                :disabled="column.disabled"
                @change="handleChange(column.field, $event)"
              />
              <InputPhoneNo
                v-if="
                  (column.cell === 'phoneCell' && !column.insertTyp) ||
                  column.insertTyp === 'input'
                "
                :defaultValue="rowData[column.field]"
                :disabled="column.disabled"
                :id="column.field"
                @change="
                  value => {
                    handleChange(column.field, value);
                  }
                "
              />
              <NumericTextBox
                v-if="
                  (column.cell === 'numCell' && !column.insertTyp) ||
                  column.insertTyp === 'number'
                "
                :value="rowData[column.field]"
                :disabled="column.disabled"
                :spinners="false"
                @change="
                  value => {
                    handleChange(column.field, value);
                  }
                "
              />
              <InputDate
                v-if="
                  (column.cell === 'dateCell' && !column.insertTyp) ||
                  column.insertTyp === 'date'
                "
                :value="rowData[column.field]"
                :disabled="column.disabled"
                :id="column.field"
                @input="
                  value => {
                    handleChange(column.field, value);
                  }
                "
              />
              <Checkbox
                :id="column.field"
                v-if="
                  (column.cell === 'checkCell' && !column.insertTyp) ||
                  column.insertTyp === 'checkbox'
                "
                :disabled="column.disabled"
                :value="rowData[column.field]"
                @change="handleCheck(column.field, $event)"
              />
              <p
                v-if="
                  column.disabled &&
                  ((column.cell === 'selectCell' && !column.insertTyp) ||
                    column.insertTyp === 'filterSelect' ||
                    (column.cell === 'selectCell' && !column.insertTyp) ||
                    column.insertTyp === 'select')
                "
              >
                {{ rowData[column.field] || '정보없음' }}
              </p>
              <FilterSelectBox
                :id="column.field"
                v-if="
                  ((column.cell === 'selectCell' && !column.insertTyp) ||
                    column.insertTyp === 'filterSelect') &&
                  !column.disabled
                "
                :apiUrl="column.apiUrl"
                :param="column.param"
                :textField="column.textField"
                :dataItemKey="column.dataItemKey"
                :disabled="column.disabled"
                :reset="column.reset"
                :resetValue="column.resetValue"
                @input="
                  value => {
                    handleSelect(column.insertKey, column.dataItemKey, value);
                  }
                "
                :defaultValue="rowData[column.insertKey]"
              />
              <FilterSelectBox
                :id="column.field"
                v-if="
                  ((column.cell === 'selectCell' && !column.insertTyp) ||
                    column.insertTyp === 'select') &&
                  !column.disabled
                "
                :isFilter="false"
                :apiUrl="column.apiUrl"
                :param="column.param"
                :textField="column.textField"
                :dataItemKey="column.dataItemKey"
                :disabled="column.disabled"
                :reset="column.reset"
                :resetValue="column.resetValue"
                @input="
                  value => {
                    handleSelect(column.insertKey, column.dataItemKey, value);
                  }
                "
                :defaultValue="rowData[column.insertKey]"
              />
            </div>
          </div>
        </div>

        <div class="bottom-button-area">
          <Button @click="rowData.isNew ? onInsert() : onUpdate()">{{
            rowData.isNew ? '추가' : '수정'
          }}</Button>
          <Button @click="onClose">취소</Button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, computed, watchEffect } from 'vue';
import { useStore } from 'vuex';
import BtnIcClose from '@/components/btn/BtnIcClose.vue';
import FilterSelectBox from '../filter/FilterSelectBox.vue';
import { Button } from '@progress/kendo-vue-buttons';
import { Input, NumericTextBox, Checkbox } from '@progress/kendo-vue-inputs';
import InputPhoneNo from '../filter/InputPhoneNo.vue';
import InputId from '../filter/InputId.vue';
import InputDate from '../filter/InputDate.vue';

const props = defineProps({
  visible: {
    type: Boolean,
    default: false,
  },
  title: {
    type: String,
    default: '항목 추가',
  },
  columns: {
    type: Array,
    required: true,
  },
  defaultData: {
    type: Object,
    required: false,
  },
});

const emit = defineEmits(['change', 'insert', 'close', 'update']);

const store = useStore();
const rowData = reactive({});
const invalidFields = reactive({});
let resetKey = 0;

const insertColumns = computed(() => {
  return props.columns.filter(column => column.insert !== false);
});

watchEffect(() => {
  if (props.visible) {
    resetData();
    Object.assign(
      rowData,
      props.defaultData ? { ...props.defaultData } : insertNewRow()
    );
  } else {
    resetData();
  }
});

watchEffect(() => {
  emit('change', rowData);
});

function validateField(field, value) {
  const column = props.columns.find(col => col.field === field);
  if (column && column.pattern) {
    const pattern = new RegExp(column.pattern);
    invalidFields[field] = !pattern.test(value);
  } else {
    invalidFields[field] = false;
  }
}

function isInvalid(field) {
  return invalidFields[field];
}

function validateForm() {
  let valid = true;
  insertColumns.value.forEach(column => {
    if (column.pattern) {
      const value = rowData[column.field];
      const pattern = new RegExp(column.pattern);
      if (!pattern.test(value)) {
        invalidFields[column.field] = true;
        valid = false;
      } else {
        invalidFields[column.field] = false;
      }
    }
  });
  return valid;
}

function insertNewRow() {
  let data = {};
  insertColumns.value.forEach(column => {
    if (column.insertKey) {
      data[column.insertKey] = column.initialData || '';
    } else {
      data[column.field] = column.initialData || '';
    }
  });
  return data;
}

function onInsert() {
  if (validateForm()) {
    emit('insert', rowData);
  } else {
    store.dispatch('alertModal/showAlert', {
      title: '유효하지 않은 값',
      content: '유효하지 않은 값 (수정중)',
    });
  }
}

function onUpdate() {
  if (validateForm()) {
    emit('update', rowData);
  } else {
    store.dispatch('alertModal/showAlert', {
      title: '유효하지 않은 값',
      content: '유효하지 않은 값 (수정중)',
    });
  }
}

function onClose() {
  openConfirm('취소', '작성한 내용이 삭제됩니다.', () => {
    resetData();
    emit('close');
    resetKey++;
  });
}

function resetData() {
  Object.assign(rowData, insertNewRow());
  Object.keys(invalidFields).forEach(key => {
    invalidFields[key] = false;
  });
}

function handleCheck(field, event) {
  rowData[field] = event.value ? 'Y' : 'N';
}

function handleChange(field, data) {
  rowData[field] = data;
  validateField(field, data);
}

function handleSelect(insertKey, dataItemkey, event) {
  rowData[insertKey] = event[dataItemkey];
}

async function openConfirm(title, contents, onConfirm, onCancel) {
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
}
</script>
