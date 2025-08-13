import { createApp } from 'vue'
import App from './App.vue'
import routes from './router/routes.js'
import { createWebHistory, createRouter  } from "vue-router";
import { createPinia } from 'pinia';


const router = createRouter({
    
    history:createWebHistory(),
    routes
})

const pinia = createPinia()
const app =  createApp(App)

app.use(pinia)
app.use(router)
app.mount('#app')
