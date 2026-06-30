<script setup>
import { useI18n } from 'vue-i18n';
const { t, locale } = useI18n();
import MegaMenu from '../components/MegaMenu.vue';
</script>

<template>
  <h1>Home</h1>
  <p>{{ t('start') }}</p>
  <MegaMenu />
</template>

<style scoped>
</style>
