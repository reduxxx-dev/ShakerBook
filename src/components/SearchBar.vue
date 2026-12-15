<script setup>
import { ref } from 'vue'

const emit = defineEmits(['search'])
const text = ref('')

function submit() {
  if (text.value.trim()) emit('search', text.value.trim())
}
</script>

<template>
  <v-text-field
    v-model="text"
    label="Search cocktail"
    variant="outlined"
    density="comfortable"
    hide-details
    append-inner-icon="mdi-magnify"
    @keyup.enter="submit"
    @click:append-inner="submit"
  />
</template>