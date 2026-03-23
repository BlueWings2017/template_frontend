<template>
  <div class="gridContainer" ref="gridContainer">
    <KendoGridToolbar
      :isMultiSelect="props.isMultiSelect"
      :settings="props.toolbarSettings"
      :oriGridData="state.oriGridData"
      :tempGridData="state.tempGridData"
      @excelUpload="excelUpload"
      @excelDownload="excelDownload"
      @print="exportPDF"
      @insertTempRow="insertTempRow"
      @deleteRows="deleteRows"
      @updateRows="updateRows"
      @resetRows="resetRows"
    />
    <GridPdfExport ref="gridPdfExport">
      <Grid
        ref="grid"
        :data-items="state.gridData"
        :edit-field="'inEdit'"
        :expand-field="state.expandField"
        :selected-field="state.selectedField"
        :sortable="props.sortable"
        :filterable="props.filterable"
        :pageable="pageable"
        :pagesize="state.pagesize"
        :groupable="props.groupable"
        :group="props.group"
        :scrollable="'scrollable'"
        :selectable="true"
        :resizable="true"
        :dataItemKey="props.dataItemKey"
        :sort="state.sort"
        :take="state.take"
        :skip="state.skip"
        :total="state.total"
        :isMultiSelect="props.isMultiSelect"
        :columns="showColumns"
        @itemchange="itemChange"
        @datastatechange="dataStateChange"
        @sortchange="sortchange"
        @pagechange="pagechange"
        @expandchange="expandChange"
        @rowclick="rowclick"
        @selectionchange="selectionchange"
        @headerselectionchange="headerselectionchange"
      >
        <template v-slot:commandCell="{ props: cellProps }">
          <td v-if="cellProps.rowType !== 'groupHeader'">
            <CommandCell
              v-if="cellProps.rowType === 'data'"
              :data-item="cellProps.dataItem"
              :column="getColumn(cellProps)"
              @edit="editHandler"
              @deleteRow="deleteRow"
              @insertRow="insertRow"
              @updateRow="updateRow"
              @resetRow="resetRow"
            />
            <GroupFooterCell
              v-if="cellProps.rowType === 'groupFooter'"
              :data-item="cellProps.dataItem"
              :field="cellProps.field"
              :column="getColumn(cellProps)"
            />
          </td>
        </template>
        <template v-slot:editCell="{ props: cellProps }">
          <td v-if="cellProps.rowType !== 'groupHeader'">
            <EditCell
              v-if="cellProps.rowType === 'data'"
              :data-item="cellProps.dataItem"
              :column="getColumn(cellProps)"
              @edit="editHandler"
              @deleteRow="deleteRow"
              @updateTempRow="updateTempRow"
              @resetRow="resetRow"
            />
            <GroupFooterCell
              v-if="cellProps.rowType === 'groupFooter'"
              :data-item="cellProps.dataItem"
              :field="cellProps.field"
              :column="getColumn(cellProps)"
            />
          </td>
        </template>
        <template v-slot:numCell="{ props: cellProps }">
          <td v-if="cellProps.rowType === 'data'">
            <NumCell
              ref="numCell"
              :data-item="cellProps.dataItem"
              :field="cellProps.field"
              :column="getColumn(cellProps)"
              @change="handleChange(cellProps, $event)"
            />
          </td>
          <td v-if="cellProps.rowType === 'groupFooter'">
            <GroupFooterCell
              :data-item="cellProps.dataItem"
              :field="cellProps.field"
              :column="getColumn(cellProps)"
            />
          </td>
        </template>
        <template v-slot:inputCell="{ props: cellProps }">
          <td v-if="cellProps.rowType === 'data'">
            <InputCell
              :column="getColumn(cellProps)"
              :data-item="cellProps.dataItem"
              :field="cellProps.field"
              @change="handleChange(cellProps, $event)"
            />
          </td>
          <td v-if="cellProps.rowType === 'groupFooter'">
            <GroupFooterCell
              :data-item="cellProps.dataItem"
              :field="cellProps.field"
              :column="getColumn(cellProps)"
            />
          </td>
        </template>
        <template v-slot:dateCell="{ props: cellProps }">
          <td v-if="cellProps.rowType === 'data'">
            <DateCell
              :data-item="cellProps.dataItem"
              :field="cellProps.field"
              @change="handleChange(cellProps, $event)"
            />
          </td>
          <td v-if="cellProps.rowType === 'groupFooter'">
            <GroupFooterCell
              :data-item="cellProps.dataItem"
              :field="cellProps.field"
              :column="getColumn(cellProps)"
            />
          </td>
        </template>
        <template v-slot:checkCell="{ props: cellProps }">
          <td v-if="cellProps.rowType === 'data'">
            <CheckCell
              :data-item="cellProps.dataItem"
              :field="cellProps.field"
              :checkValue="getCheckValue(cellProps)"
              @select="selectionchange"
              @change="handleChange(cellProps, $event)"
              :column="getColumn(cellProps)"
            />
          </td>
          <td v-if="cellProps.rowType === 'groupFooter'">
            <GroupFooterCell
              :data-item="cellProps.dataItem"
              :field="cellProps.field"
              :column="getColumn(cellProps)"
            />
          </td>
        </template>
        <template v-slot:buttonCell="{ props: cellProps }">
          <td v-if="cellProps.rowType === 'data'">
            <ButtonCell
              :data-item="cellProps.dataItem"
              :field="cellProps.field"
              :column="getColumn(cellProps)"
            />
          </td>
          <td v-if="cellProps.rowType === 'groupFooter'">
            <GroupFooterCell
              :data-item="cellProps.dataItem"
              :field="cellProps.field"
              :column="getColumn(cellProps)"
            />
          </td>
        </template>
        <template v-slot:selectCell="{ props: cellProps }">
          <td v-if="cellProps.rowType === 'data'">
            <SelectCell
              :data-item="cellProps.dataItem"
              :field="cellProps.field"
              :column="getColumn(cellProps)"
              @change="handleChange(cellProps, $event)"
            />
          </td>
          <td v-if="cellProps.rowType === 'groupFooter'">
            <GroupFooterCell
              :data-item="cellProps.dataItem"
              :field="cellProps.field"
              :column="getColumn(cellProps)"
            />
          </td>
        </template>
        <template v-slot:phoneCell="{ props: cellProps }">
          <td v-if="cellProps.rowType === 'data'">
            <PhoneCell
              ref="phoneCell"
              :data-item="cellProps.dataItem"
              :field="cellProps.field"
              :column="getColumn(cellProps)"
              @change="handleChange(cellProps, $event)"
            />
          </td>
          <td v-if="cellProps.rowType === 'groupFooter'">
            <GroupFooterCell
              :data-item="cellProps.dataItem"
              :field="cellProps.field"
              :column="getColumn(cellProps)"
            />
          </td>
        </template>
        <GridNoRecords> 데이터 없음 </GridNoRecords>
      </Grid>
    </GridPdfExport>
  </div>
