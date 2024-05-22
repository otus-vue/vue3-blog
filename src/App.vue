<template>
  <Navigation></Navigation>
  <router-view></router-view>
</template>

<style>
.router-link-active {
  text-decoration: underline;
}
.router-link-active:hover {
  text-decoration: underline;
}

.router-link-exact-active {
  color: red !important;
}
</style>

<script setup>
import Navigation from "./views/general/Navigation.vue";
</script>
