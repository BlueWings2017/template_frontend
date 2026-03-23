<template>
  <div class="data">
    <p class="box-label" v-if="title">{{ title }}</p>
    <DateRangePicker
      @change="event => handleChange(event, false)"
      ref="dateRangePicker"
      :show="showPopup"
      :value="selectedDateRange"
      :min="min"
      :max="max"
      :maxDays="maxDays"
      :maxMonths="maxMonths"
      :calendar-settings="calendarSettings"
      :endDateInputSettings="dateInputSettings"
      :startDateInputSettings="dateInputSettings"
      :start-date-input="'CustomStartDateInput'"
      :end-date-input="'CustomEndDateInput'"
    >
      <template v-slot:CustomStartDateInput="{ props }">
        <DatePicker
          v-bind="props"
          :show="showStartPopup"
          :value="selectedDateRange.start"
          :calendar="'customCalendar'"
          :style="width ? { width: width === 0 ? '100%' : width + 'px' } : {}"
          @click="toggleStartPopup"
          @iconclick="toggleStartPopup"
          @change="event => handleChange(event, 'start')"
        >
          <template v-slot:customCalendar="{ props }">
            <Calendar
              :bottomView="isMonthly ? 'year' : undefined"
              :topView="'decade'"
              :value="props.value"
              @change="event => handleChange(event, 'start')"
            />
          </template>
        </DatePicker>
      </template>
      <template v-slot:CustomEndDateInput="{ props }">
        <DatePicker
          v-bind="props"
          :show="showEndPopup"
          :calendar="'customCalendar'"
          :value="selectedDateRange.end"
          :style="width ? { width: width === 0 ? '100%' : width + 'px' } : {}"
          @click="toggleEndPopup"
          @iconclick="toggleEndPopup"
          @change="event => handleChange(event, 'end')"
        >
          <template v-slot:customCalendar="{ props }">
            <Calendar
              :bottomView="isMonthly ? 'year' : undefined"
              :topView="'decade'"
              :value="props.value"
              @change="event => handleChange(event, 'end')"
            />
          </template>
        </DatePicker>
      </template>
    </DateRangePicker>
    <Button v-if="false" @click="handleFixDates">{{ $t('setting') }}</Button>
    <p>{{ dateRangeAlert }}</p>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue';
import { defineProps, defineEmits } from 'vue';
import {
  DateRangePicker,
  DatePicker,
  Calendar,
} from '@progress/kendo-vue-dateinputs';
import { Button } from '@progress/kendo-vue-buttons';

const props = defineProps({
  title: {
    type: String,
    required: false,
    default: null,
  },
  isMonthly: {
    type: Boolean,
    required: false,
    default: false,
  },
  defaultValue: {
    type: Object,
    required: false,
    default: () => ({
      start: new Date(
        new Date().getFullYear(),
        new Date().getMonth() - 1,
        new Date().getDate() + 1
      ),
      end: new Date(),
    }),
  },
  durationLimit: {
    type: Number,
    required: false,
    default: undefined,
  },
  max: {
    type: Date,
    required: false,
    default: undefined,
  },
  min: {
    type: Date,
    required: false,
    default: undefined,
  },
  width: {
    type: Number,
    required: false,
  },
});

const emit = defineEmits(['onChangeDateRangePicker']);

const showPopup = ref(false);
const showStartPopup = ref(false);
const showEndPopup = ref(false);
const isAlertModalOpen = ref(false);
const alertModalTitle = ref('');
const alertModalContents = ref('');
const activeInput = ref(null);
const selectedDateRange = ref({
  start: props.defaultValue.start,
  end: props.defaultValue.end,
});

const dateInputSettings = computed(() => ({
  bottomView: props.isMonthly ? 'year' : undefined,
  topView: 'decade',
  min: props.min,
  max: props.max,
  required: true,
  label: '',
  format: props.isMonthly ? 'yyyy-MM' : 'yyyy-MM-dd',
  formatPlaceholder: {
    year: 'YYYY',
    month: 'MM',
    day: 'DD',
    hour: 'HH',
    minute: 'mm',
    second: 'ss',
  },
}));

