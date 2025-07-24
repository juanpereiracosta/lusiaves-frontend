// interface UploadLog {
//   content_type: string
//   user_name: string
//   uploaded_at: string
// }

// interface ApiResponse {
//   data: UploadLog[]
//   success?: boolean
// }

// export function useUploadLogs() {
//   const lastUploads = ref<Record<string, { user_name: string, uploaded_at: string }>>({})

//   const fetchLastUploads = async () => {
//     try {
//       const response = await $fetch<ApiResponse>('uploads/last', { // aqui o endpoint
//         method: 'GET',
//       })

//       if (response.data) {
//         response.data.forEach((upload) => {
//           lastUploads.value[upload.content_type] = {
//             user_name: upload.user_name,
//             uploaded_at: upload.uploaded_at,
//           }
//         })
//       }
//     }
//     catch (error) {
//       console.error('Erro ao buscar logs de upload:', error)
//     }
//   }

//   return {
//     lastUploads,
//     fetchLastUploads,
//   }
// }
