<script setup>
defineProps({
  ingredients: { type: Array, required: true }
})
</script>

<template>
  <v-list density="compact">
    <v-list-item
      v-for="(item, index) in ingredients"
      :key="index"
      :title="item.name"
      :subtitle="item.measure"
    />
  </v-list>
</template>