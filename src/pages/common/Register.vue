<template>
  <div></div>
</template>

<script>
/* eslint-disable */
import Axios from '../../services/axios';
import RadioGroup from '@/components/common/filter/RadioGroup.vue';
import ConfirmModal from '@/components/modals/ConfirmModal.vue';
import AlertModal from '@/components/modals/AlertModal.vue';
import SelectBox from '@/components/common/filter/SelectBox.vue';
import { Button } from '@progress/kendo-vue-buttons';
import { Checkbox, Input } from '@progress/kendo-vue-inputs';
import { DropDownList } from '@progress/kendo-vue-dropdowns';

export default {
  name: 'RegisterPage',
  components: {
    Button,
    Input,
    DropDownList,
    Checkbox,
    RadioGroup,
    AlertModal,
    SelectBox,
    ConfirmModal,
  },
  data() {
    return {};
  },
  computed: {},
  mounted() {},
  watch: {},
  created() {},
  methods: {},
};
</script>
