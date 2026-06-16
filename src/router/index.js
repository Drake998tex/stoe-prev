import { createRouter, createWebHistory } from 'vue-router'

//static load
//@ oznacza katalog /src

import HomeView from '@/views/HomeView.vue'
import AboutView from '@/views/AboutView.vue'
import PromotionView from '@/views/PromotionView.vue'
import RegisterView from '@/views/RegisterView.vue'
import LoginView from '@/views/LoginView.vue'
import CartView from '@/views/CartView.vue'
import ProductView from '@/views/ProductView.vue'

const NotFoundView = () => import("@/views/NotFoundView.vue")
const AdminView = () => import('@/views/admin/Admin.vue')
const AdminSearchView = () => import('@/views/admin/AdminSearchView.vue')
const AdminProductView = () => import('@/views/admin/AdminProductView.vue')
const SearchView = () => import('@/views/SearchView.vue')


const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            name: 'home',
            component: HomeView,
            meta: {
                title: 'podstrona home',
            },
        },
        {
            path: '/about',
            name: 'about',
            component: AboutView,
            meta: {
                title: 'about',
            },
        },
        {
            path: '/search',
            name: 'SearchView',
            component: SearchView,
            meta: {
                title: 'Search',
            },
        },
        {
            path: '/:pathMatch(.*)*',
            name: 'NotFoundView',
            component: NotFoundView,
            meta: {
                title: '404',
            },
        },
        {
            path: '/promotion/:id',
            name: 'PromotionView',
            component: PromotionView,
            meta: {
                title: 'podstrona produktu',
            },
        },
        {
            path: '/register',
            name: 'RegisterView',
            component: RegisterView,
            meta: {
                title: 'podstrona rejestracji',
            },
        },
        {
            path: '/login',
            name: 'LoginView',
            component: LoginView,
            meta: {
                title: 'podstrona logowania',
            },
        },
        {
            path: '/cart',
            name: 'CartView',
            component: CartView,
            meta: {
                title: 'podstrona koszyka',
                secured: true,
            },
        },
        {
            path: '/product/:id',
            name: 'ProductView',
            component: ProductView,
            meta: {
                title: 'podstrona produktu',
            },
        },
        {
            path: '/admin',
            name: 'AdminView',
            component: AdminView,
            meta: {
                title: 'Admin',
                secured: true,
                requiredRole: ['admin'],
            },
            children: [
                {
                    name: 'admin',
                    path: '',
                    component: AdminSearchView,
                    meta: {
                        title: "Admin - Search"
                    }
                },
                {
                    name: 'admin-product',
                    path: ':id',
                    component: AdminProductView,
                    meta: {
                        title: "Admin - Product"
                    }
                },
            ],
        }

    ]
})

export default router
