<template>
    <section class="login-page">
        <div class="login-container">
            <div class="login-card">
                <div class="login-header">
                    <span class="login-badge">Acceso</span>
                    <h1>Iniciar sesión</h1>
                    <p>Ingresa tus credenciales para continuar</p>
                </div>

                <form @submit.prevent="handleLogin" class="login-form">
                    <div class="form-group">
                        <label>Correo</label>
                        <input v-model="form.email" type="email" class="form-control custom-input"
                            placeholder="correo@ejemplo.com" required />
                    </div>

                    <div class="form-group">
                        <label>Contraseña</label>
                        <input v-model="form.password" type="password" class="form-control custom-input"
                            placeholder="••••••••" required />
                    </div>

                    <button class="login-btn" type="submit" :disabled="loading">
                        {{ loading ? 'Ingresando...' : 'Ingresar' }}
                    </button>

                    <p v-if="errorMessage" class="error-message">
                        {{ errorMessage }}
                    </p>

                    <div class="login-footer">
                        <span>¿No tienes cuenta?</span>
                        <router-link to="/register">Crear cuenta</router-link>
                    </div>
                </form>
            </div>
        </div>
    </section>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { loginUser } from '../services/auth'

const router = useRouter()

const form = reactive({
    email: '',
    password: ''
})

const loading = ref(false)
const errorMessage = ref('')

const handleLogin = async () => {
    loading.value = true
    errorMessage.value = ''

    try {
        await loginUser(form)
        router.push('/')
    } catch (error) {
        errorMessage.value = 'Correo o contraseña incorrectos.'
        console.error(error)
    } finally {
        loading.value = false
    }
}
</script>

<style scoped>
.login-page {
    min-height: 100vh;
    background: linear-gradient(135deg, #eef5ff, #f8fafc);
    display: flex;
    align-items: center;
    justify-content: center;
}

.login-container {
    width: 100%;
    max-width: 480px;
    padding: 1rem;
}

.login-card {
    background: #ffffff;
    border-radius: 20px;
    padding: 2rem;
    box-shadow: 0 18px 40px rgba(15, 23, 42, 0.08);
    border: 1px solid #e8edf3;
}

.login-header {
    text-align: center;
    margin-bottom: 1.8rem;
}

.login-badge {
    display: inline-block;
    background: #e8f1ff;
    color: #0d6efd;
    font-size: 0.85rem;
    font-weight: 600;
    padding: 0.35rem 0.75rem;
    border-radius: 999px;
    margin-bottom: 0.8rem;
}

.login-header h1 {
    font-size: 1.8rem;
    font-weight: 700;
    margin-bottom: 0.4rem;
    color: #1f2937;
}

.login-header p {
    color: #6b7280;
    margin: 0;
}

.login-form {
    display: flex;
    flex-direction: column;
    gap: 1.2rem;
}

.form-group label {
    font-weight: 600;
    color: #374151;
    margin-bottom: 0.4rem;
    display: block;
}

.custom-input {
    border-radius: 12px;
    border: 1px solid #d7dee8;
    padding: 0.8rem 1rem;
    font-size: 1rem;
    transition: all 0.2s ease;
}

.custom-input:focus {
    border-color: #0d6efd;
    box-shadow: 0 0 0 0.2rem rgba(13, 110, 253, 0.12);
}

.login-btn {
    border: none;
    border-radius: 12px;
    padding: 0.85rem;
    background: #0d6efd;
    color: white;
    font-weight: 600;
    transition: all 0.2s ease;
}

.login-btn:hover {
    background: #0b5ed7;
}

.login-btn:disabled {
    opacity: 0.7;
    cursor: not-allowed;
}

.error-message {
    background: #fdecec;
    color: #b42318;
    border: 1px solid #f5c2c7;
    padding: 0.8rem;
    border-radius: 12px;
    font-size: 0.9rem;
    margin: 0;
}

.login-footer {
    text-align: center;
    font-size: 0.9rem;
    color: #6b7280;
}

.login-footer a {
    margin-left: 5px;
    font-weight: 600;
    color: #0d6efd;
    text-decoration: none;
}

.login-footer a:hover {
    text-decoration: underline;
}

@media (max-width: 480px) {
    .login-card {
        padding: 1.5rem;
    }

    .login-header h1 {
        font-size: 1.5rem;
    }
}
</style>