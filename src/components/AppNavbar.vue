<template>
    <nav class="navbar navbar-expand-lg custom-navbar sticky-top">
        <div class="container">
            <router-link class="navbar-brand brand-logo" to="/">
                NewsBlog
            </router-link>

            <button class="navbar-toggler custom-toggler" type="button" data-bs-toggle="collapse"
                data-bs-target="#mainNavbar" aria-controls="mainNavbar" aria-expanded="false"
                aria-label="Toggle navigation">
                <span class="navbar-toggler-icon"></span>
            </button>

            <div id="mainNavbar" class="collapse navbar-collapse">
                <ul class="navbar-nav me-auto mb-2 mb-lg-0 nav-links">
                    <li class="nav-item">
                        <router-link class="nav-link custom-link" to="/">Inicio</router-link>
                    </li>

                    <li class="nav-item" v-if="currentUser">
                        <router-link class="nav-link custom-link" to="/crear">Publicar</router-link>
                    </li>

                    <li class="nav-item" v-if="currentUser">
                        <router-link class="nav-link custom-link" to="/revisadas">Revisadas</router-link>
                    </li>
                </ul>

                <div v-if="currentUser" class="user-box">
                    <div class="user-avatar">
                        {{ currentUser.email?.charAt(0).toUpperCase() }}
                    </div>

                    <div class="user-info">
                        <span class="user-label">Conectado como</span>
                        <span class="user-email">{{ currentUser.email }}</span>
                    </div>

                    <button class="logout-btn" @click="handleLogout">
                        Salir
                    </button>
                </div>

                <div v-else class="guest-actions">
                    <router-link class="login-btn" to="/login">Login</router-link>
                    <router-link class="register-btn" to="/register">Registro</router-link>
                </div>
            </div>
        </div>
    </nav>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useAuth } from '../services/useAuth'
import { logoutUser } from '../services/auth'

const router = useRouter()
const { currentUser } = useAuth()

const handleLogout = async () => {
    try {
        await logoutUser()
        router.push('/')
    } catch (error) {
        console.error('Error al cerrar sesión:', error)
    }
}
</script>

<style scoped>
.custom-navbar {
    background: rgba(17, 24, 39, 0.95);
    backdrop-filter: blur(8px);
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    padding: 0.85rem 0;
}

.brand-logo {
    font-size: 1.4rem;
    font-weight: 800;
    color: #ffffff;
    letter-spacing: 0.3px;
    text-decoration: none;
}

.brand-logo:hover {
    color: #ffffff;
}

.custom-toggler {
    border: 1px solid rgba(255, 255, 255, 0.25);
    box-shadow: none;
}

.custom-toggler:focus {
    box-shadow: none;
}

.nav-links {
    gap: 0.4rem;
}

.custom-link {
    color: rgba(255, 255, 255, 0.82);
    font-weight: 500;
    padding: 0.65rem 0.9rem;
    border-radius: 10px;
    transition: all 0.2s ease;
}

.custom-link:hover {
    color: #ffffff;
    background: rgba(255, 255, 255, 0.08);
}

.custom-link.router-link-active {
    color: #ffffff;
    background: rgba(13, 110, 253, 0.18);
}

.user-box {
    display: flex;
    align-items: center;
    gap: 0.9rem;
    color: white;
    flex-wrap: wrap;
}

.user-avatar {
    width: 40px;
    height: 40px;
    background: #0d6efd;
    color: #ffffff;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 700;
    font-size: 1rem;
    flex-shrink: 0;
}

.user-info {
    display: flex;
    flex-direction: column;
    line-height: 1.1;
}

.user-label {
    font-size: 0.72rem;
    color: rgba(255, 255, 255, 0.65);
}

.user-email {
    font-size: 0.9rem;
    font-weight: 600;
    color: #ffffff;
    max-width: 220px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.logout-btn {
    border: 1px solid rgba(255, 255, 255, 0.22);
    background: transparent;
    color: white;
    padding: 0.55rem 0.95rem;
    border-radius: 10px;
    font-weight: 600;
    transition: all 0.2s ease;
}

.logout-btn:hover {
    background: rgba(255, 255, 255, 0.08);
}

.guest-actions {
    display: flex;
    gap: 0.75rem;
    align-items: center;
}

.login-btn,
.register-btn {
    text-decoration: none;
    font-weight: 600;
    border-radius: 10px;
    padding: 0.62rem 1rem;
    transition: all 0.2s ease;
}

.login-btn {
    color: white;
    border: 1px solid rgba(255, 255, 255, 0.24);
    background: transparent;
}

.login-btn:hover {
    color: white;
    background: rgba(255, 255, 255, 0.08);
}

.register-btn {
    background: #0d6efd;
    color: white;
    border: 1px solid #0d6efd;
}

.register-btn:hover {
    background: #0b5ed7;
    color: white;
}

@media (max-width: 991px) {
    .nav-links {
        margin-top: 1rem;
        margin-bottom: 1rem;
    }

    .guest-actions,
    .user-box {
        padding-top: 0.75rem;
    }

    .user-email {
        max-width: 100%;
    }
}
</style>