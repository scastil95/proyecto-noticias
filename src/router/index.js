import { createRouter, createWebHistory } from 'vue-router'
import { getCurrentUser } from '../services/auth'

import HomeView from '../views/HomeView.vue'
import LoginView from '../views/LoginView.vue'
import RegisterView from '../views/RegisterView.vue'
import NewsDetailView from '../views/NewsDetailView.vue'
import CreateNewsView from '../views/CreateNewsView.vue'
import ViewedNewsView from '../views/ViewedNewsView.vue'

const routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/login', name: 'login', component: LoginView },
  { path: '/register', name: 'register', component: RegisterView },
  { path: '/noticia/:id', name: 'news-detail', component: NewsDetailView },
  {
    path: '/crear',
    name: 'create-news',
    component: CreateNewsView,
    meta: { requiresAuth: true }
  },
  {
    path: '/revisadas',
    name: 'viewed-news',
    component: ViewedNewsView,
    meta: { requiresAuth: true }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach(async (to) => {
  if (!to.meta.requiresAuth) return true

  const user = await getCurrentUser()

  if (!user) {
    return '/login'
  }

  return true
})

export default router