<template>
  <Navigation></Navigation>
  <router-view />
</template>

<script setup>
import { useRoute, useRouter } from 'vue-router'
import Navigation from './views/general/Navigation.vue'
</script>

<style>
.router-link-active {
  color: red !important;
}
</style>