</template>

<script setup>
import { ref, computed, reactive, watch, nextTick } from 'vue';
import { useStore } from 'vuex';
import { process } from '@progress/kendo-data-query';
import { Grid, GridNoRecords } from '@progress/kendo-vue-grid';
import { GridPdfExport, savePDF } from '@progress/kendo-vue-pdf';
import { saveExcel } from '@progress/kendo-vue-excel-export';
import KendoGridToolbar from './KendoGridToolbar.vue';
import CommandCell from './CommandCell';
import EditCell from './EditCell';
import NumCell from './NumCell';
import GroupFooterCell from './GroupFooterCell';
import InputCell from './InputCell';
import DateCell from './DateCell';
import CheckCell from './CheckCell';
import ButtonCell from './ButtonCell';
import SelectCell from './SelectCell';
import PhoneCell from './PhoneCell';
import InsertPop from './InsertPop.vue';
import Utils from '../../../utils/common.js';

const props = defineProps({
  columns: {
    type: Array,
    required: true,
    default: () => [],
  },
  sortable: {
    type: Object,
    required: false,
    default: () => ({
      mode: 'single',
    }),
  },
  filterable: {
    required: false,
    default: false,
  },
  groupable: {
    required: false,
    default: true,
  },
  newRow: {
    type: Object,
    required: false,
  },
  toolbarSettings: {
    type: Object,
    required: false,
  },
  gridItems: {
    type: Array,
    required: true,
    default: () => [],
  },
  dataItemKey: {
    type: String,
    required: false,
    default: 'uuid',
  },
  group: {
    type: Object,
    required: false,
  },
  insertPopup: {
    type: Boolean,
    default: false,
  },
  insertButton: {
    type: String,
    default: '항목 추가',
  },
  insertPopTitle: {
    type: String,
    default: '항목 추가',
  },
  isMultiSelect: {
    type: Boolean,
    default: true,
  },
  insertPopupComponent: {
    type: Object,
    default: () => ({}),
    required: false,
  },
});

const store = useStore();
const emit = defineEmits([
  'rowSelected',
  'updateNewRow',
  'excelUpload',
  'deleteRows',
  'excelDownload',
  'print',
  'insertRow',
  'insertTempRow',
  'updateRows',
  'updateRow',
  'resetRows',
  'deleteRow',
]);

const gridContainer = ref(null);
const gridPdfExport = ref(null);
const phoneCell = ref(null);
const numCell = ref(null);
const grid = ref(null);

