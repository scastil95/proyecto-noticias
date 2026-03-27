<template>
  <div class="home-page">
    <HeroSection />

    <section class="container home-content">
      <div class="category-box">
        <p class="section-label">Explora por tema</p>

        <div class="category-list">
          <button v-for="item in categorias" :key="item" class="category-btn"
            :class="{ active: categoriaActiva === item }" @click="changeCategory(item)">
            {{ item }}
          </button>
        </div>
      </div>

      <div class="news-header">
        <h2>Últimas noticias</h2>
        <p>
          Noticias ordenadas desde la más reciente a la más antigua.
        </p>
      </div>

      <div v-if="loading" class="custom-alert info-alert">
        Cargando noticias...
      </div>

      <div v-else-if="errorMessage" class="custom-alert error-alert">
        {{ errorMessage }}
      </div>

      <div v-else-if="noticias.length === 0" class="custom-alert warning-alert">
        No hay noticias disponibles para esta categoría.
      </div>

      <div v-else class="row g-4">
        <div class="col-md-6 col-lg-4" v-for="item in noticias" :key="item.id">
          <NewsCard :news="item" />
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import HeroSection from '../components/HeroSection.vue'
import NewsCard from '../components/NewsCard.vue'
import { getNews } from '../services/news'

const categorias = ['Todas', 'Tecnología', 'Salud', 'Deportes', 'Política', 'Economía']

const noticias = ref([])
const categoriaActiva = ref('Todas')
const loading = ref(false)
const errorMessage = ref('')

const loadNews = async () => {
  loading.value = true
  errorMessage.value = ''

  try {
    noticias.value = await getNews(categoriaActiva.value)
  } catch (error) {
    errorMessage.value = 'No se pudieron cargar las noticias.'
    console.error(error)
  } finally {
    loading.value = false
  }
}

const changeCategory = async (categoria) => {
  categoriaActiva.value = categoria
  await loadNews()
}

onMounted(async () => {
  await loadNews()
})
</script>

<style scoped>
.home-page {
  background: #f4f7fb;
  min-height: 100vh;
}

.home-content {
  padding-top: 3rem;
  padding-bottom: 4rem;
}

.category-box {
  background: #ffffff;
  border: 1px solid #e8edf3;
  border-radius: 18px;
  padding: 1.5rem;
  margin-bottom: 2rem;
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.05);
}

.section-label {
  font-size: 0.95rem;
  font-weight: 600;
  color: #0d6efd;
  margin-bottom: 1rem;
}

.category-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.category-btn {
  border: 1px solid #0d6efd;
  background: white;
  color: #0d6efd;
  border-radius: 12px;
  padding: 0.65rem 1rem;
  font-weight: 500;
  transition: all 0.2s ease;
}

.category-btn:hover {
  background: #eef5ff;
}

.category-btn.active {
  background: #0d6efd;
  color: white;
  box-shadow: 0 8px 18px rgba(13, 110, 253, 0.2);
}

.news-header {
  margin-bottom: 1.75rem;
}

.news-header h2 {
  font-size: 2rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 0.35rem;
}

.news-header p {
  margin: 0;
  color: #6b7280;
  font-size: 1rem;
}

.custom-alert {
  border-radius: 14px;
  padding: 1rem 1.2rem;
  font-weight: 500;
  border: 1px solid transparent;
}

.info-alert {
  background: #eaf4ff;
  color: #0c63e7;
  border-color: #bfdcff;
}

.error-alert {
  background: #fdecec;
  color: #b42318;
  border-color: #f5c2c7;
}

.warning-alert {
  background: #fff8e6;
  color: #9a6700;
  border-color: #f5df9b;
}

@media (max-width: 768px) {
  .home-content {
    padding-top: 2rem;
    padding-bottom: 3rem;
  }

  .category-box {
    padding: 1.2rem;
  }

  .news-header h2 {
    font-size: 1.6rem;
  }

  .category-btn {
    width: 100%;
    text-align: center;
  }
}
</style>