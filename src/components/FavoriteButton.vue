<script setup>
defineProps({
  active: { type: Boolean, default: false }
})
const emit = defineEmits(['toggle'])
</script>

<template>
  <v-btn
    :icon="active ? 'mdi-heart' : 'mdi-heart-outline'"
    :color="active ? 'red' : undefined"
    variant="text"
    @click.prevent="emit('toggle')"
  />
</template>