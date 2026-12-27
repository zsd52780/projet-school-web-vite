import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import { createSiteRouter } from './router'
import './styles.css'
import './interior.css'

const app = createApp(App)
const pinia = createPinia()
app.use(pinia)
app.use(createSiteRouter(pinia))
app.mount('#app')
