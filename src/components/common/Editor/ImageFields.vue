<template>
  <div class="k-edit-label">
    <label for="k-editor-image-alt">Alternate text</label>
  </div>
  <div class="k-edit-field">
    <input
      type="text"
      class="k-textbox"
      id="k-editor-image-alt"
      :value="altText"
      @change="onChange($event, 'altText')"
    />
  </div>
  <div class="k-edit-label">
    <label for="k-editor-image-title">Title</label>
  </div>
  <div class="k-edit-field">
    <input
      type="text"
      class="k-textbox"
      id="k-editor-image-title"
      :value="title"
      @change="onChange($event, 'title')"
    />
  </div>
  <div class="k-edit-label">
    <label for="k-editor-image-width">Width (px)</label>
  </div>
  <div class="k-edit-field">
    <input
      type="text"
      class="k-textbox"
      id="k-editor-image-width"
      :value="width"
      @change="onChange($event, 'width')"
    />
  </div>
  <div class="k-edit-label">
    <label for="k-editor-image-height">Height (px)</label>
  </div>
  <div class="k-edit-field">
    <input
      type="text"
      class="k-textbox"
      id="k-editor-image-height"
      :value="height"
      @change="onChange($event, 'height')"
    />
  </div>
</template>

<script setup>
import { defineComponent } from 'vue';

const props = defineProps({
  altText: String,
  title: String,
  width: String,
  height: String,
});

const emit = defineEmits(['change']);

const onChange = (e, imageProp) => {
  emit('change', e, imageProp);
};
</script>
