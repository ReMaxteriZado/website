import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import i18n, { defaultLocale, supportedLocales } from '@/i18n'
import { applySeoForLocale } from '@/composables/useSeo'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior(to, from, savedPosition) {
    if (
      !savedPosition &&
      to.name === from.name &&
      to.params.locale !== from.params.locale &&
      to.hash === from.hash
    ) {
      return false
    }

    if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth',
      }
    } else if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  },
  routes: [
    {
      path: '/',
      redirect: `/${i18n.global.locale.value}/`,
    },
    {
      path: '/:locale(en|es)/',
      name: 'Home',
      component: HomeView,
    },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
})

router.beforeEach((to, from, next) => {
  if (to.name === 'Home') {
    const locale = to.params.locale
    if (!supportedLocales.includes(locale)) {
      return next({ name: 'Home', params: { locale: defaultLocale }, hash: to.hash })
    }
    i18n.global.locale.value = locale
    applySeoForLocale(locale)
  }

  next()
})

export default router
