import { createRouter, createWebHashHistory } from 'vue-router'
import { useSiteStore } from '../stores/site'
import { routes } from './routes'
import { safeRedirect } from './redirect'

export function createSiteRouter(pinia) {
  const router = createRouter({
    history: createWebHashHistory(),
    routes,
    linkExactActiveClass: 'active',
    scrollBehavior(to, from, savedPosition) {
      if (to.path === from.path) return false
      return savedPosition || { top: 0 }
    },
  })

  const store = useSiteStore(pinia)
  router.beforeEach((to) => {
    if (to.meta.auth && !store.isAuthenticated) {
      return { name: 'login', query: { redirect: safeRedirect(to.fullPath), required: '1' } }
    }
    if (to.meta.guest && store.isAuthenticated) return safeRedirect(to.query.redirect)
  })
  router.afterEach((to, from, failure) => {
    if (!failure) document.title = `${to.meta.title} · era`
  })
  return router
}
