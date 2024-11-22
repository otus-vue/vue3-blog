<template>
  <Navigation ></Navigation>
  <router-view name="sidebar" />
  <router-view name="default" />
</template>

<script setup>
import Navigation from "./views/general/Navigation.vue";
</script>

<style>
.router-link-active {
  color: blue !important;
}
.router-link-exact-active {
  color: red !important;
}

.navbar {
  position: fixed !important;
  top: 0 !important;
  background: black !important;
}
</style>