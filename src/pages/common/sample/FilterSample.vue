<template>
  <div class="contents" style="overflow: auto">
    <h3 class="content-title">화면 필터 사용 가이드</h3>

    <div class="data-boxs">
      <div class="stack-column" style="gap: 40px">
        <!-- First Row -->
        <v-row>
          <v-col :cols="6">
            <CardTitle>CheckBox</CardTitle>
            <Card>
              <CardBody>
                <v-row>
                  <v-col :cols="8">
                    <CheckBox
                      title="단건 체크박스"
                      :dataItems="check1DataItems"
                      :value="checkValue"
                      @onCheckChange="onCheckChange"
                    />
                    <CheckBox
                      title="그룹 체크박스"
                      :dataItems="checkGrpDataItems"
                      :value="checkGrpValue"
                      @onCheckChange="onCheckGrpChange"
                    />
                  </v-col>
                  <v-col :cols="4">
                    <div class="info-box stack-column" style="gap: 10px">
                      <p class="fn-16 bold">데이터</p>
                      <ul class="stack-column" style="gap: 5px">
                        <li>{{ checkValue }}</li>
                        <li>{{ checkGrpValue }}</li>
                      </ul>
                    </div>
                  </v-col>
                </v-row>
              </CardBody>
            </Card>
          </v-col>
          <v-col :cols="6">
            <CardTitle>RadioGroup</CardTitle>
            <Card>
              <CardBody>
                <v-row>
                  <v-col :cols="8">
                    <RadioGroup
                      title="라디오 그룹"
                      id="radioGroup"
                      :dataItems="radioDataItems"
                      :value="radioValue"
                      @onRadioChange="onRadioChange"
                    />
                  </v-col>
                  <v-col :cols="4">
                    <div class="info-box stack-column" style="gap: 10px">
                      <p class="fn-16 bold">데이터</p>
                      <ul class="stack-column" style="gap: 5px">
                        <li>{{ radioValue }}</li>
                      </ul>
                    </div>
                  </v-col>
                </v-row>
              </CardBody>
            </Card>
          </v-col>
        </v-row>

        <!-- Second Row -->
        <v-row>
          <v-col :cols="6">
            <CardTitle>DropDown</CardTitle>
            <Card>
              <CardBody>
                <v-row>
                  <v-col :cols="8">
                    <SelectBox
                      title="셀렉트"
                      :width="200"
                      :dataItems="sports"
                      :value="value"
                      @onSelectChange="onSelectChange"
                    />
                  </v-col>
                  <v-col :cols="4">
                    <div class="info-box stack-column" style="gap: 10px">
                      <p class="fn-16 bold">데이터</p>
                      <ul class="stack-column" style="gap: 5px">
                        <li>{{ value }}</li>
                      </ul>
                    </div>
                  </v-col>
                </v-row>
              </CardBody>
            </Card>
          </v-col>
          <v-col :cols="6">
            <CardTitle>DropDown(멀티)</CardTitle>
            <Card>
              <CardBody>
                <v-row>
                  <v-col :cols="8">
                    <SelectBox
                      :isMultiSelect="true"
                      title="멀티 셀렉트"
                      :width="200"
                      :dataItems="sports"
                      :value="multiValue"
                      @onSelectChange="onMultiSelectChange"
                    />
                  </v-col>
                  <v-col :cols="4">
                    <div class="info-box stack-column" style="gap: 10px">
                      <p class="fn-16 bold">데이터</p>
                      <ul class="stack-column" style="gap: 5px">
                        <li>{{ multiValue }}</li>
                      </ul>
                    </div>
                  </v-col>
                </v-row>
              </CardBody>
            </Card>
          </v-col>
        </v-row>

        <!-- Date Range Picker Rows -->
        <v-row>
          <v-col :cols="6">
            <CardTitle>기간선택</CardTitle>
            <Card>
              <CardBody>
                <v-row>
                  <v-col :cols="8">
                    <KendoDateRangePicker
                      title="일별-기간 제한 없음"
                      :defaultValue="dateRangeValue1"
                      @onChangeDateRangePicker="onChangeDateRangePicker1"
                    />
                  </v-col>
                  <v-col :cols="4">
                    <div class="info-box stack-column" style="gap: 10px">
                      <p class="fn-16 bold">데이터</p>
                      <ul class="stack-column" style="gap: 5px">
                        <li>{{ dateRangeValue1 }}</li>
                      </ul>
                    </div>
                  </v-col>
                </v-row>
              </CardBody>
            </Card>
            <!-- Repeat similar structure for other date range pickers -->
          </v-col>
          <v-col :cols="6">
            <CardTitle>셀렉트버튼</CardTitle>
            <Card>
              <CardBody>
                <v-row>
                  <v-col :cols="8">
                    <SelectButton
                      title="단수"
                      :dataItems="selectBtnDataItems"
                      @onClickSelectButton="onClickSelectButton"
                      :value="selectedButton"
                    />
                  </v-col>
                  <v-col :cols="4">
                    <div class="info-box stack-column" style="gap: 10px">
                      <p class="fn-16 bold">데이터</p>
                      <ul class="stack-column" style="gap: 5px">
                        <li>{{ selectedButton }}</li>
                      </ul>
                    </div>
                  </v-col>
                </v-row>
              </CardBody>
            </Card>
          </v-col>
        </v-row>

        <v-row>
          <v-col :cols="12">
            <CardTitle>검색</CardTitle>
            <Card>
              <CardBody>
                <v-row>
                  <v-col :cols="8">
                    <SearchInput
                      title="검색"
                      :width="200"
                      :value="searchValue"
                      @onSearch="onSearch"
                    />
                  </v-col>
                  <v-col :cols="4">
                    <div class="info-box stack-column" style="gap: 10px">
                      <p class="fn-16 bold">데이터</p>
                      <ul class="stack-column" style="gap: 5px">
                        <li>{{ searchValue }}</li>
                      </ul>
                    </div>
                  </v-col>
                </v-row>
              </CardBody>
            </Card>
          </v-col>
        </v-row>

        <v-row>
          <v-col :cols="6">
            <CardTitle>알림 팝업</CardTitle>
            <Card>
              <CardBody>
                <Button @click="openAlert('제목 1', '내용 1')"
                  >모달 1 열기</Button
                >
                <Button @click="openAlert('제목 2', '내용 2')"
                  >모달 2 열기</Button
                >
              </CardBody>
            </Card>
          </v-col>
          <v-col :cols="6">
            <CardTitle>확인 팝업</CardTitle>
            <Card>
              <CardBody>
                <Button
                  @click="
                    openConfirm(
                      '제목 1',
                      '내용 1',
                      confirmCallback1,
                      cancelCallback1
                    )
                  "
                  >모달 1 열기</Button
                >
                <Button
                  @click="openConfirm('제목 2', '내용 2', confirmCallback2)"
                  >모달 2 열기</Button
                >
              </CardBody>
            </Card>
          </v-col>
        </v-row>

        <!-- File Upload and Download Rows -->
        <v-row>
          <v-col :cols="12">
            <CardTitle>파일 업로드</CardTitle>
            <Card>
              <CardBody>
                <label class="btn btn-default">
                  <input type="file" ref="file" @change="selectFile" />
                </label>
                <Button @click="upload">Upload</Button>
              </CardBody>
            </Card>
          </v-col>
        </v-row>
        <v-row>
          <v-col :cols="12">
            <CardTitle>파일 다운로드</CardTitle>
            <Card>
              <CardBody>
                <label class="btn btn-default">{{ fileName }}</label>
                <Button @click="download">Download</Button>
              </CardBody>
            </Card>
          </v-col>
        </v-row>

        <!-- Mail Sending Row -->
        <v-row>
          <v-col :cols="12">
            <CardTitle>메일 전송</CardTitle>
            <Card>
              <CardBody>
                <Button @click="sendMail">sendMail</Button>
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
import { ref, computed } from 'vue';
import { useStore } from 'vuex';
import { Card, CardBody, CardTitle } from '@progress/kendo-vue-layout';
import CheckBox from '@/components/common/filter/CheckBox.vue';
import SelectBox from '@/components/common/filter/SelectBox.vue';
import RadioGroup from '@/components/common/filter/RadioGroup.vue';
import KendoDateRangePicker from '@/components/common/filter/KendoDateRangePicker.vue';
import SelectButton from '@/components/common/filter/SelectButton.vue';
import SearchInput from '@/components/common/filter/SearchInput.vue';
import { Button } from '@progress/kendo-vue-buttons';
import XLSX from 'xlsx';
import { saveAs, encodeBase64 } from '@progress/kendo-file-saver';
import Axios from '@/services/axios.js';
import CommonUtils from '@/utils/common';
import { mapActions } from 'vuex';

