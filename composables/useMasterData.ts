export function useMasterData() {
  // const auth = useAuth()

  // Function to upload master data files
  const uploadMasterData = async (file: File) => {
    const ext = file.name.split('.').pop()?.toLowerCase()
    if (!['xlsx', 'xls'].includes(ext || '')) {
      return { success: false, message: 'Extensão de ficheiro inválida. Por favor, utilize .xlsx ou .xls' }
    }

    if (file.size > 10 * 1024 * 1024) {
      return { success: false, message: 'Ficheiro muito grande (máximo 10MB)' }
    }

    const formData = new FormData()
    formData.append('file', file)

    try {
      const response = await $fetch('master-data/upload', {
        method: 'POST',
        body: formData,
      })

      return { success: true, message: 'Upload realizado com sucesso!', data: response }
    }
    catch (error: any) {
      return {
        success: false,
        message: error.data?.message || 'Erro ao processar ficheiro',
        error: error.data,
      }
    }
  }
  return {
    uploadMasterData,
  }
}
