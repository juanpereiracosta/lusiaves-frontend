import * as XLSX from 'xlsx'

export function useOrderLusiaves() {
  const auth = useAuth()

  // Function to validate order numbers in the uploaded file
  const validateOrderNumbers = async (file: File) => {
    const data = await new Promise<any[]>((resolve) => {
      const reader = new FileReader()
      reader.onload = (e) => {
        const workbook = XLSX.read(e.target?.result, { type: 'array' })
        const sheet = workbook.Sheets[workbook.SheetNames[0]]
        resolve(XLSX.utils.sheet_to_json(sheet))
      }
      reader.readAsArrayBuffer(file)
    })

    const orderNumbers = new Set<string>()
    for (const row of data) {
      if (!row['Nº Encomenda']) {
        return { valid: false, message: 'Há campos sem "Nº Encomenda"' }
      }
      if (orderNumbers.has(row['Nº Encomenda'])) {
        return { valid: false, message: `Nº Encomenda duplicado: ${row['Nº Encomenda']}` }
      }
      orderNumbers.add(row['Nº Encomenda'])
    }
    return { valid: true }
  }

  // Function to upload Lusiaves files
  const uploadLusiaves = async (file: File) => {
    const ext = file.name.split('.').pop()?.toLowerCase()
    if (!['xlsx', 'xls'].includes(ext || '')) {
      return { success: false, message: 'Extensão de ficheiro inválida. Por favor, utilize .xlsx ou .xls' }
    }

    if (file.size > 10 * 1024 * 1024) {
      return { success: false, message: 'Ficheiro muito grande (máximo 10MB)' }
    }

    const validation = await validateOrderNumbers(file)
    if (!validation.valid) {
      return { success: false, message: validation.message }
    }

    try {
      const formData = new FormData()
      formData.append('file', file)
      const token = auth.data.value?.token || useCookie('auth.token').value

      if (!token) {
        return { success: false, message: 'Não autenticado. Faça login novamente.' }
      }

      const response = await $fetch('http://localhost:16401/api/orders/lusiaves/upload', {
        method: 'POST',
        body: formData,
        headers: { Authorization: `Bearer ${token}` },
      })

      return { success: true, message: 'Upload realizado com sucesso!', data: response }
    }
    catch (error: any) {
      let message = 'Erro ao processar ficheiro'
      if (error.data?.message.includes('unique')) {
        message = 'Já há uma encomenda com este número'
      }
      else if (error.data?.message.includes('required')) {
        message = 'O número da encomenda é obrigatório'
      }
      else if (error.data?.message) {
        message = error.data.message
      }
      return { success: false, message, error: error.data }
    }
  }
  return {
    uploadLusiaves,
  }
}
