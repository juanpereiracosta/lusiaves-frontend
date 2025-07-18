<template>
  <div class="login-page">
    <span class="language-selector">
      <LayoutLanguageSelector />
    </span>
    <v-row justify="center" align-content="center" class="h-screen">
      <v-card width="400px" elevation="2" class="bg-white">
        <!-- Logo -->
        <v-card-text>
          <v-img :src="theme.global.current.value.dark ? LogoPngDark : LogoPngLight" height="150px" contain class="my-5" />

          <!-- Username/Password Inputs -->
          <!-- TODO change keyup event, use native form submit -->
          <!-- TODO use form validation libraries -->
          <v-form class="pa-4" @keyup.enter="handleLogin">
            <v-row justify="center" align-content="space-around">
              <v-col cols="12">
                <v-text-field
                  v-model="email" hide-details :placeholder="$t('login.email')" required density="compact"
                  variant="outlined" color="primary-darken-1"
                >
                  <template #prepend-inner>
                    <v-icon color="red">
                      mdi-account
                    </v-icon>
                  </template>
                </v-text-field>
              </v-col>
              <v-col cols="12">
                <v-text-field
                  v-model="password" hide-details :placeholder="$t('login.password')"
                  :type="showPassword ? 'text' : 'password'" clearable required density="compact"
                  variant="outlined" color="primary-darken-1"
                >
                  <template #prepend-inner>
                    <v-icon color="red">
                      mdi-lock
                    </v-icon>
                  </template>
                  <template #append-inner>
                    <v-icon color="#ca2533" @click="showPassword = !showPassword">
                      {{ showPassword ? 'mdi-eye-off' : 'mdi-eye' }}
                    </v-icon>
                  </template>
                </v-text-field>
              </v-col>
              <v-col cols="12">
                <v-btn block :disabled="disableSubmit" color="#ca2533" @click="handleLogin">
                  {{ $t('login.login') }}
                </v-btn>
              </v-col>
              <v-col cols="12">
                <v-row no-gutters justify="center">
                  <v-btn color="#ca2533" class="text-body-1 text-decoration-underline" variant="text">
                    <template #default>
                      {{ $t('login.forgot') }}
                      <DialogsForgotPassword />
                    </template>
                  </v-btn>
                </v-row>
              </v-col>
            </v-row>
          </v-form>
        </v-card-text>
      </v-card>
    </v-row>
  </div>
</template>

<script setup lang="ts">
import type { Credentials } from '~/types/auth'
import LogoPngDark from 'assets/img/logo.png'
import LogoPngLight from 'assets/img/lusiaves-logotipo.png'

const theme = useTheme()

definePageMeta({
  layout: 'login',
  auth: {
    unauthenticatedOnly: true,
    navigateAuthenticatedTo: '/home',
  },
})

const email = ref<string | null>(null)
const password = ref<string | null>(null)
const disableSubmit = ref<boolean>(false)
const showPassword = ref<boolean>(false)
const { signIn } = useAuth()

// Login
async function handleLogin() {
  const credentials = {
    email: email.value,
    password: password.value,
  }
  try {
    // This sends a POST request to the `auth.provider.endpoints.signIn` endpoint with `credentials` as the body
    await signIn(credentials as Credentials, { callbackUrl: '/home' })
  }
  catch (error) {
    console.error('Error trying to login!', error)
  }
}
</script>

<style scoped>
.language-selector {
  position: absolute;
  right: 1%;
}
.login-page {
  background-color: #f4f4f4 !important;
}
</style>
