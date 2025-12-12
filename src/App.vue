<script setup>
import { RouterView } from 'vue-router'
import Default from './layouts/default.vue'

const layout = Default // simple constant is fine
</script>

<template>
  <component :is="layout">
    <RouterView />
  </component>
</template>
