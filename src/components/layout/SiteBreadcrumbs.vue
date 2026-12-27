<script setup>
import UiIcon from '../UiIcon.vue'

defineProps({ title: String })
</script>

<template>
  <nav class="breadcrumbs" aria-label="面包屑">
    <RouterLink :to="{ name: 'home' }"><UiIcon name="home" :size="14" />主页</RouterLink>
    <UiIcon name="chevron-right" :size="13" />
    <span aria-current="page">{{ title }}</span>
  </nav>
</template>