const dateRangeAlert = computed(() => {
  return validateDateRange() === 'empty' ? 'Please select a date range.' : null;
});

const maxMonths = computed(() =>
  props.isMonthly ? props.durationLimit : null
);
const maxDays = computed(() => (!props.isMonthly ? props.durationLimit : null));
const calendarSettings = computed(() => {
  return props.isMonthly
    ? { bottomView: 'year', topView: 'decade' }
    : { topView: 'decade' };
});
const format = computed(() => (props.isMonthly ? 'yyyy-MM' : 'yyyy-MM-dd'));

const handleChange = (event, type) => {
  activeInput.value = type;
  if (type) {
    handleDatePicker(event, type);
  } else {
    selectedDateRange.value = event.value;

    if (event.value.start && event.value.end) {
      showPopup.value = false;

      if (validateDateRange() === 'exceed') {
        let maxDuration = props.isMonthly ? maxMonths.value : maxDays.value;
        const adjustedStartDate = adjustStartDate(
          selectedDateRange.value.end,
          maxDuration
        );
        selectedDateRange.value.start = adjustedStartDate;
        emit('onChangeDateRangePicker', {
          start: formatDate(adjustedStartDate),
          end: formatDate(selectedDateRange.value.end),
        });
        openAlertModal('Alarm', 'The selected date range exceeds the limit.');
      }
      if (validateDateRange() === 'valid') {
        emit('onChangeDateRangePicker', selectedDateRange.value);
      }
    }
  }
};

const handleDatePicker = (event, type) => {
  if (selectedDateRange.value.start && selectedDateRange.value.end) {
    if (type === 'start') {
      if (event.value > selectedDateRange.value.end) {
        openAlertModal('Alarm', 'Start date cannot be after end date.');

        selectedDateRange.value = {
          start: selectedDateRange.value.end,
          end: selectedDateRange.value.end,
        };
      } else {
        selectedDateRange.value = {
          start: event.value,
          end: selectedDateRange.value.end,
        };
      }
      if (validateDateRange() === 'exceed') {
        let maxDuration = props.isMonthly ? maxMonths.value : maxDays.value;
        const adjustedStartDate = adjustStartDate(
          selectedDateRange.value.end,
          maxDuration
        );
        selectedDateRange.value.start = adjustedStartDate;
        emit('onChangeDateRangePicker', {
          start: formatDate(adjustedStartDate),
          end: formatDate(selectedDateRange.value.end),
        });
        openAlertModal('Alarm', 'The selected date range exceeds the limit.');
      }
      if (validateDateRange() === 'valid') {
        emit('onChangeDateRangePicker', selectedDateRange.value);
      }
      showStartPopup.value = false;
    }
    if (type === 'end') {
      if (selectedDateRange.value.start > event.value) {
        openAlertModal('Alarm', 'End date cannot be before start date.');

        selectedDateRange.value = {
          start: selectedDateRange.value.start,
          end: selectedDateRange.value.start,
        };
      } else {
        selectedDateRange.value = {
          start: selectedDateRange.value.start,
          end: event.value,
        };
      }
      if (validateDateRange() === 'exceed') {
        let maxDuration = props.isMonthly ? maxMonths.value : maxDays.value;
        const adjustedStartDate = adjustStartDate(
          selectedDateRange.value.end,
          maxDuration
        );
        selectedDateRange.value.start = adjustedStartDate;
        emit('onChangeDateRangePicker', {
          start: formatDate(adjustedStartDate),
          end: formatDate(selectedDateRange.value.end),
        });
        openAlertModal('Alarm', 'The selected date range exceeds the limit.');
      }
      if (validateDateRange() === 'valid') {
        emit('onChangeDateRangePicker', selectedDateRange.value);
      }
      showEndPopup.value = false;
    }
  }

  if (
    selectedDateRange.value.start === null ||
    selectedDateRange.value.end === null
  ) {
    if (type === 'start') {
      if (
        selectedDateRange.value.end !== null &&
        event.value > selectedDateRange.value.end
      ) {
        openAlertModal('Alarm', 'Start date cannot be after end date.');

        selectedDateRange.value = {
          start: selectedDateRange.value.end,
          end: selectedDateRange.value.end,
        };
      } else {
        selectedDateRange.value = {
          start: event.value,
          end: selectedDateRange.value.end,
        };
      }
      if (validateDateRange() === 'exceed') {
        let maxDuration = props.isMonthly ? maxMonths.value : maxDays.value;
        const adjustedStartDate = adjustStartDate(
          selectedDateRange.value.end,
          maxDuration
        );
        selectedDateRange.value.start = adjustedStartDate;
        emit('onChangeDateRangePicker', {
          start: formatDate(adjustedStartDate),
          end: formatDate(selectedDateRange.value.end),
        });
        openAlertModal('Alarm', 'The selected date range exceeds the limit.');
      }
      if (validateDateRange() === 'valid') {
        emit('onChangeDateRangePicker', selectedDateRange.value);
      }
      showStartPopup.value = false;
    }
    if (type === 'end') {
      if (selectedDateRange.value.start > event.value) {
        openAlertModal('Alarm', 'End date cannot be before start date.');

        selectedDateRange.value = {
          start: selectedDateRange.value.start,
          end: selectedDateRange.value.start,
        };
      } else {
        selectedDateRange.value = {
          start: selectedDateRange.value.start,
          end: event.value,
        };
      }
      if (validateDateRange() === 'exceed') {
        let maxDuration = props.isMonthly ? maxMonths.value : maxDays.value;
        const adjustedStartDate = adjustStartDate(
          selectedDateRange.value.end,
          maxDuration
        );
        selectedDateRange.value.start = adjustedStartDate;
        emit('onChangeDateRangePicker', {
          start: formatDate(adjustedStartDate),
          end: formatDate(selectedDateRange.value.end),
        });
        openAlertModal('Alarm', 'The selected date range exceeds the limit.');
      }
      if (validateDateRange() === 'valid') {
        emit('onChangeDateRangePicker', selectedDateRange.value);
      }
      showEndPopup.value = false;
    }
  }
};

