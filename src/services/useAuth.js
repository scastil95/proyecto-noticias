import { ref, onMounted, onUnmounted } from 'vue'
import { observeAuth } from './auth'

const currentUser = ref(null)
const authReady = ref(false)

export function useAuth() {
    let unsubscribe = null

    onMounted(() => {
        if (!unsubscribe) {
            unsubscribe = observeAuth((user) => {
                currentUser.value = user
                authReady.value = true
            })
        }
    })

    onUnmounted(() => {
        // No cerramos aquí globalmente para evitar que cada componente rompa la suscripción
    })

    return {
        currentUser,
        authReady
    }
}