<template>
  <v-app-bar flat border>
    <v-app-bar-title>
      <v-icon icon="mdi-glass-cocktail" class="mr-2" />ShakerBook
    </v-app-bar-title>
    <v-btn :to="{ name: 'home' }">Home</v-btn>
    <v-btn :to="{ name: 'cocktails' }">Cocktails</v-btn>
    <v-btn :to="{ name: 'favorites' }">Favorites</v-btn>
    <v-btn :to="{ name: 'shopping-list' }">Shopping list</v-btn>
  </v-app-bar>
</template>