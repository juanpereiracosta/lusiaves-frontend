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
import { useAuth } from '#imports'
import { onMounted, ref } from 'vue'

// import { useMasterData } from '~/composables/useMasterData'
// import { useMtech } from '~/composables/useMtech'
// import { useOrderAvipronto } from '~/composables/useOrderAvipronto'
// import { useOrderLusiaves } from '~/composables/useOrderLusiaves'
// import { useUploadLogs } from '~/composables/useUploadLogs'

const auth = useAuth()

// const { uploadAvipronto } = useOrderAvipronto()
// const { uploadLusiaves } = useOrderLusiaves()
// const { uploadMtech } = useMtech()
// const { uploadMasterData } = useMasterData()
// const { loadLastUploads } = useUploadLogs()

interface Card {
  title: string
  lastUpload: string | null
  userName: string | null
  type: string
}

interface UploadLog {
  id: number
  content_type: string
  uploaded_at: string
  user_name: string
}

interface ApiResponse {
  success: boolean
  data: UploadLog[]
}

const cards = ref<Card[]>([
  {
    title: '1. ENCOMENDAS AVIPRONTO + AVISABOR',
    lastUpload: null,
    userName: null,
    type: 'avipronto_avisabor',
  },
  {
    title: '2. ENCOMENDAS LUSIAVES',
    lastUpload: null,
    userName: null,
    type: 'lusiaves',
  },
  {
    title: '3. MTECH - CRESCIMENTOS DOS BANDOS',
    lastUpload: null,
    userName: null,
    type: 'mtech',
  },
  {
    title: '4. DADOS MESTRE',
    lastUpload: null,
    userName: null,
    type: 'master_data',
  },
])

const snackbar = ref({ show: false, message: '', color: '' })

// Refs for file input elements
const fileInputRefs = ref<Array<HTMLInputElement | null>>([])

// Function to show snackbar with result message
function showResult(idx: number, result: any) {
  snackbar.value = {
    show: true,
    message: result.message || 'Upload successful',
    color: result.success ? 'success' : 'error',
  }
}

async function handleFileUpload(url: string, file: File) {
  const formData = new FormData()
  formData.append('file', file)

  const token = auth.data.value?.token || useCookie('auth.token').value

  if (!token) {
    return {
      success: false,
      message: 'Sessão expirada. Faça login novamente.',
      error: 'Token não encontrado',
    }
  }

  try {
    const response = await $fetch(url, {
      method: 'POST',
      body: formData,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })

    return {
      success: true,
      message: 'Upload realizado com sucesso!',
      data: response,
    }
  }
  catch (error: any) {
    return {
      success: false,
      message: error.data?.message || 'Erro ao processar arquivo',
      error: error.toString(),
    }
  }
}

// Handle file uploads for each card
async function handleAviprontoUpload(file: File) {
  const result = await handleFileUpload(
    'http://localhost:16401/api/orders/avipronto-avisabor/upload',
    file,
  )
  showResult(0, result)
  await loadLastUploads()
}

async function handleLusiavesUpload(file: File) {
  const result = await handleFileUpload(
    'http://localhost:16401/api/orders/lusiaves/upload',
    file,
  )
  showResult(1, result)
  await loadLastUploads()
}

async function handleMtechUpload(file: File) {
  const result = await handleFileUpload(
    'http://localhost:16401/api/mteches/upload',
    file,
  )
  showResult(2, result)
  await loadLastUploads()
}

async function handleMasterDataUpload(file: File) {
  const result = await handleFileUpload(
    'http://localhost:16401/api/master-data/upload',
    file,
  )
  showResult(3, result)
  await loadLastUploads()
}

// Handle file input change event
async function onFileChange(idx: number, e: Event) {
  const input = e.target as HTMLInputElement
  if (!input.files?.length)
    return

  const file = input.files[0]

  try {
    if (idx === 0)
      await handleAviprontoUpload(file)
    else if (idx === 1)
      await handleLusiavesUpload(file)
    else if (idx === 2)
      await handleMtechUpload(file)
    else if (idx === 3)
      await handleMasterDataUpload(file)
  }
  finally {
    // Reset input para permitir novo upload do mesmo arquivo
    if (input)
      input.value = ''
  }
}

async function loadLastUploads() {
  try {
    const token = auth.data.value?.token || useCookie('auth.token').value

    if (!token) {
      console.warn('Utilizador não autenticado')
      return
    }

    const { data } = await $fetch<ApiResponse>('http://localhost:16401/api/uploads/last', {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/json',
      },
    })

    if (Array.isArray(data)) {
      // Agrupa por content_type e pega o mais recente de cada tipo
      const latestByType = data.reduce((acc, log) => {
        if (!acc[log.content_type] || new Date(log.uploaded_at) > new Date(acc[log.content_type].uploaded_at)) {
          acc[log.content_type] = log
        }
        return acc
      }, {} as Record<string, UploadLog>)

      // Atualiza os cards
      cards.value.forEach((card) => {
        const log = latestByType[card.type]
        if (log) {
          card.lastUpload = formatDate(log.uploaded_at)
          card.userName = log.user_name
        }
        else {
          card.lastUpload = null
          card.userName = null
        }
      })
    }
  }
  catch (error) {
    console.error('Erro ao carregar uploads:', error)
    snackbar.value = {
      show: true,
      message: 'Erro ao carregar histórico de uploads',
      color: 'error',
    }
  }
}

function formatDate(dateString: string) {
  try {
    const date = new Date(dateString)
    return date.toLocaleString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }
  catch {
    return dateString // Fallback caso o formato seja inválido
  }
}

onMounted(() => {
  // Initialize file input refs
  fileInputRefs.value = Array.from({ length: cards.value.length }).fill(null) as (HTMLInputElement | null)[]
  loadLastUploads()
})
</script>
