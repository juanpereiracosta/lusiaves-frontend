export function useOrderUpload() {
  const uploadOrders = async (file: File) => {
    const formData = new FormData()
    formData.append('file', file)

    try {
      const response = await $fetch('/api/orders/avipronto-avisabor/upload', {
        method: 'POST',
        body: formData,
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
    uploadOrders,
  }
}
