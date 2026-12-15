import { ref, computed, watch } from 'vue'
import { defineStore } from 'pinia'

export const useFavoritesStore = defineStore('favorites', () => {
  const items = ref(JSON.parse(localStorage.getItem('favorites')) || [])

  const count = computed(() => items.value.length)

  function isFavorite(id) {
    return items.value.some(item => item.idDrink === id)
  }

  function toggle(drink) {
    if (isFavorite(drink.idDrink)) {
      items.value = items.value.filter(item => item.idDrink !== drink.idDrink)
    } else {
      items.value.push({
        idDrink: drink.idDrink,
        strDrink: drink.strDrink,
        strDrinkThumb: drink.strDrinkThumb
      })
    }
  }

  watch(items, () => {
    localStorage.setItem('favorites', JSON.stringify(items.value))
  }, { deep: true })

  return { items, count, isFavorite, toggle }
})