<script setup>
defineProps({
  categories: { type: Array, default: () => [] },
  selected: { type: String, default: null }
})
const emit = defineEmits(['change'])
</script>

<template>
  <v-select
    :items="categories"
    :model-value="selected"
    label="Category"
    variant="outlined"
    density="comfortable"
    hide-details
    @update:model-value="emit('change', $event)"
  />
</template>