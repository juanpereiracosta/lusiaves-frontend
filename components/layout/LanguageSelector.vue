<template>
  <v-menu size="small">
    <template #activator="{ props }">
      <v-btn icon="mdi-translation" variant="text" v-bind="props" size="small">
        <Icon :name="`circle-flags:${locale.split('-')[0]}`" mode="svg" size="1.2rem" />
      </v-btn>
    </template>

    <v-list>
      <v-list-item v-for="lang in languages" :key="lang" density="compact" @click="setLocale(lang)">
        <Icon :name="`circle-flags:${lang}`" mode="svg" size="1.2rem" />
      </v-list-item>
    </v-list>
  </v-menu>
</template>

<script setup lang="ts">
const { locale, setLocale } = useI18n()
// List of available languages
const languages = ['en', 'fr', 'de', 'it']
</script>

<style scoped></style>
