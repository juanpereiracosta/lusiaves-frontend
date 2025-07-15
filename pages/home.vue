<template>
  <LayoutHeader />
  <v-card class="d-flex align-center justify-space-between" width="100%" height="80px">
    <span class="ml-5">0. Upload de todos os ficheiros</span>
    <v-btn
      color="#e20514"
      class="white--text mr-5"
      width="140px"
      height="40px"
      @click="fileInputRef?.click()"
    >
      UPLOAD
      <input
        ref="fileInputRef"
        type="file"
        style="display: none;"
        multiple
        @change="onFileChange"
      >
    </v-btn>
  </v-card>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const fileInputRef = ref<HTMLInputElement | null>(null)

function onFileChange(e: Event) {
  const input = e.target as HTMLInputElement
  if (input.files) {
    console.log('Arquivos selecionados:', input.files)
  }
}
</script>
