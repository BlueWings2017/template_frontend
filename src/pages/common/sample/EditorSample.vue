<template>
  <div class="contents" style="overflow: auto">
    <AppTitleContainer />
    <div class="stack-column" style="gap: 40px">
      <div class="data-boxs">
        <Button @click="onSave"> 저장 </Button>
        <div class="details">
          <KdEditor ref="kdEditor" :value="value"> </KdEditor>
        </div>
      </div>
      <div class="data-boxs">
        <ReadOnlyEditor ref="readOnly" :value="saveValue" />
      </div>
    </div>
  </div>
</template>

<script setup>
import '@progress/kendo-theme-default/dist/all.css';
import { ref, defineComponent } from 'vue';
import AppTitleContainer from '@/components/common/AppTitleContainer.vue';
import ReadOnlyEditor from '@/components/common/Editor/ReadOnlyEditor.vue';
import { Button } from '@progress/kendo-vue-buttons';
import KdEditor from '@/components/common/Editor/KdEditor.vue';

const value = ref('<h1>에디터 샘플입니다</h1>');
const saveValue = ref('');
const kdEditor = ref(null);

const onSave = () => {
  if (kdEditor.value) {
    saveValue.value = kdEditor.value.$refs.editor.getHTML();
  }
};
</script>
