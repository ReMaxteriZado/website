// PrimeVue
import PrimeVue from 'primevue/config'
import Tooltip from 'primevue/tooltip'
import 'primeflex/primeflex.css'
import 'primeicons/primeicons.css'

// Highlight.js
import hljsVuePlugin from '@highlightjs/vue-plugin'
import 'highlight.js/styles/github-dark.css'
import hljs from 'highlight.js/lib/core'
import javascript from 'highlight.js/lib/languages/javascript'
import scss from 'highlight.js/lib/languages/scss'
import html from 'highlight.js/lib/languages/xml'

// Styles
import '@/assets/fonts/fonts.css'
import '@/assets/styles/theme.scss'
import '@/assets/styles/app.scss'

// Vue & App
import { createApp } from 'vue'
import App from '@/App.vue'
import router from '@/router'
import i18n from '@/i18n'
import { primeVueOptions } from '@/config/primevue'
import { useTheme, initTheme } from '@/composables/useTheme'
import { initButtonVibration } from '@/services/hapticsService'
import { dismissLoadingScreen } from '@/services/loadingScreenService'

hljs.registerLanguage('javascript', javascript)
hljs.registerLanguage('scss', scss)
hljs.registerLanguage('html', html)

initTheme()
initButtonVibration()

// Garantiza inicialización reactiva temprana del tema
void useTheme

const app = createApp(App)

app.use(router)
app.use(i18n)
app.use(PrimeVue, primeVueOptions)
app.use(hljsVuePlugin)
app.directive('tooltip', Tooltip)

app.mount('#app')

router.isReady().then(() => {
  dismissLoadingScreen()
})
