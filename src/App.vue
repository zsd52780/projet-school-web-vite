<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useSiteStore } from './stores/site'
import SiteHeader from './components/layout/SiteHeader.vue'
import SiteBreadcrumbs from './components/layout/SiteBreadcrumbs.vue'
import SiteFooter from './components/layout/SiteFooter.vue'

const route = useRoute()
const router = useRouter()
const store = useSiteStore()
const mainContent = ref(null)
const homeMode = computed(() => route.name === 'home')

watch(() => store.isAuthenticated, (authenticated) => {
  if (!authenticated && route.meta.auth) router.replace({ name: 'home' })
})
</script>

<template>
  <div class="site-shell" :class="{ 'home-mode': homeMode, 'dawn-home': homeMode, 'inner-page': !homeMode }">
    <a class="skip-link" href="#main-content" @click.prevent="mainContent?.focus()">跳到主要内容</a>
    <SiteHeader />
    <main id="main-content" ref="mainContent" class="main-content content-width" tabindex="-1">
      <SiteBreadcrumbs v-if="!homeMode" :title="route.meta.title" />
      <div v-if="store.storageError" class="notice notice-error" role="alert">{{ store.storageError }}</div>
      <RouterView />
    </main>
    <SiteFooter />
  </div>
</template>
