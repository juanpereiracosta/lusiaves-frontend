export function useUploadLogs() {
  const auth = useAuth()

  // Function to fetch the last uploads
  const fetchLastUploads = async () => {
    const token = auth.data.value?.token || useCookie('auth.token').value

    if (!token) {
      console.error('Token de autenticação não encontrado')
      return null
    }

    try {
      const response = await $fetch('http://localhost:16401/api/uploads/last', {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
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
