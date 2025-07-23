export function useMasterData() {
  const auth = useAuth()

  // Function to upload master data files
  const uploadMasterData = async (file: File) => {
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
      const response = await $fetch('http://localhost:16401/api/master-data/upload', {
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
    uploadMasterData,
  }
}
