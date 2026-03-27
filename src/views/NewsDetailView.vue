<template>
    <section class="container my-5">
        <div v-if="loading" class="alert alert-info">Cargando noticia...</div>

        <div v-else-if="errorMessage" class="alert alert-danger">
            {{ errorMessage }}
        </div>

        <template v-else-if="news">
            <article class="card shadow-sm mb-4">
                <img :src="news.imagen || 'https://placehold.co/1200x500?text=Noticia'" class="card-img-top"
                    :alt="news.titulo" />

                <div class="card-body p-4">
                    <span class="badge text-bg-primary mb-3">{{ news.categoria }}</span>
                    <h1 class="h2 mb-3">{{ news.titulo }}</h1>

                    <p class="text-secondary">
                        Autor: {{ news.autorNombre || 'Sin autor' }}
                    </p>

                    <p class="lead">{{ news.resumen }}</p>
                    <hr />
                    <p style="white-space: pre-line;">{{ news.contenido }}</p>
                </div>
            </article>

            <section class="card shadow-sm mb-4">
                <div class="card-body">
                    <h2 class="h4 mb-3">Comentarios</h2>

                    <form v-if="currentUser" @submit.prevent="handleComment" class="mb-4">
                        <div class="mb-3">
                            <label class="form-label">Escribe un comentario</label>
                            <textarea v-model="newComment" class="form-control" rows="3" required></textarea>
                        </div>

                        <button class="btn btn-primary" type="submit" :disabled="commentLoading">
                            {{ commentLoading ? 'Enviando...' : 'Comentar' }}
                        </button>
                    </form>

                    <div v-else class="alert alert-warning">
                        Debes iniciar sesión para comentar.
                    </div>

                    <div v-if="commentError" class="alert alert-danger">
                        {{ commentError }}
                    </div>

                    <div v-if="comments.length === 0" class="text-muted">
                        Aún no hay comentarios.
                    </div>

                    <div v-else class="d-flex flex-column gap-3">
                        <div v-for="item in comments" :key="item.id" class="border rounded p-3">
                            <div class="fw-bold">{{ item.nombreUsuario }}</div>
                            <div class="text-muted small mb-2">
                                {{ formatDate(item.fecha) }}
                            </div>
                            <div>{{ item.comentario }}</div>
                        </div>
                    </div>
                </div>
            </section>
        </template>
    </section>
</template>

<script setup>
import { doc, getDoc } from 'firebase/firestore'
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { db } from '../firebase/firebase'
import { addComment, getCommentsByNewsId, saveViewedNews } from '../services/interactions'
import { useAuth } from '../services/useAuth'

const route = useRoute()
const { currentUser } = useAuth()

const news = ref(null)
const comments = ref([])
const newComment = ref('')
const loading = ref(false)
const errorMessage = ref('')
const commentLoading = ref(false)
const commentError = ref('')

const formatDate = (timestamp) => {
    if (!timestamp?.toDate) return 'Fecha no disponible'
    return timestamp.toDate().toLocaleString()
}

const loadComments = async () => {
    comments.value = await getCommentsByNewsId(route.params.id)
}

const loadNewsDetail = async () => {
    loading.value = true
    errorMessage.value = ''

    try {
        const id = route.params.id
        const refDoc = doc(db, 'noticias', id)
        const snap = await getDoc(refDoc)

        if (!snap.exists()) {
            errorMessage.value = 'La noticia no existe.'
            return
        }

        news.value = {
            id: snap.id,
            ...snap.data()
        }

        await saveViewedNews({
            noticiaId: snap.id,
            titulo: snap.data().titulo
        })

        await loadComments()
    } catch (error) {
        errorMessage.value = 'No se pudo cargar la noticia.'
        console.error(error)
    } finally {
        loading.value = false
    }
}

const handleComment = async () => {
    commentLoading.value = true
    commentError.value = ''

    try {
        await addComment({
            noticiaId: route.params.id,
            comentario: newComment.value
        })

        newComment.value = ''
        await loadComments()
    } catch (error) {
        commentError.value = error.message || 'No se pudo guardar el comentario.'
        console.error(error)
    } finally {
        commentLoading.value = false
    }
}

onMounted(async () => {
    await loadNewsDetail()
})
</script>