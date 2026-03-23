<template>
  <span class="k-toolbar-item">
    <Button
      @click="toggleDialog"
      :disabled="isDisabled"
      :title="'Insert Image'"
      v-bind="settings.props"
    />
  </span>
</template>

<script>
import { ref, computed, defineComponent } from 'vue';
import { Button } from '@progress/kendo-vue-buttons';
import { EditorUtils } from '@progress/kendo-vue-editor';

export default defineComponent({
  components: {
    Button,
  },
  props: {
    settings: Object,
    view: Object,
  },
  emits: ['toggle'],
  setup(props, { emit }) {
    const opened = ref(false);

    const toggleDialog = () => {
      emit('toggle', props);
    };

    const isDisabled = computed(() => {
      const { view, settings } = props;
      const state = view && view.state;
      const nodeType = state ? state.schema.nodes[settings.node] : undefined;
      return !nodeType || !state || !EditorUtils.canInsert(state, nodeType);
    });

    return {
      opened,
      toggleDialog,
      isDisabled,
    };
  },
});
</script>
