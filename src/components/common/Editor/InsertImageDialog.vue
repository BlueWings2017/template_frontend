<template>
  <KWindow
    :title="'Insert Image'"
    :windowClass="'k-editor-window'"
    :resizable="false"
    @close="onClose"
    :initialWidth="500"
    :initialHeight="480"
  >
    <div class="k-edit-form-container pt-3 pb-3">
      <div class="k-edit-label">
        <label for="k-editor-image-width"> 이미지 {{ computedSrc }}</label>
      </div>
      <div class="k-edit-field">
        <Upload
          :batch="false"
          :multiple="true"
          :withCredentials="false"
          :saveUrl="'https://demos.telerik.com/kendo-ui/service-v4/upload/save'"
          :removeUrl="'https://demos.telerik.com/kendo-ui/service-v4/upload/remove'"
          @add="onAddFiles"
        />
      </div>
      <ImageFields
        :altText="computedAlt"
        :title="computedTitle"
        :width="computedWidth"
        :height="computedHeight"
        @change="imageFieldChange"
      />
      <div :class="'text-right'" :style="{ clear: 'both' }">
        <Button @click="onClose">취소</Button>
        <Button @click="onInsert" :themeColor="'primary'">추가</Button>
      </div>
    </div>
  </KWindow>
</template>

<script setup>
import { ref, computed, watch } from 'vue';
import { Button } from '@progress/kendo-vue-buttons';
import { Window as KWindow } from '@progress/kendo-vue-dialogs';
import { Upload } from '@progress/kendo-vue-upload';
import { EditorUtils } from '@progress/kendo-vue-editor';
import { insertImageFiles } from './editorUtils';
import ImageFields from './ImageFields';

// Define props and emits
const props = defineProps({
  view: Object,
  imageNode: String,
  defaultData: {
    type: Object,
    default: () => ({}),
  },
});

const emit = defineEmits(['close']);

// Reactive state
const src = ref('');
const altText = ref('');
const title = ref('');
const width = ref('');
const height = ref('');
const files = ref([]);

// Computed properties
const computedAttrs = computed(() => {
  const { view, imageNode } = props;
  const state = view?.state;
  let attrs = {};

  if (state && state.selection.node?.type === state.schema.nodes[imageNode]) {
    attrs = state.selection.node.attrs;
  }
  return attrs;
});

const computedSrc = computed(() => src.value || computedAttrs.value?.src || '');
const computedAlt = computed(
  () => altText.value || computedAttrs.value?.alt || ''
);
const computedTitle = computed(
  () => title.value || computedAttrs.value?.title || ''
);
const computedWidth = computed(
  () => width.value || computedAttrs.value?.width || ''
);
const computedHeight = computed(
  () => height.value || computedAttrs.value?.height || ''
);

// Watch for prop changes
watch(
  () => props.defaultData,
  newVal => {
    src.value = newVal.src || '';
    altText.value = newVal.alt || '';
    title.value = newVal.title || '';
    width.value = newVal.width || '';
    height.value = newVal.height || '';
  },
  { immediate: true, deep: true }
);

// Methods
const imageFieldChange = (event, imageProp) => {
  const value = event.target.value;
  if (imageProp === 'altText') altText.value = value;
  else if (imageProp === 'title') title.value = value;
  else if (imageProp === 'width') width.value = value;
  else if (imageProp === 'height') height.value = value;
};

const onClose = () => {
  emit('close');
};

const onAddFiles = event => {
  files.value = event.newState
    .map(f => f.getRawFile && f.getRawFile())
    .filter(f => f);
};

const onInsert = () => {
  const { view, imageNode } = props;
  const nodes = view.state.schema.nodes;
  const nodeType = nodes[imageNode];
  const data = {
    src: computedSrc.value,
    title: computedTitle.value,
    alt: computedAlt.value,
    width: computedWidth.value,
    height: computedHeight.value,
  };

  const attrs = Object.keys(data)
    .filter(key => data[key] !== null && data[key] !== '')
    .reduce((acc, curr) => Object.assign(acc, { [curr]: data[curr] }), {});

  if (files.value.length) {
    insertImageFiles({
      view,
      files: files.value,
      nodeType,
      position: null,
      attrs,
      imageDialog: this,
    });
  } else {
    const newImage = nodeType.createAndFill(attrs);
    EditorUtils.insertNode(view, newImage, true);
  }

  view.focus();
  onClose();
};
</script>
