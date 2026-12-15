import { ref, computed, watch } from 'vue'
import { defineStore } from 'pinia'

export const useShoppingStore = defineStore('shopping', () => {
  const items = ref(JSON.parse(localStorage.getItem('shopping')) || [])

  const boughtCount = computed(() => items.value.filter(item => item.bought).length)

  function addIngredients(ingredients) {
    ingredients.forEach(ingredient => {
      const exists = items.value.some(
        item => item.name.toLowerCase() === ingredient.name.toLowerCase()
      )
      if (!exists) {
        items.value.push({ name: ingredient.name, measure: ingredient.measure, bought: false })
      }
    })
  }

  function toggleBought(name) {
    const item = items.value.find(item => item.name === name)
    if (item) item.bought = !item.bought
  }

  function remove(name) {
    items.value = items.value.filter(item => item.name !== name)
  }

  function clear() {
    items.value = []
  }

  watch(items, () => {
    localStorage.setItem('shopping', JSON.stringify(items.value))
  }, { deep: true })

  return { items, boughtCount, addIngredients, toggleBought, remove, clear }
})