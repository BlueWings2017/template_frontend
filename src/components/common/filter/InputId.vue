<template>
  <p class="box-label" v-if="title">{{ title }}</p>
  <Input
    v-if="!disabled"
    :id="id"
    v-model="currentValue"
    @change="handleChange"
    :disabled="disabled"
    oninput="this.value=this.value.replace(/[^A-Za-z0-9._-]/g, '')"
  ></Input>
  <p v-else>{{ currentValue }}</p>
</template>

<script>
import { Input } from '@progress/kendo-vue-inputs';

export default {
  props: {
    defaultValue: {
      type: String,
      default: '',
    },
    title: {
      type: String,
      required: false,
      default: null,
    },
    disabled: {
      type: Boolean,
      required: false,
      default: false,
    },
    id: {
      type: String,
      required: false,
      default: null,
    },
  },
  components: {
    Input,
  },
  data() {
    return {
      currentValue: this.defaultValue,
    };
  },
  watch: {
    defaultValue(newValue) {
      this.currentValue = newValue;
    },
    currentValue(newValue) {
      this.$emit('change', newValue);
    },
  },
  methods: {
    handleInput(event) {
      const regex = new RegExp(this.validationRegex);
      let newValue = event.target.value.replace(/[^A-Za-z0-9._-]/g, '');
      if (regex.test(newValue)) {
        this.currentValue = newValue;
      } else {
        event.target.value = this.currentValue;
      }
    },
    handleChange(event) {
      const regex = new RegExp(this.validationRegex);
      let newValue = event.target.value.replace(/[^A-Za-z0-9._-]/g, '');
      if (regex.test(newValue)) {
        this.currentValue = newValue;
        this.$emit('change', newValue);
      } else {
        event.target.value = this.currentValue;
      }
    },
  },
  emits: ['change', 'input'],
};
</script>
