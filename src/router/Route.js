import { createRouter, createWebHistory } from 'vue-router'
import LoginPage from '../components/LoginPage.vue'
import SignUp from '../components/SignUp.vue'

const routes = [
  { path: '/', redirect: '/LoginPage' },
  { path: '/LoginPage', name : "LoginPage", component: LoginPage },
  { path: '/SignUp', name : "SignUp", component: SignUp },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
