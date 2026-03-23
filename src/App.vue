<template>
  <LocalizationProvider :language="language" style="height: 100%">
    <IntlProvider :locale="locale" style="height: 100%">
      <router-view></router-view>
    </IntlProvider>
  </LocalizationProvider>
</template>

<script setup>
import { onMounted, computed } from 'vue';
import likelySubtags from 'cldr-core/supplemental/likelySubtags.json';
import currencyData from 'cldr-core/supplemental/currencyData.json';
import weekData from 'cldr-core/supplemental/weekData.json';

import krNumbers from 'cldr-numbers-full/main/ko/numbers.json';
import krLocalCurrency from 'cldr-numbers-full/main/ko/currencies.json';
import krCaGregorian from 'cldr-dates-full/main/ko/ca-gregorian.json';
import krDateFields from 'cldr-dates-full/main/ko/dateFields.json';

import usNumbers from 'cldr-numbers-full/main/en/numbers.json';
import usLocalCurrency from 'cldr-numbers-full/main/en/currencies.json';
import usCaGregorian from 'cldr-dates-full/main/en/ca-gregorian.json';
import usDateFields from 'cldr-dates-full/main/en/dateFields.json';

import cnNumbers from 'cldr-numbers-full/main/zh/numbers.json';
import cnLocalCurrency from 'cldr-numbers-full/main/zh/currencies.json';
import cnCaGregorian from 'cldr-dates-full/main/zh/ca-gregorian.json';
import cnDateFields from 'cldr-dates-full/main/zh/dateFields.json';

import CommonUtils from '@/utils/common';
import {
  IntlProvider,
  LocalizationProvider,
  load,
  loadMessages,
} from '@progress/kendo-vue-intl';
import { useStore } from 'vuex';

const store = useStore();

const localeArr = {
  ko: 'ko_KR',
  en: 'en-US',
  zh: 'zh-CN',
};

const language = computed(() => localeArr[store.state.common.locale]);
const locale = computed(() => store.state.common.locale);
const themeColor = computed(() => store.state.common.themeColor);

const esMessages = {
  calendar: {
    today: store.state.common.locale,
  },
  datetimepicker: {
    date: store.state.common.locale,
    time: store.state.common.locale,
    cancel: store.state.common.locale,
    set: store.state.common.locale,
  },
  timepicker: {
    set: store.state.common.locale,
    cancel: store.state.common.locale,
    now: store.state.common.locale,
  },
  grid: {
    noRecords: store.state.common.locale,
    pagerInfo: store.state.common.locale,
    pagerItemsPerPage: store.state.common.locale,
  },
};

load(
  likelySubtags,
  currencyData,
  weekData,
  krNumbers,
  krLocalCurrency,
  krCaGregorian,
  krDateFields,
  usNumbers,
  usLocalCurrency,
  usCaGregorian,
  usDateFields,
  cnNumbers,
  cnLocalCurrency,
  cnCaGregorian,
  cnDateFields
);

loadMessages(esMessages, language.value);

$('body').attr('class', themeColor.value);

onMounted(() => {
  $(window).on('resize', () => {
    CommonUtils.resizeLastBoxH();
  });
});
</script>
