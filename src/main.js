import { createApp } from 'vue'
import { createRouter } from '@/router'
import { initAnalytics, trackPageView, trackEvent } from '@/data/analytics'

/* swiper */
// import 'swiper/swiper.min.css'

/* 重置样式 */
import './assets/css/reset.min.css'

// import 'jquery'

import './assets/css/bootstrap.min.css'
import './assets/js/bootstrap.min.js'

/* animate.css */
import 'wow.js/css/libs/animate.css'

import App from './App.vue'

const router = createRouter()

initAnalytics()

router.beforeEach((to, from, next) => {
  if (to.meta && to.meta.title) {
    document.title = to.meta.title
  }
  
  if (from.name && from.path !== '/') {
    trackEvent('page_leave', {
      from: from.path,
      to: to.path
    })
  }
  
  next()
})

router.afterEach((to) => {
  trackPageView(to.path, to.meta?.title || to.name || '页面')
})

const app = createApp(App)

app.use(router).mount('#app')

