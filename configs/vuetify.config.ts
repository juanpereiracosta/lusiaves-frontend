import { defineVuetifyConfiguration } from 'vuetify-nuxt-module/custom-configuration'
import { md2 } from 'vuetify/blueprints'
import { defaultDarkTheme } from '../assets/vuetify/themes/darkThemes'
import { defaultLightTheme } from '../assets/vuetify/themes/lightThemes'

// https://vuetify-nuxt-module.netlify.app/guide/
export default defineVuetifyConfiguration({
  blueprint: md2,
  defaults: {
    VDataTable: {
      class: 'rounded-lg border-sm bg-transparent',
      headerProps: { class: 'bg-grey-lighten-3' },
      density: 'compact',
      hover: true,
    },
    VDataTableServer: {
      class: 'rounded-lg border-sm bg-transparent',
      headerProps: { class: 'bg-grey-lighten-3' },
      density: 'compact',
      hover: true,
    },
    VDataTableVirtual: {
      class: 'rounded-lg border-sm bg-transparent',
      headerProps: { class: 'bg-grey-lighten-3' },
      density: 'compact',
      hover: true,
    },
  },
  theme: {
    defaultTheme: 'light',
    themes: {
      light: defaultLightTheme,
      dark: defaultDarkTheme,
    },
  },
  directives: true, // can take an array as well

  // Global components
  components: [
  ],
  date: {
    adapter: 'luxon',
    // adapter: 'vuetify', // 'vuetify' | 'date-fns' | 'moment' | 'luxon' | 'dayjs' | 'js-joda' | 'date-fns-jalali' | 'jalaali' | 'hijri' | 'custom'
  },
})
