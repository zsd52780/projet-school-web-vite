<script setup>
import eraLogo from '../../assets/era-logo.png'
import UiIcon from '../UiIcon.vue'
</script>

<template>
  <footer class="site-footer content-width">
    <div>
      <img class="footer-logo" :src="eraLogo" alt="era" />
      <span>一个持续生长的个人技术空间</span>
    </div>
    <p>课程演示 · 数据仅保存在当前浏览器</p>
    <RouterLink :to="{ name: 'about' }">关于站长<UiIcon name="arrow-right" :size="14" /></RouterLink>
  </footer>
</template>
