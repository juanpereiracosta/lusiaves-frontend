export function useUploadLogs() {
  // const auth = useAuth()

  // Function to fetch the last uploads
  const fetchLastUploads = async () => {
    try {
      const response = await $fetch('uploads/last', {
        method: 'GET',
        headers: {
          // 'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
      })

      return response
    }
    catch (error) {
      console.error('Erro ao buscar logs de upload:', error)
      return null
    }
  }

  return {
    fetchLastUploads,
  }
}
