<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useCocktailsStore } from '@/stores/cocktails'
import SearchBar from '@/components/SearchBar.vue'

const router = useRouter()
const store = useCocktailsStore()
const failed = ref(false)

function search(name) {
  router.push({ name: 'cocktails', query: { q: name } })
}

async function randomCocktail() {
  failed.value = false
  const id = await store.getRandomId()
  if (id) {
    router.push({ name: 'cocktail', params: { id } })
  } else {
    failed.value = true
  }
}
</script>

<template>
  <div class="text-center py-8">
    <h1 class="text-h3 mb-2">ShakerBook</h1>
    <p class="text-medium-emphasis mb-6">
      Find cocktail recipes, save your favorites and build a shopping list.
    </p>
    <v-row justify="center">
      <v-col cols="12" md="6">
        <SearchBar @search="search" />
      </v-col>
    </v-row>
    <v-btn variant="outlined" prepend-icon="mdi-shuffle-variant" class="mt-2" @click="randomCocktail">
      Random cocktail
    </v-btn>
    <p v-if="failed" class="mt-4">Could not load a random cocktail. Try again.</p>
  </div>
</template>