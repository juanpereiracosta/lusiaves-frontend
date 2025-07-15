<template>
  <LayoutHeader />
  <v-card class="d-flex align-center justify-space-between " width="100%">
    <span class="ml-5">0. Upload de todos os ficheiros</span>
    <v-file-input
      hide-details
      show-size
      accept="*"
      prepend-icon=""
      label="UPLOAD"
      style="max-width: 150px;"
      color="#D32F2F"
      class="upload-btn"
      @change="onFileChange"
    />
  </v-card>
</template>

<script setup lang ="ts">
function onFileChange(files: any) {
  console.log('Arquivo carregado:', files)
}
</script>

<style scoped>
.upload-btn {
  background-color: #d32f2f !important;
  color: #fff !important;
}
</style>