const validateDateRange = () => {
  if (
    selectedDateRange.value.start === null ||
    selectedDateRange.value.end === null
  ) {
    return 'empty';
  } else {
    const originStartDate = selectedDateRange.value.start;
    const endDate = selectedDateRange.value.end;

    if (props.isMonthly) {
      const gap = getDifferenceInMonths(originStartDate, endDate);
      if (gap > maxMonths.value) {
        return 'exceed';
      } else {
        return 'valid';
      }
    } else {
      const gap = getDifferenceInDays(originStartDate, endDate);
      if (gap > maxDays.value) {
        return 'exceed';
      } else {
        return 'valid';
      }
    }
  }
};

const getDifferenceInMonths = (startDate, endDate) => {
  return (
    endDate.getMonth() -
    startDate.getMonth() +
    1 +
    12 * (endDate.getFullYear() - startDate.getFullYear())
  );
};

const getDifferenceInDays = (startDate, endDate) => {
  return Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24));
};

const formatDate = date => {
  if (date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return props.isMonthly ? `${year}-${month}` : `${year}-${month}-${day}`;
  }
  return null;
};

const adjustStartDate = (endDate, maxDuration) => {
  const adjustedStartDate = new Date(endDate);
  if (props.isMonthly) {
    adjustedStartDate.setMonth(endDate.getMonth() - maxDuration + 1);
  } else {
    adjustedStartDate.setDate(endDate.getDate() - maxDuration + 1);
  }
  return adjustedStartDate;
};

const openAlertModal = (title, contents) => {
  alertModalTitle.value = title;
  alertModalContents.value = contents;
  isAlertModalOpen.value = true;
};

const toggleStartPopup = () => {
  if (showEndPopup.value) {
    showEndPopup.value = false;
  }
  showStartPopup.value = !showStartPopup.value;
};

const toggleEndPopup = () => {
  if (showStartPopup.value) {
    showStartPopup.value = false;
  }
  showEndPopup.value = !showEndPopup.value;
};
</script>
