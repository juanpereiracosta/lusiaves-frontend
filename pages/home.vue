<template>
  <LayoutHeader />
  <v-container class="mt-5">
    <h2 style="margin-bottom: 20px; color: black; font-size: 30px">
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
      <span class="ml-7" style="color: black; font-size: 14px">
        {{ card.title }}</span>
      <span v-if="card.lastUpload" class="ml-7" style="color: gray; font-size: 14px;">
        Atualizado: {{ card.lastUpload }}
      </span>
      <v-btn
        color="#e20514"
        class="mr-7"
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
    <v-snackbar v-model="snackbar.show" color="#e20514">
      {{ snackbar.message }}
    </v-snackbar>
  </v-container>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useOrderUpload } from '~/composables/useOrderUpload'

const cards = ref<{ title: string, lastUpload: string | null }[]>([
  // { title: '0. UPLOAD DE TODOS OS FICHEIROS', lastUpload: null },
  { title: '1. ENCOMENDAS AVIPRONTO + AVISABOR', lastUpload: null },
  { title: '2. ENCOMENDAS LUSIAVES', lastUpload: null },
  { title: '3. MTECH - CRESCIMENTOS DOS BANDOS', lastUpload: null },
  { title: '4. DADOS MESTRE', lastUpload: null },
])

const snackbar = ref({ show: false, message: '', color: '' })

// Refs for file input elements
const fileInputRefs = ref<Array<HTMLInputElement | null>>([])

// Function to handle file input change
async function onFileChange(idx: number, e: Event) {
  const input = e.target as HTMLInputElement
  if (input.files?.length) {
    const { uploadOrders } = useOrderUpload()

    // Map each card to its upload type
    // const uploadTypes = ['all', 'avipronto_avisabor', 'lusiaves', 'mtech', 'master_data']
    const result = await uploadOrders(input.files[0])

    snackbar.value = {
      show: true,
      message: result.message,
      color: result.success ? 'success' : 'error',
    }

    if (result.success) {
      cards.value[idx].lastUpload = new Date().toLocaleTimeString()
    }
  }
}

onMounted(() => {
  // Initialize file input refs
  fileInputRefs.value = Array.from({ length: cards.value.length }).fill(null) as (HTMLInputElement | null)[]
})
</script>
