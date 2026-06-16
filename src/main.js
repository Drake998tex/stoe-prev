//import './assets/main.css'
import router from './router'

import { createApp } from 'vue'
import App from './App.vue'
import store from './store'

router.beforeEach(async (to, from, next) => {
    document.title = to.meta.title || 'StoreApp'

    const requiresAuth = to.matched.some(record => record.meta.secured)
    if (!requiresAuth) {
        return next()
    }

    try {
        await store.dispatch('FETCH_CURRENT_USER')
    } catch (error) {
        // ignore, guard will redirect if no valid user
    }

    const currentUser = store.getters.GET_CURRENT_USER
    if (!currentUser) {
        return next({ name: 'LoginView', query: { redirect: to.fullPath } })
    }

    const requiredRoles = to.matched.reduce((roles, record) => {
        if (record.meta.requiredRole) {
            roles.push(...[].concat(record.meta.requiredRole))
        }
        return roles
    }, [])

    if (requiredRoles.length && !requiredRoles.includes(currentUser.role)) {
        return next({ name: 'home' })
    }

    next()
})

createApp(App).use(router).use(store).mount('#app')
