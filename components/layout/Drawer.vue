<!-- eslint-disable vue/valid-template-root -->
<template>
  <!-- <v-navigation-drawer permanent app width="0">
    <v-img :src="theme.global.current.value.dark ? LogoPngDark : LogoPngLight" height="120px" contain class="my-8" />
    <v-divider />
    <v-container>
      <v-btn
        v-for="option in menu" :key="option.route"
        class="text-capitalize text-truncate justify-start my-4"
        :color="option.selected ? 'surface-inverse' : 'transparent'" block :elevation="option.selected ? 2 : 0"
        @click="navigateTo(option.route)"
      >
        <template #prepend>
          <v-icon :color="option.selected ? 'primary' : 'secondary'" size="large">
            {{ option.icon }}
          </v-icon>
        </template>
        {{ $t(option.label) }}
      </v-btn>
    </v-container>
  </v-navigation-drawer> -->
</template>

<script lang="ts" setup>
// import type { NavigationOption } from '~/types/navigation'
// import LogoPngLight from 'assets/img/logo-colors.png'
// import LogoPngDark from 'assets/img/logo.png'

// const theme = useTheme()

// const { data } = useAuth()

// const menu = ref<NavigationOption[]>([
//   {
//     icon: 'mdi-monitor-dashboard',
//     route: '/home',
//     label: 'navigation.home',
//     roles: ['admin'],
//     selected: false,
//   },
//   {
//     icon: 'mdi-information-outline',
//     route: '/about',
//     label: 'navigation.about',
//     roles: ['admin'],
//     selected: false,
//   },
// ])

// watch(() => useRoute().fullPath, (newFullPath, oldFullPath) => {
//   if (newFullPath !== oldFullPath)
//     selectMenu(newFullPath)
// })

// function selectMenu(route: string) {
//   menu.value.filter(opt => opt.route === route ? opt.selected = true : opt.selected = false)
// }

// menu.value = menu.value.filter(menu => data.value && menu.roles.includes(data.value.role))

// selectMenu(useRoute().fullPath)
</script>

<style></style>
