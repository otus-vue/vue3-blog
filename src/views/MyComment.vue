<script setup>
import { useRouter } from "vue-router";

const router = useRouter()

defineProps(['commentId', 'postId'])
</script>

<template>
  <h3 @click="router.push({ name: 'comment', params: { postId: postId, commentId: '888' } })">
    Comment #{{ commentId }}
  </h3>
</template>