const store = useStore();

const checkValue = ref(true);
const check1DataItems = [{ label: '라벨', labelPlacement: 'before' }];
const checkGrpValue = ref(['chb2', 'chb3']);
const checkGrpDataItems = [
  { label: '라벨1', value: 'chb1' },
  { label: '라벨2', value: 'chb2' },
  { label: '라벨3', value: 'chb3' },
];

const value = ref({ text: 'Basketball', value: 1 });
const multiValue = ref([
  { text: 'Football', value: 2 },
  { text: 'Tennis', value: 3 },
]);
const sports = [
  { text: 'Basketball', value: 1 },
  { text: 'Football', value: 2 },
  { text: 'Tennis', value: 3 },
  { text: 'Volleyball', value: 4 },
];

const radioValue = ref('2');
const radioDataItems = [
  { label: 'Radio1', value: '1' },
  { label: 'Radio2', value: '2' },
  { label: 'Radio3', value: '3' },
];

const dateRangeValue1 = ref({ start: new Date(), end: new Date() });
const dateRangeValue2 = ref({ start: new Date(), end: new Date() });
const dateRangeValue3 = ref({ start: new Date(), end: new Date() });
const dateRangeValue4 = ref({ start: new Date(), end: new Date() });

const selectBtnDataItems = [
  { label: 'item1', id: '1' },
  { label: 'item2', id: '2' },
  { label: 'item3', id: '3' },
];
const selectedButton = ref([{ label: 'item1', id: '1' }]);
const multiSelectButton = ref([
  { label: 'item1', id: '1' },
  { label: 'item2', id: '2' },
]);

