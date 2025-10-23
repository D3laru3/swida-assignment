import HomeView from '@/modules/home/HomeView.vue'
import { createRouter, createWebHistory } from 'vue-router'
import CreateOrderView from '@/modules/order/createorder/CreateOrderView.vue'

const routes = [
  { path: '/', component: HomeView },
  { path: '/create-order', component: CreateOrderView },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
