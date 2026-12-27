<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { avatars } from '../../data/mock'
import { useSiteStore } from '../../stores/site'
import eraLogo from '../../assets/era-logo.png'
import UiIcon from '../UiIcon.vue'

const route = useRoute()
const router = useRouter()
const store = useSiteStore()
const navigation = router.options.routes.filter((page) => page.meta.navIcon)
const menuOpen = ref(false)
const avatarColor = computed(() => avatars.find((item) => item.id === store.user?.avatar)?.color || '#EDD8F4')

watch(() => route.fullPath, () => { menuOpen.value = false })

function logout() {
  store.logout()
  router.push({ name: 'home' })
}
</script>

<template>
  <header class="site-header">
    <div class="brand-row content-width">
      <RouterLink class="brand" :to="{ name: 'home' }" aria-label="era 主页">
        <img class="brand-logo" :src="eraLogo" alt="era" />
      </RouterLink>
      <span class="brand-caption">记录技术，分享灵感</span>
      <span class="site-edition">PERSONAL SPACE <span>01</span></span>
    </div>
    <div class="nav-surface">
      <div class="navigation-row content-width">
        <button
          class="mobile-toggle"
          type="button"
          :aria-expanded="menuOpen"
          aria-controls="site-nav"
          @click="menuOpen = !menuOpen"
        >
          <UiIcon :name="menuOpen ? 'close' : 'menu'" />导航菜单
        </button>
        <nav id="site-nav" class="site-nav" :class="{ 'is-open': menuOpen }" aria-label="主导航">
          <RouterLink v-for="page in navigation" :key="page.name" :to="{ name: page.name }" @click="menuOpen = false">
            <UiIcon :name="page.meta.navIcon" :size="16" />{{ page.meta.title }}
          </RouterLink>
        </nav>
        <div class="account-nav">
          <template v-if="store.user">
            <RouterLink :to="{ name: 'user' }" class="account-link">
              <span class="mini-avatar" :style="{ background: avatarColor }">{{ store.user.nickname.slice(0, 1) }}</span>
              <span class="account-name">{{ store.user.nickname }}</span>
            </RouterLink>
            <button class="nav-logout" type="button" @click="logout">
              <UiIcon name="log-out" :size="16" /><span>退出</span>
            </button>
          </template>
          <template v-else>
            <RouterLink :to="{ name: 'login' }"><UiIcon name="lock" :size="15" />登录</RouterLink>
            <RouterLink :to="{ name: 'register' }" class="register-link"><UiIcon name="user" :size="15" />注册</RouterLink>
          </template>
        </div>
      </div>
    </div>
  </header>
</template>
