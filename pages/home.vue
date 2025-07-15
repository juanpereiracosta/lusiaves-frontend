<template>
  <LayoutHeader />
  <v-container class="mt-5">
    <h2 style="margin-bottom: 20px; color: black; font-size: 30px;">
      Uploads
    </h2>
    <!-- List of cards with upload buttons -->
    <v-card
      v-for="(card, idx) in cards"
      :key="idx"
      class="d-flex align-center justify-space-between mt-1"
      width="100%"
      height="80px"
      color="#f4f4f4"
      style="border: solid 1px color(srgb red green blue)"
    >
      <span class="ml-7" style="color: black; font-size: 14px;">
        {{ card.title }}</span>
      <span v-if="card.lastUpload" class="ml-7" style="color: gray; font-size: 14px;">
        Atualizado: {{ card.lastUpload }}
      </span>
      <v-btn
        color="#e20514"
        class="white--text mr-7"
        width="140px"
        height="40px"
        @click="() => fileInputRefs[idx]?.click()"
      >
        UPLOAD
        <input
          :ref="(el) => fileInputRefs[idx] = el as HTMLInputElement"
          type="file"
          style="display: none;"
          multiple
          @change="onFileChange(idx, $event)"
        >
      </v-btn>
    </v-card>
  </v-container>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const cards = ref<{ title: string, lastUpload: string | null }[]>([
  { title: '0. UPLOAD DE TODOS OS FICHEIROS', lastUpload: null },
  { title: '1. MÁQUINAS (REFERÊNCIAS)', lastUpload: null },
  { title: '2. PROCESSO DE FABRICO', lastUpload: null },
  { title: '3. PROCESSO DE EMBALAGEM', lastUpload: null },
  { title: '4. DISPONIBILIDADE (MÁQUINAS)', lastUpload: null },
  { title: '5. ORDENS DE ENCOMENDAS', lastUpload: null },
  { title: '6. SETUP FABRICO', lastUpload: null },
  { title: '7. SETUP EMBALAGEM', lastUpload: null },
])

// Refs for file input elements
const fileInputRefs = ref<Array<HTMLInputElement | null>>([])

// Function to handle file input change
function onFileChange(idx: number, e: Event) {
  const input = e.target as HTMLInputElement
  if (input.files && input.files.length > 0) {
    const fullTime = new Date().toLocaleString()

    // Update the last upload time for the card
    cards.value[idx].lastUpload = fullTime.slice(0, -3)

    // Log the files for debugging
    console.log(`Ficheiros carregados no card ${idx}:`, input.files)
  }
}
</script>
