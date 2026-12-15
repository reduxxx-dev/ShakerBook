<script setup>
defineProps({
  item: { type: Object, required: true }
})
const emit = defineEmits(['toggle', 'remove'])
</script>

<template>
  <div class="d-flex align-center border-b py-1">
    <v-checkbox-btn :model-value="item.bought" @update:model-value="emit('toggle')" />
    <span :class="{ 'text-decoration-line-through text-medium-emphasis': item.bought }">
      {{ item.name }}
      <span class="text-medium-emphasis">{{ item.measure }}</span>
    </span>
    <v-spacer />
    <v-btn icon="mdi-delete-outline" variant="text" @click="emit('remove')" />
  </div>
</template>