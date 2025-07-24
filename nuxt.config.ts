// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  // Production Config Override
  $production: {
    auth: {
      baseURL: '/api',
    },
  },

  ssr: false,
  modules: [
    'vuetify-nuxt-module',
    '@sidebase/nuxt-auth',
    '@nuxtjs/i18n',
    '@nuxt/icon',
  ],
  app: {
    // Look into HeadAndMeta.vue for the rest
    head: {
      meta: [{ charset: 'utf-8' }], // defaulted by nuxt
      titleTemplate: '%s',
      title: 'APP Name',
    },
  },

  // Dev Config Override
  $development: {
    devtools: { enabled: false },
    auth: {
      baseURL: 'http://localhost:16401/api/',
    },
  },

  runtimeConfig: {
    public: {
      // eslint-disable-next-line node/prefer-global/process
      baseURL: process.env.BASE_URL || 'http://localhost:16401/api',
    },
  },

  i18n: {
    vueI18n: '../configs/i18n.config.ts',
  },
  vuetify: {
    moduleOptions: {
      includeTransformAssetsUrls: true,
    },

    vuetifyOptions: './configs/vuetify.config.ts',
  },
  // Nuxt Auth module
  auth: {
    // Uncomment to force authentication
    globalAppMiddleware: true,
    provider: {
      type: 'local',
      pages: {
        login: '/login',
      },
      endpoints: {
        signIn: { path: 'login', method: 'post' },
        signOut: { path: 'logout', method: 'delete' },
        signUp: undefined,
        getSession: { path: 'whois', method: 'get' },
      },
      token:
      { signInResponseTokenPointer: '/tokenData/token', maxAgeInSeconds: 60 * 60, type: 'Bearer' },

      session: {
        dataType: {
          id: 'number',
          name: 'string',
          email: 'string',
          role: '"admin"',
          token: 'string',
        },
      },
    },
  },
})
