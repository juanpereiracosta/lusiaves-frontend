// export function useOrderUpload() {
//   const uploadOrders = async (file: File, uploadType: string) => {
//     const formData = new FormData()
//     formData.append('file', file)

//     try {
//       // Defined endpoint based on upload type
//       const endpoint = uploadType === 'avipronto_avisabor'
//         ? '/api/orders/avipronto-avisabor/upload'
//         : `/api/orders/${uploadType}/upload` // Default endpoint for other types

//       const response = await $fetch(endpoint, {
//         method: 'POST',
//         body: formData,
//       })

//       return {
//         success: true,
//         message: 'Upload realizado com sucesso!',
//         data: response,
//       }
//     }
//     catch (error) {
//       return {
//         success: false,
//         message: 'Erro ao fazer upload',
//         error: error instanceof Error ? error.message : String(error),
//       }
//     }
//   }

//   return {
//     uploadOrders,
//   }
// }

export function useOrderUpload() {
  const auth = useAuth()

  const uploadOrders = async (file: File) => {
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
    uploadOrders,
  }
}
