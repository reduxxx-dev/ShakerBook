import { ref } from 'vue'
import { defineStore } from 'pinia'

const BASE_URL = 'https://www.thecocktaildb.com/api/json/v1/1/'

export const useCocktailsStore = defineStore('cocktails', () => {
  const cocktails = ref([])
  const categories = ref([])
  const details = ref({})
  const current = ref(null)
  const loading = ref(false)
  const error = ref('')

  async function request(path) {
    const response = await fetch(BASE_URL + path)
    if (!response.ok) throw new Error('Request failed')
    const data = await response.json()
    return data.drinks || []
  }

  async function loadCocktails(path) {
    loading.value = true
    error.value = ''
    try {
      cocktails.value = await request(path)
    } catch {
      cocktails.value = []
      error.value = 'Could not load cocktails. Try again.'
    } finally {
      loading.value = false
    }
  }

  function search(name) {
    return loadCocktails('search.php?s=' + encodeURIComponent(name))
  }

  function loadByCategory(category) {
    return loadCocktails('filter.php?c=' + encodeURIComponent(category))
  }

  async function loadCategories() {
    try {
      const list = await request('list.php?c=list')
      categories.value = list.map(item => item.strCategory)
    } catch {
      categories.value = []
    }
  }

  async function loadCocktail(id) {
    error.value = ''
    if (details.value[id]) {
      current.value = details.value[id]
      return
    }
    current.value = null
    loading.value = true
    try {
      const list = await request('lookup.php?i=' + encodeURIComponent(id))
      current.value = list[0] || null
      if (current.value) details.value[id] = current.value
    } catch {
      error.value = 'Could not load the cocktail. Try again.'
    } finally {
      loading.value = false
    }
  }

  async function getRandomId() {
    try {
      const list = await request('random.php')
      return list[0] ? list[0].idDrink : null
    } catch {
      return null
    }
  }

  return { cocktails, categories, current, loading, error, search, loadByCategory, loadCategories, loadCocktail, getRandomId }
})