export function useOrderAvipronto() {
  const auth = useAuth()

  const uploadAvipronto = async (file: File) => {
    const formData = new FormData()
    formData.append('file', file)

    const token = auth.data.value?.token || useCookie('auth.token').value

    if (!token) {
      return {
        success: false,
        message: 'Não autenticado. Faça login novamente.',
        error: 'Missing authentication token',
      }
    }

    try {
      const response = await $fetch('http://localhost:16401/api/orders/avipronto-avisabor/upload', {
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
    catch (error) {
      return {
        success: false,
        message: 'Erro ao fazer upload',
        error: error instanceof Error ? error.message : String(error),
      }
    }
  }

  return {
    uploadAvipronto,
  }
}
