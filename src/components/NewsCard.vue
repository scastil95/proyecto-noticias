<template>
    <div class="card h-100 shadow-sm">
        <img :src="news.imagen || 'https://placehold.co/600x400?text=Noticia'" class="card-img-top"
            :alt="news.titulo" />

        <div class="card-body d-flex flex-column">
            <span class="badge text-bg-primary mb-2 align-self-start">
                {{ news.categoria }}
            </span>

            <h5 class="card-title">{{ news.titulo }}</h5>
            <p class="card-text text-muted">{{ news.resumen }}</p>

            <p class="small text-secondary mb-3">
                Autor: {{ news.autorNombre || 'Sin autor' }}
            </p>

            <router-link class="btn btn-outline-primary btn-sm mt-auto" :to="`/noticia/${news.id}`">
                Ver detalle
            </router-link>
        </div>
    </div>
</template>

<script setup>
defineProps({
    news: {
        type: Object,
        required: true
    }
})
</script>