<template>
  <LayoutHeader />
  <v-container class="mt-5">
    <h2 style="margin-bottom: 20px; color: black; font-size: 30px">
      Uploads
    </h2>
    <v-card
      v-for="(card, idx) in cards"
      :key="idx"
      class="d-flex align-center justify-space-between mt-1"
      width="100%"
      height="80px"
      color="#f4f4f4"
      style="border: solid 1px color(srgb red green blue)"
    >
      <div class="ml-7">
        <span style="color: black; font-size: 14px; display: block">
          {{ card.title }}
        </span>
        <span v-if="card.lastUpload" style="color: gray; font-size: 12px;">
          Último upload realizado por {{ card.userName }} em {{ card.lastUpload }}
        </span>
        <span v-else style="color: gray; font-size: 12px;">
          Nenhum upload realizado
        </span>
      </div>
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
// import { useAuth } from '#imports'
import { onMounted, ref } from 'vue'

// const auth = useAuth()

const { uploadAvipronto } = useOrderAvipronto()
const { uploadLusiaves } = useOrderLusiaves()
const { uploadMtech } = useMtech()
const { uploadMasterData } = useMasterData()

const cards = ref([
  {
    title: '1. ENCOMENDAS AVIPRONTO + AVISABOR',
    lastUpload: null as string | null,
    userName: null,
    type: 'avipronto_avisabor',
  },
  {
    title: '2. ENCOMENDAS LUSIAVES',
    lastUpload: null as string | null,
    userName: null,
    type: 'lusiaves',
  },
  {
    title: '3. MTECH - CRESCIMENTOS DOS BANDOS',
    lastUpload: null as string | null,
    userName: null,
    type: 'mtech',
  },
  {
    title: '4. DADOS MESTRE',
    lastUpload: null as string | null,
    userName: null,
    type: 'master_data',
  },
])

const snackbar = ref({
  show: false,
  message: '',
  color: 'success',
  timeout: 6000,
})

// Refs for file inputs
const fileInputRefs = ref<Array<HTMLInputElement | null>>([])

// Function to show snackbar with result message
function showResult(result: any) {
  snackbar.value = {
    show: true,
    message: result.message,
    color: result.success ? 'success' : 'error',
    timeout: result.success ? 3000 : 10000,
  }
  if (result.success)
    loadLastUploads()
}

// Function to handle file input change
async function onFileChange(idx: number, e: Event) {
  const input = e.target as HTMLInputElement
  if (!input.files?.length)
    return

  try {
    let result
    if (idx === 0)
      result = await uploadAvipronto(input.files[0])
    else if (idx === 1)
      result = await uploadLusiaves(input.files[0])
    else if (idx === 2)
      result = await uploadMtech(input.files[0])
    else if (idx === 3)
      result = await uploadMasterData(input.files[0])

    if (result)
      showResult(result)
  }
  catch {
    showResult({ success: false, message: 'Ocorreu um erro inesperado' })
  }
  finally {
    if (input)
      input.value = ''
  }
}

// Function to load last uploads for each card
async function loadLastUploads() {
  try {
    // const token = auth.data.value?.token || useCookie('auth.token').value
    // if (!token)
    //   return

    const data = await $fetch('uploads/last', {
      // headers: { Authorization: `Bearer ${token}` },
    })

    if (Array.isArray(data)) {
      const latestByType = data.reduce((acc, log) => {
        if (!acc[log.content_type] || new Date(log.uploaded_at) > new Date(acc[log.content_type].uploaded_at)) {
          acc[log.content_type] = log
        }
        return acc
      }, {})

      cards.value.forEach((card) => {
        const log = latestByType[card.type]
        if (log) {
          card.lastUpload = formatDate(log.uploaded_at)
          card.userName = log.user_name || 'Utilizador não identificado'
        }
        else {
          card.lastUpload = null
          card.userName = null
        }
      })
    }
  }
  catch {
    showResult({ success: false, message: 'Erro ao carregar histórico' })
  }
}

// Function to format date string
function formatDate(dateString: string) {
  try {
    return new Date(dateString).toLocaleString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }
  catch {
    return dateString
  }
}

onMounted(() => {
  // Initialize file input refs
  fileInputRefs.value = Array.from({ length: cards.value.length }).fill(null) as (HTMLInputElement | null)[]
  loadLastUploads()
})
</script>
