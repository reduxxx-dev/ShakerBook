<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useCocktailsStore } from '@/stores/cocktails'
import { useFavoritesStore } from '@/stores/favorites'
import { useShoppingStore } from '@/stores/shopping'
import IngredientList from '@/components/IngredientList.vue'
import FavoriteButton from '@/components/FavoriteButton.vue'

const props = defineProps({
  id: { type: String, required: true }
})

const store = useCocktailsStore()
const favorites = useFavoritesStore()
const shopping = useShoppingStore()
const router = useRouter()
const added = ref(false)

const ingredients = computed(() => {
  const list = []
  const drink = store.current
  if (!drink) return list
  for (let i = 1; i <= 15; i++) {
    const name = drink['strIngredient' + i]
    if (name) {
      list.push({ name: name.trim(), measure: (drink['strMeasure' + i] || '').trim() })
    }
  }
  return list
})

function goBack() {
  router.push({ name: 'cocktails' })
}

function addToShoppingList() {
  shopping.addIngredients(ingredients.value)
  added.value = true
}

onMounted(() => store.loadCocktail(props.id))
watch(() => props.id, () => {
  added.value = false
  store.loadCocktail(props.id)
})
</script>

<template>
  <v-btn variant="text" prepend-icon="mdi-arrow-left" class="mb-4" @click="goBack">Back</v-btn>
  <p v-if="store.loading">Loading...</p>
  <p v-else-if="store.error">{{ store.error }}</p>
  <p v-else-if="!store.current">Cocktail not found.</p>
  <v-row v-else>
    <v-col cols="12" md="5">
      <v-img :src="store.current.strDrinkThumb" rounded="lg" />
    </v-col>
    <v-col cols="12" md="7">
      <div class="d-flex align-center mb-2">
        <h1 class="text-h4">{{ store.current.strDrink }}</h1>
        <FavoriteButton
          :active="favorites.isFavorite(store.current.idDrink)"
          @toggle="favorites.toggle(store.current)"
        />
      </div>
      <p class="text-medium-emphasis mb-4">
        {{ store.current.strCategory }} · {{ store.current.strAlcoholic }} · {{ store.current.strGlass }}
      </p>
      <h2 class="text-h6">Ingredients</h2>
      <IngredientList :ingredients="ingredients" />
      <v-btn variant="outlined" prepend-icon="mdi-cart-plus" class="mt-2" @click="addToShoppingList">
        Add to shopping list
      </v-btn>
      <span v-if="added" class="ml-3 text-medium-emphasis">Added</span>
      <h2 class="text-h6 mt-4">Instructions</h2>
      <p>{{ store.current.strInstructions }}</p>
    </v-col>
  </v-row>
</template>