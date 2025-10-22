import HomeView from '@/modules/home/HomeView.vue'
import CreateOrderView from '@/modules/createorder/CreateOrderView.vue'
import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/', component: HomeView },
  { path: '/create-order', component: CreateOrderView },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
