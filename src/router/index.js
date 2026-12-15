import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/cocktails', name: 'cocktails', component: () => import('../views/CocktailsView.vue') },
    { path: '/cocktail/:id', name: 'cocktail', component: () => import('../views/CocktailDetailView.vue'), props: true },
    { path: '/favorites', name: 'favorites', component: () => import('../views/FavoritesView.vue') },
    { path: '/shopping-list', name: 'shopping-list', component: () => import('../views/ShoppingListView.vue') },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: () => import('../views/NotFoundView.vue') }
  ]
})

export default router