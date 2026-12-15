<script setup>
import { useFavoritesStore } from '@/stores/favorites'
import FavoriteButton from './FavoriteButton.vue'

defineProps({
  drink: { type: Object, required: true }
})

const favorites = useFavoritesStore()
</script>

<template>
  <v-card :to="{ name: 'cocktail', params: { id: drink.idDrink } }" variant="outlined">
    <v-img :src="drink.strDrinkThumb + '/medium'" height="180" cover />
    <v-card-title class="text-subtitle-1 text-wrap">{{ drink.strDrink }}</v-card-title>
    <v-card-actions>
      <v-spacer />
      <FavoriteButton
        :active="favorites.isFavorite(drink.idDrink)"
        @toggle="favorites.toggle(drink)"
      />
    </v-card-actions>
  </v-card>
</template>