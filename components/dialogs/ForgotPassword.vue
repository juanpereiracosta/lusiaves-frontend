<template>
  <v-dialog activator="parent" class="w-50">
    <template #default="{ isActive }">
      <v-card color="background">
        <v-card-title class="d-flex justify-space-between align-center">
          {{ $t('login.dialog.title') }}
          <v-spacer />
          <v-btn icon="mdi-close" variant="text" density="compact" @click="isActive.value = false" />
        </v-card-title>
        <v-card-text>
          {{ $t('login.dialog.text') }}
        </v-card-text>
      </v-card>
    </template>
  </v-dialog>
</template>
