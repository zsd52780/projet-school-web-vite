<script setup>
import UiIcon from '../components/UiIcon.vue'
</script>

<template>
  <section class="panel not-found">
    <UiIcon name="compass" :size="36" />
    <h1>页面不存在</h1>
    <p>这个地址暂时没有内容，先回到主页吧。</p>
    <RouterLink :to="{ name: 'home' }" class="button button-primary">返回主页</RouterLink>
  </section>
</template>
