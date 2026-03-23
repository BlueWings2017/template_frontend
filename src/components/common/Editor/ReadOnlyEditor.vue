<template>
  <div>
    <Editor
      :dir="'ltr'"
      :key="editorKey"
      :tools="tools"
      :extend-view="extendView"
      :default-content="value"
    />
  </div>
</template>

<script setup>
import { ref, watch } from 'vue';
import { Editor, ProseMirror } from '@progress/kendo-vue-editor';
const { EditorState, EditorView, Plugin, PluginKey } = ProseMirror;

const props = defineProps({
  value: String,
});

const tools = [['Pdf', 'Print']];
const editorKey = ref(0);

function extendView(event) {
  const state = event.viewProps.state;
  const plugins = [
    ...state.plugins,
    new Plugin({
      key: new PluginKey('readonly'),
      props: {
        editable: () => false,
      },
      filterTransaction: (tr, _st) => !tr.docChanged,
    }),
  ];

  return new EditorView(
    {
      mount: event.dom,
    },
    {
      ...event.viewProps,
      state: EditorState.create({
        doc: state.doc,
        plugins,
      }),
    }
  );
}

function reRenderEditor() {
  editorKey.value += 1;
}

watch(() => props.value, reRenderEditor);
</script>