const searchValue = ref('초기값');

const confirmModalTitle = ref('');
const confirmModalContents = ref('');
const selectedFiles = ref(null);
const fileName = ref('');
const userId = computed(() => store.state.auth.user.id);

const selectFile = () => {
  const selected = document.querySelector('input[type="file"]').files[0];
  const maxSizeMB = 20;
  const maxSizeBytes = maxSizeMB * 1024 * 1024;
  if (document.querySelector('input[type="file"]').files.length > 0) {
    if (selected.size > maxSizeBytes) {
      return;
    } else {
      selectedFiles.value = document.querySelector('input[type="file"]').files;
    }
  }
};

const upload = async () => {
  let formData = new FormData();
  if (selectedFiles.value.length > 0) {
    const file = selectedFiles.value.item(0);
    formData.append('file', file);
    formData.append('fileLocation', 'FilterSample');
    const fileVo = {
      fileSeq: '',
      tgtSeq: 0,
      fileNm: '',
      fileExp: '',
      filePath: '',
      fileType: 'BOARD_ATTACH',
      sysRegId: userId.value,
    };
    const json = JSON.stringify(fileVo);
    const blob = new Blob([json], { type: 'application/json' });
    formData.append('fileVo', blob);
  }
  try {
    await Axios.formPost('/api/common/file/fileupload', formData);
  } catch (error) {
    console.error(error);
  }
};

const sendMail = async () => {
  try {
    await Axios.post('/api/common/mail/sendMail');
  } catch (error) {
    console.error(error);
  }
};

const openAlert = (title, contents) => {
  store.dispatch('alertModal/showAlert', {
    title,
    contents,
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

const fileList = async () => {
  try {
    const data = await Axios.get('/api/common/file/fileList', {
      fileLocation: 'FilterSample',
    });
    fileName.value = data;
  } catch (error) {
    console.error(error);
  }
};

const download = async () => {
  try {
    const data = await Axios.getBlob('/api/common/file/fileDownload', {
      fileLocation: 'FilterSample',
      fileName: fileName.value,
    });
    const href = URL.createObjectURL(new Blob([data]));
    const link = document.createElement('a');
    link.href = href;
    link.setAttribute('download', fileName.value);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(href);
  } catch (error) {
    console.error(error);
  }
};

const onCheckChange = value => {
  checkValue.value = value;
};

const onCheckGrpChange = value => {
  checkGrpValue.value = value;
};

const onSelectChange = value => {
  value.value = value;
};

const onMultiSelectChange = value => {
  multiValue.value = value;
};

const onRadioChange = value => {
  radioValue.value = value;
};

const onChangeDateRangePicker1 = data => {
  dateRangeValue1.value = data;
};

const onChangeDateRangePicker2 = data => {
  dateRangeValue2.value = data;
};

const onChangeDateRangePicker3 = data => {
  dateRangeValue3.value = data;
};

const onChangeDateRangePicker4 = data => {
  dateRangeValue4.value = data;
};

const onClickSelectButton = value => {
  selectedButton.value = value;
};

const onClickMultiSelectButton = value => {
  multiSelectButton.value = value;
};

const onSearch = value => {
  searchValue.value = value;
  openAlert('검색', searchValue.value);
};

const modal1Confirm = () => {
  console.log('모달 1 확인됨');
};

const modal1Cancel = () => {
  console.log('모달 1 취소됨');
};

const modal2Confirm = () => {
  console.log('모달 2 확인됨');
};
</script>
