<template>
    <section class="container my-5" style="max-width: 500px;">
        <h1 class="h3 mb-4">Registro</h1>

        <form @submit.prevent="handleRegister" class="card shadow-sm p-4">
            <div class="mb-3">
                <label class="form-label">Nombre</label>
                <input v-model="form.nombre" type="text" class="form-control" required />
            </div>

            <div class="mb-3">
                <label class="form-label">Correo</label>
                <input v-model="form.email" type="email" class="form-control" required />
            </div>

            <div class="mb-3">
                <label class="form-label">Contraseña</label>
                <input v-model="form.password" type="password" class="form-control" required />
            </div>

            <button class="btn btn-success" type="submit" :disabled="loading">
                {{ loading ? 'Creando cuenta...' : 'Crear cuenta' }}
            </button>

            <p v-if="errorMessage" class="text-danger mt-3 mb-0">
                {{ errorMessage }}
            </p>
        </form>
    </section>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { registerUser } from '../services/auth'

const router = useRouter()

const form = reactive({
    nombre: '',
    email: '',
    password: ''
})

const loading = ref(false)
const errorMessage = ref('')

const handleRegister = async () => {
    loading.value = true
    errorMessage.value = ''

    try {
        await registerUser(form)
        router.push('/')
    } catch (error) {
        errorMessage.value = 'No se pudo registrar el usuario.'
        console.error(error)
    } finally {
        loading.value = false
    }
}
</script>