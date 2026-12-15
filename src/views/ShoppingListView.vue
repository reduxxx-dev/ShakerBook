<script setup>
import { useShoppingStore } from '@/stores/shopping'
import ShoppingItem from '@/components/ShoppingItem.vue'

const shopping = useShoppingStore()
</script>

<template>
  <div class="d-flex align-center mb-4">
    <h1 class="text-h4">Shopping list</h1>
    <v-spacer />
    <v-btn v-if="shopping.items.length > 0" variant="outlined" @click="shopping.clear()">
      Clear list
    </v-btn>
  </div>
  <p v-if="shopping.items.length === 0">
    Your shopping list is empty. Add ingredients from a cocktail page.
  </p>
  <template v-else>
    <p class="text-medium-emphasis">
      {{ shopping.boughtCount }} of {{ shopping.items.length }} bought
    </p>
    <ShoppingItem
      v-for="item in shopping.items"
      :key="item.name"
      :item="item"
      @toggle="shopping.toggleBought(item.name)"
      @remove="shopping.remove(item.name)"
    />
  </template>
</template>