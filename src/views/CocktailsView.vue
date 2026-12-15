<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useCocktailsStore } from '@/stores/cocktails'
import SearchBar from '@/components/SearchBar.vue'
import CategoryFilter from '@/components/CategoryFilter.vue'
import CocktailCard from '@/components/CocktailCard.vue'

const store = useCocktailsStore()
const route = useRoute()
const selected = ref('Cocktail')

function search(name) {
  selected.value = null
  store.search(name)
}

function changeCategory(category) {
  selected.value = category
  store.loadByCategory(category)
}

onMounted(() => {
  store.loadCategories()
  if (route.query.q) {
    search(route.query.q)
  } else {
    store.loadByCategory('Cocktail')
  }
})
</script>

<template>
  <h1 class="text-h4 mb-4">Cocktails</h1>
  <v-row>
    <v-col cols="12" md="8">
      <SearchBar @search="search" />
    </v-col>
    <v-col cols="12" md="4">
      <CategoryFilter :categories="store.categories" :selected="selected" @change="changeCategory" />
    </v-col>
  </v-row>
  <p v-if="store.loading">Loading...</p>
  <p v-else-if="store.error">{{ store.error }}</p>
  <p v-else-if="store.cocktails.length === 0">No cocktails found.</p>
  <v-row v-else>
    <v-col v-for="drink in store.cocktails" :key="drink.idDrink" cols="12" sm="6" md="3">
      <CocktailCard :drink="drink" />
    </v-col>
  </v-row>
</template>