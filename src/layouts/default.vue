<script setup>
import { useI18n } from 'vue-i18n';
const { t, locale } = useI18n();
</script>

<template>
  <h1>DefaultLayout</h1>
  <slot />
</template>

<style scoped>
</style>
