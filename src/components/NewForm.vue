<template>
    <div class="news-form">
        <h2>Crear Noticia</h2>
        <input v-model="title" placeholder="Título de la noticia" />
        <textarea v-model="content" placeholder="Contenido"></textarea>
        <button @click="submitNews">Crear Noticia</button>
    </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { createNews } from '@/services/news.js' // <-- Importa desde /src/services

const router = useRouter()

const title = ref('')
const content = ref('')

function submitNews() {
    if (!title.value || !content.value) {
        alert('Debes completar todos los campos')
        return
    }

    const newsData = {
        title: title.value,
        content: content.value,
        createdAt: new Date().toISOString()
    }

    const response = createNews(newsData)
    console.log(response)

    title.value = ''
    content.value = ''

    router.push('/noticias')
}
</script>

<style scoped>
.news-form {
    display: flex;
    flex-direction: column;
    gap: 10px;
    max-width: 400px;
    margin: 20px auto;
}
</style>