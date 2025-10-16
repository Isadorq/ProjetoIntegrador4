import { createRouter, createWebHistory } from 'vue-router'
import TestVue from '../views/TestVue.vue'

const routes = [
  { path: '/', name: 'home', component: TestVue }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
