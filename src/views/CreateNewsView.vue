<template>
    <section class="create-news-page">
        <div class="container py-5">
            <div class="form-wrapper">
                <div class="form-header">
                    <span class="form-badge">Panel de redacción</span>
                    <h1>Publicar noticia</h1>
                    <p>
                        Completa los campos para crear una nueva noticia y publicarla en el blog.
                    </p>
                </div>

                <form @submit.prevent="handleSubmit" class="news-form">
                    <div class="form-group">
                        <label for="titulo">Título</label>
                        <input id="titulo" v-model="form.titulo" type="text" class="form-control custom-input"
                            placeholder="Escribe un título atractivo" required />
                    </div>

                    <div class="form-group">
                        <label for="categoria">Categoría</label>
                        <select id="categoria" v-model="form.categoria" class="form-select custom-input" required>
                            <option disabled value="">Selecciona una categoría</option>
                            <option>Tecnología</option>
                            <option>Salud</option>
                            <option>Deportes</option>
                            <option>Política</option>
                            <option>Economía</option>
                        </select>
                    </div>

                    <div class="form-group">
                        <label for="resumen">Resumen</label>
                        <textarea id="resumen" v-model="form.resumen" class="form-control custom-input" rows="3"
                            placeholder="Escribe un resumen breve" required></textarea>
                    </div>

                    <div class="form-group">
                        <label for="contenido">Contenido</label>
                        <textarea id="contenido" v-model="form.contenido" class="form-control custom-input" rows="7"
                            placeholder="Desarrolla la noticia completa" required></textarea>
                    </div>

                    <div class="form-group">
                        <label for="imagen">URL de imagen</label>
                        <input id="imagen" v-model="form.imagen" type="text" class="form-control custom-input"
                            placeholder="https://..." />
                    </div>

                    <button class="publish-btn" type="submit" :disabled="loading">
                        {{ loading ? 'Publicando...' : 'Publicar noticia' }}
                    </button>

                    <p v-if="successMessage" class="feedback success-message">
                        {{ successMessage }}
                    </p>

                    <p v-if="errorMessage" class="feedback error-message">
                        {{ errorMessage }}
                    </p>
                </form>
            </div>
        </div>
    </section>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { createNews } from '../services/news.js'

const router = useRouter()

const form = reactive({
    titulo: '',
    categoria: '',
    resumen: '',
    contenido: '',
    imagen: ''
})

const loading = ref(false)
const successMessage = ref('')
const errorMessage = ref('')

const handleSubmit = async () => {
    loading.value = true
    successMessage.value = ''
    errorMessage.value = ''

    try {
        const id = await createNews(form)
        successMessage.value = 'Noticia publicada correctamente.'

        form.titulo = ''
        form.categoria = ''
        form.resumen = ''
        form.contenido = ''
        form.imagen = ''

        setTimeout(() => {
            router.push(`/noticia/${id}`)
        }, 800)
    } catch (error) {
        errorMessage.value = error.message || 'No se pudo publicar la noticia.'
        console.error(error)
    } finally {
        loading.value = false
    }
}
</script>

<style scoped>
.create-news-page {
    background: #f4f7fb;
    min-height: 100vh;
}

.form-wrapper {
    max-width: 820px;
    margin: 0 auto;
    background: #ffffff;
    border-radius: 18px;
    padding: 2rem;
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.08);
    border: 1px solid #e9eef5;
}

.form-header {
    margin-bottom: 1.8rem;
}

.form-badge {
    display: inline-block;
    background: #e8f1ff;
    color: #0d6efd;
    font-size: 0.9rem;
    font-weight: 600;
    padding: 0.4rem 0.85rem;
    border-radius: 999px;
    margin-bottom: 1rem;
}

.form-header h1 {
    font-size: 2rem;
    font-weight: 700;
    color: #1f2937;
    margin-bottom: 0.6rem;
}

.form-header p {
    color: #6b7280;
    margin-bottom: 0;
    font-size: 1rem;
}

.news-form {
    display: flex;
    flex-direction: column;
    gap: 1.2rem;
}

.form-group label {
    display: block;
    font-weight: 600;
    color: #374151;
    margin-bottom: 0.45rem;
}

.custom-input {
    border-radius: 12px;
    border: 1px solid #d7dee8;
    padding: 0.85rem 1rem;
    font-size: 1rem;
    box-shadow: none;
    transition: all 0.2s ease;
}

.custom-input:focus {
    border-color: #0d6efd;
    box-shadow: 0 0 0 0.2rem rgba(13, 110, 253, 0.12);
}

textarea.custom-input {
    resize: vertical;
}

.publish-btn {
    border: none;
    border-radius: 12px;
    padding: 0.9rem 1.2rem;
    background: #0d6efd;
    color: white;
    font-weight: 600;
    font-size: 1rem;
    transition: background 0.2s ease, transform 0.2s ease;
}

.publish-btn:hover {
    background: #0b5ed7;
}

.publish-btn:disabled {
    opacity: 0.7;
    cursor: not-allowed;
}

.feedback {
    margin: 0;
    padding: 0.9rem 1rem;
    border-radius: 12px;
    font-weight: 500;
}

.success-message {
    background: #e9f9ee;
    color: #198754;
    border: 1px solid #b7e4c7;
}

.error-message {
    background: #fdecec;
    color: #dc3545;
    border: 1px solid #f5c2c7;
}

@media (max-width: 768px) {
    .form-wrapper {
        padding: 1.25rem;
    }

    .form-header h1 {
        font-size: 1.6rem;
    }
}
</style>