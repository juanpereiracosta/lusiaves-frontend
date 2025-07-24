import { ofetch } from 'ofetch'

export default defineNuxtPlugin((nuxtApp) => {
  const config = useRuntimeConfig()
  const { token, signOut } = useAuth()

  nuxtApp.hook('app:mounted', () => {
    globalThis.$fetch = ofetch.create({
      baseURL: config.public.baseURL,
      onRequest: ({ options }) => {
        if (token.value) {
          // Add Authorization header
          const reqHeaders = new Headers(options.headers)
          reqHeaders.set('Authorization', token.value)
          options.headers = reqHeaders
        }
      },
      onResponseError({ response }) {
        if (response.status === 401)
          signOut({ redirect: true, callbackUrl: '/login', external: true })
      },
    })
  })
})
