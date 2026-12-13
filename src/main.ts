import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

// 引入全局css
import '@assets/scss/style.scss'
// 引入图表（所有图标见 icon 目录下的 demo_index.html）
import '@assets/icon/iconfont.css'

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')
