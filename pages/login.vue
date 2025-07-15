<template>
  <v-app>
    <div class="login-background">
      <v-container class="fill-height" fluid>
        <v-row align="center" justify="center" class="h-100">
          <v-col cols="12" sm="8" md="4">
            <v-card class="login-card py-8 px-6" flat>
              <!-- Logo placeholder -->
              <div class="logo-placeholder mb-8 d-flex align-center justify-center">
                <img src="@/assets/lusiaves-logotipo.png" width="300" alt="Logo">
              </div>
              <!-- Email input -->
              <v-text-field
                class="mb-4"
                prepend-inner-icon="mdi-account"
                placeholder="Email"
                variant="outlined"
                color="black"
                hide-details
                :style="{ color: 'black' }"
                input-class="black--text"
              />
              <!-- Password input -->
              <v-text-field
                class="mb-6"
                prepend-inner-icon="mdi-lock"
                placeholder="Password"
                variant="outlined"
                color="black"
                hide-details
                type="password"
                :style="{ color: 'black' }"
                input-class="black--text"
              />
              <!-- Login button -->
              <v-btn
                block
                class="login-btn"
                color="red darken-2"
                size="large"
                elevation="2"
              >
                Login
              </v-btn>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </div>
  </v-app>
</template>

<!-- <script setup lang="ts">
const theme = useTheme()
// import LogoPngDark from 'assets/img/logo.png'
// import LogoPngLight from 'assets/img/logo-colors.png'
import type { Credentials } from '~/types/auth'
import { useTheme } from 'vuetify'

// definePageMeta({
//     layout: 'login',
//     auth: {
//         unauthenticatedOnly: true,
//         navigateAuthenticatedTo: '/',
//     },
// })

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
        await signIn(credentials as Credentials, { callbackUrl: '/projects' })
    }
    catch (error) {
        console.error('Error trying to login!')
    }
}
</script> -->

<style scoped>
.login-background {
  background: #d45656; 
  min-height: 100vh;
  width: 100vw;
}

.login-card {
  background: #fff !important;
  border-radius: 10px;
  box-shadow: 0 2px 24px rgba(0,0,0,0.08);
  display: flex;
  flex-direction: column;
  align-items: stretch;
}

.logo-placeholder {
  min-height: 70px;
}

.v-text-field input,
.v-text-field .v-label,
.v-text-field .v-field__input,
.v-text-field .v-icon {
  color: #111 !important;
}

.v-text-field .v-field {
  border-color: #111 !important;
}

.login-btn {
  background: #c62828 !important;
  color: #fff !important;
  font-weight: 600;
  letter-spacing: 1px;
  border-radius: 10px;
}
</style>
