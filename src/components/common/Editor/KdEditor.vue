<template>
  <Editor
    ref="editor"
    :tools="tools"
    :contentStyle="{ height: '430px' }"
    :extend-view="extendView"
    :default-content="value"
  >
    <template v-slot:MyInsertImage="{ props }">
      <InsertImage v-bind="props" @toggle="toggleDialog" />
    </template>
  </Editor>
  <InsertImageDialog
    v-if="isImagePopOpend && view"
    :key="'InsertImageDialog'"
    :view="view"
    :imageNode="settings.node"
    @close="toggleDialog"
  />
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import InsertImageDialog from './InsertImageDialog';
import InsertImage from './InsertImageTool';
import { insertImagePlugin } from './insertImagePlugin.js';
import { insertImageFiles } from './editorUtils.js';
import { EditorUtils } from '@progress/kendo-vue-editor';
import {
  Editor,
  EditorToolsSettings,
  ProseMirror,
} from '@progress/kendo-vue-editor';

const { EditorState, EditorView, Plugin, PluginKey } = ProseMirror;
const insertImageSettings = { ...EditorToolsSettings.image };

const props = defineProps({
  value: String,
});
const emit = defineEmits(['onChange']);

const tools = [
  ['Bold', 'Italic', 'Underline', 'Strikethrough'],
  'ForeColor',
  'BackColor',
  ['CleanFormatting'],
  ['AlignLeft', 'AlignCenter', 'AlignRight', 'AlignJustify'],
  ['Indent', 'Outdent'],
  ['OrderedList', 'UnorderedList'],
  'FontSize',
  'FontName',
  'FormatBlock',
  [{ render: 'MyInsertImage', props: insertImageSettings }, 'ViewHtml'],
  ['InsertTable', 'InsertFile'],
  ['Pdf', 'Print'],
];

const isImagePopOpend = ref(false);
const popProps = ref({});

const view = computed(() => popProps.value.view);
const settings = computed(() => popProps.value.settings);
const isDisabled = computed(() => {
  const { view, settings } = popProps.value;
  const state = view && view.state;
  const nodeType = state ? state.schema.nodes[settings.node] : undefined;
  return !nodeType || !state || !EditorUtils.canInsert(state, nodeType);
});

const editorRef = ref(null);

function setHtml() {
  if (editorRef.value) {
    editorRef.value.setHTML(props.value);
  }
}

function toggleDialog(newPopProps) {
  popProps.value = newPopProps;
  isImagePopOpend.value = !isImagePopOpend.value;
}

function onImageInsert(args) {
  const { files, view, event } = args;
  const nodeType = view.state.schema.nodes.image;
  console.log(nodeType);
  const position =
    event.type === 'drop'
      ? view.posAtCoords({ left: event.clientX, top: event.clientY })
      : null;

  insertImageFiles({ view, files, nodeType, position });

  return files.length > 0;
}

function extendView(event) {
  const state = event.viewProps.state;
  const plugins = [
    ...state.plugins,
    insertImagePlugin(onImageInsert),
    EditorUtils.imageResizing(),
  ];

  return new EditorView(
    { mount: event.dom },
    {
      ...event.viewProps,
      state: EditorState.create({
        doc: state.doc,
        plugins,
      }),
    }
  );
}

onMounted(setHtml);
</script>
