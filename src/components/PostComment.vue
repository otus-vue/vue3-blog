<template>
  <h1>Comment for postId={{ postId }}, commentId={{ commentId }}</h1>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

defineProps(['postId', 'commentId'])
</script>