const state = reactive({
  filter: {
    logic: 'and',
    filters: [],
  },
  sort: [],
  selectedField: 'selected',
  expandField: 'expanded',
  skip: 0,
  take: 10,
  pagesize: 10,
  pageSizeValue: 10,
  total: props.gridItems.length || 0,
  gridData: [],
  oriGridData: [],
  tempGridData: [],
  showInsertPopup: false,
  rowData: {},
  expandedItems: [],
});

const insertColumns = computed(() =>
  props.columns.filter(column => column.insert !== false)
);
const printColumns = computed(() =>
  props.columns.filter(column => column.print !== false)
);
const showColumns = computed(() =>
  props.columns.filter(column => column.show !== false)
);
const excelColumns = computed(() =>
  props.columns.filter(column => column.excel !== false)
);

const printData = computed(() => {
  const fields = printColumns.value.map(column => column.field);
  return state.gridData.map(dataItem => {
    let filteredItem = {};
    fields.forEach(field => {
      if (dataItem.hasOwnProperty(field)) {
        filteredItem[field] = dataItem[field];
      }
    });
    return filteredItem;
  });
});

const hasItemsInEdit = computed(() => state.gridData.some(p => p.inEdit));

const pageable = computed(() => ({
  buttonCount: 5,
  info: true,
  type: 'numeric',
  pageSizes: [10, 15, 20],
  previousNext: true,
  pageSizeValue: state.pageSizeValue,
}));

watch(
  () => props.gridItems,
  newData => {
    const copy = Utils.getNewObject(newData);
    const data = copy.map(el => {
      if (el[props.dataItemKey]) {
        return el;
      } else {
        return {
          ...el,
          [props.dataItemKey]: Utils.generateUUID(),
        };
      }
    });
    state.oriGridData = Utils.getNewObject(data);
    state.tempGridData = Utils.getNewObject(data);
    getData();
  },
  { deep: true }
);

const getData = () => {
  const processedData = process(state.tempGridData, {
    take: state.take,
    skip: state.skip,
    sort: state.sort,
    group: props.group,
    filter: state.filter,
  });

  const newRows = processedData.data.filter(item => item.newRow === true);
  const otherRows = processedData.data.filter(item => item.newRow !== true);

  state.gridData = [...newRows, ...otherRows];
  state.total = processedData.total;
};

const selectionchange = event => {
  const idx = state.tempGridData.findIndex(
    p => p[props.dataItemKey] === event.dataItem[props.dataItemKey]
  );
  const value = event.dataItem[state.selectedField];
  state.tempGridData = [
    ...state.tempGridData.slice(0, idx),
    { ...state.tempGridData[idx], [state.selectedField]: !value },
    ...state.tempGridData.slice(idx + 1),
  ];
  getData();
};

const headerselectionchange = event => {
  const checked = event.event.target.checked;
  state.tempGridData = state.tempGridData.map(el => ({
    ...el,
    [state.selectedField]: checked,
  }));
  getData();
};

const sortchange = e => {
  state.sort = e.sort;
  getData();
};

const pagechange = e => {
  state.skip = e.page.skip;
  state.take = e.page.take;
  state.pageSizeValue = e.event.value;
  getData();
};

const expandChange = event => {
  if (event.dataItem) {
    event.dataItem[event.target.$props.expandField] = event.value;
  }
};

const itemChange = e => {
  const index = state.tempGridData.findIndex(
    p => p[props.dataItemKey] === e.dataItem[props.dataItemKey]
  );
  if (index !== -1) {
    state.tempGridData[index][e.field] = e.value;
    getData();
  }
};

const handleChange = (cellProps, event) => {
  itemChange({
    dataItem: cellProps.dataItem,
    field: cellProps.field,
    value: event.value,
  });
};

const insertTempRow = () => {
  if (props.insertPopup) {
    emit('toggleInsertPopup');
  } else {
    const dataItem = {
      ...props.newRow,
      inEdit: true,
      isNew: true,
      [state.selectedField]: true,
      [props.dataItemKey]: Utils.generateUUID(),
    };
    state.tempGridData = [dataItem, ...state.tempGridData];
    getData();
  }
};

const editHandler = ({ item }) => {
  if (props.insertPopup) {
    state.rowData = { ...item, isNew: false };
    state.showInsertPopup = true;
  } else {
    const index = state.tempGridData.findIndex(
      p => p[props.dataItemKey] === item[props.dataItemKey]
    );
    if (index !== -1) {
      state.tempGridData[index].inEdit = true;
      state.tempGridData[index][state.selectedField] = true;
      getData();
    }
  }
};

const deleteRows = items => {
  if (items.length > 0) {
    openConfirm(
      '삭제 확인',
      '선택한 항목들을 삭제하시겠습니까?',
      () => {
        emit('deleteRows', items);
      },
      () => {
        console.log('삭제 취소');
      }
    );
  }
};

