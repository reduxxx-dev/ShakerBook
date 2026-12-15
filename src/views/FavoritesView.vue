<script setup>
import { useFavoritesStore } from '@/stores/favorites'
import CocktailCard from '@/components/CocktailCard.vue'

const favorites = useFavoritesStore()
</script>

<template>
  <h1 class="text-h4 mb-4">Favorites ({{ favorites.count }})</h1>
  <p v-if="favorites.items.length === 0">No favorites yet. Add some from the Cocktails page.</p>
  <v-row v-else>
    <v-col v-for="drink in favorites.items" :key="drink.idDrink" cols="12" sm="6" md="3">
      <CocktailCard :drink="drink" />
    </v-col>
  </v-row>
</template>