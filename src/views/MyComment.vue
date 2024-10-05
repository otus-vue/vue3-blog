<template>
  <h2>{{ commentId }}</h2>
</template>

<script setup>
import { computed } from "vue";
import { useRoute } from "vue-router";

const route = useRoute()

defineProps(['commentId'])
</script>