//NOTE - (API) 로우 삭제
const deleteRow = ({ item }) => {
  openConfirm(
    '삭제 확인',
    '이 항목을 삭제하시겠습니까?',
    () => {
      const index = state.tempGridData.findIndex(
        p => p[props.dataItemKey] === item[props.dataItemKey]
      );
      if (index !== -1) {
        if (!props.isMultiSelect) {
          emit('deleteRow', item);
        } else {
          state.tempGridData.splice(index, 1);
          props.getData();
        }
      }
    },
    () => {
      console.log('삭제 취소');
    }
  );
};

const insertRow = ({ item }) => {
  emit('insertRow', item);
};

const updateRows = items => {
  emit('updateRows', items);
};

const updateRow = ({ item }) => {
  const index = state.tempGridData.findIndex(
    p => p[props.dataItemKey] === item[props.dataItemKey]
  );
  if (index !== -1) {
    state.tempGridData[index] = {
      ...item,
      inEdit: false,
      [state.selectedField]: false,
    };
    getData();
  }
  emit('updateRow', item);
};

const updateTempRow = ({ item }) => {
  const index = state.tempGridData.findIndex(
    p => p[props.dataItemKey] === item[props.dataItemKey]
  );
  if (index !== -1) {
    state.tempGridData[index] = { ...item, inEdit: false };
    getData();
  }
};

const resetRow = ({ item }) => {
  openConfirm(
    '수정 취소 확인',
    '이 항목을 원상복구 하시겠습니까?',
    () => {
      const index = state.oriGridData.findIndex(
        p => p[props.dataItemKey] === item[props.dataItemKey]
      );
      if (index !== -1) {
        state.tempGridData[index] = {
          ...state.oriGridData[index],
          inEdit: false,
          [state.selectedField]: false,
        };
      } else {
        state.tempGridData.splice(index, 1);
      }
      getData();
    },
    () => {
      console.log('원상복구를 취소');
    }
  );
};

const resetRows = () => {
  openConfirm(
    '수정 취소 확인',
    '수정된 항목을 원상복구 하시겠습니까?',
    () => {
      state.tempGridData = [...state.oriGridData];
      getData();
    },
    () => {
      console.log('원상복구를 취소');
    }
  );
};

const dataStateChange = event => {
  const { take, skip, sort, filter, group } = event.data;
  state.take = take;
  state.skip = skip;
  state.sort = sort;
  state.filter = filter;
  state.group = group;
  getData();
};

const closeInsertPop = () => {
  state.showInsertPopup = false;
};

const excelUpload = async e => {
  const result = await Utils.excelUpload(props.columns, state.startRow, e);
  emit('excelUpload', result);
};

const excelDownload = () => {
  const excelData = state.tempGridData;
  const excelTitle = 'title';
  const columnsToExport = [...excelColumns.value];
  columnsToExport.splice(0, 1);
  saveExcel({
    data: excelData,
    group: props.group,
    fileName: excelTitle,
    columns: columnsToExport,
  });
};

const exportPDF = () => {
  const tempSort = state.sort;
  state.sort = null;
  nextTick(() => {
    gridPdfExport.value.save(
      process(state.gridData, { skip: state.skip, take: state.take })
    );
    state.sort = tempSort;
  });
};

/*NOTE -
      title: 제목 (String)
      contents : 내용 (String)
      onConfirm: 콜백 함수 (Function) 사용자가 "확인" 선택 시 호출
      onCancle: 콜백 함수 (Function) 사용자가 "취소" 선택 시 호출
    */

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

const rowclick = event => {
  if (
    event.event.target.className.includes &&
    !(
      event.event.target.className.includes('input') ||
      event.event.target.className.includes('button')
    )
  ) {
    const idx = state.tempGridData.findIndex(
      x => x[props.dataItemKey] === event.dataItem[props.dataItemKey]
    );

    if (!props.isMultiSelect) {
      state.tempGridData = state.tempGridData.map((item, index) => ({
        ...item,
        [state.selectedField]:
          index === idx ? !item[state.selectedField] : false,
      }));
    } else {
      const isSelected = state.tempGridData[idx][state.selectedField];
      state.tempGridData[idx] = {
        ...state.tempGridData[idx],
        [state.selectedField]: !isSelected,
      };
    }

    getData();
    emit('rowSelected', event);
  }
};

const getColumn = cellProps =>
  props.group
    ? showColumns.value[cellProps.columnIndex - 1]
    : showColumns.value[cellProps.columnIndex];

const getCheckValue = cellProps =>
  props.group
    ? showColumns.value[cellProps.columnIndex - 1].checkValue
    : showColumns.value[cellProps.columnIndex].checkValue;
</script>
