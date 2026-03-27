<template>
    <section class="hero-section">
        <div class="container text-center hero-content">
            <span class="hero-badge">Noticias actualizadas</span>

            <h1>Bienvenido a NewsBlog</h1>

            <p>
                Revisa las últimas noticias organizadas por categorías y mantente informado en todo momento.
            </p>

            <div class="hero-actions">
                <router-link to="/" class="btn-main">
                    Ver noticias
                </router-link>

                <router-link to="/crear" class="btn-secondary">
                    Publicar noticia
                </router-link>
            </div>
        </div>
    </section>
</template>

<style scoped>
.hero-section {
    background: linear-gradient(135deg, #eef5ff, #f8fafc);
    padding: 4rem 0;
    border-bottom: 1px solid #e5e7eb;
}

.hero-content {
    max-width: 700px;
    margin: 0 auto;
}

.hero-badge {
    display: inline-block;
    background: #e8f1ff;
    color: #0d6efd;
    font-weight: 600;
    font-size: 0.85rem;
    padding: 0.4rem 0.85rem;
    border-radius: 999px;
    margin-bottom: 1rem;
}

.hero-section h1 {
    font-size: 2.6rem;
    font-weight: 800;
    color: #1f2937;
    margin-bottom: 1rem;
}

.hero-section p {
    color: #6b7280;
    font-size: 1.1rem;
    margin-bottom: 2rem;
}

.hero-actions {
    display: flex;
    justify-content: center;
    gap: 1rem;
    flex-wrap: wrap;
}

.btn-main {
    background: #0d6efd;
    color: white;
    padding: 0.85rem 1.4rem;
    border-radius: 12px;
    font-weight: 600;
    text-decoration: none;
    transition: 0.2s;
}

.btn-main:hover {
    background: #0b5ed7;
    color: white;
}

.btn-secondary {
    background: white;
    color: #0d6efd;
    padding: 0.85rem 1.4rem;
    border-radius: 12px;
    font-weight: 600;
    border: 1px solid #0d6efd;
    text-decoration: none;
    transition: 0.2s;
}

.btn-secondary:hover {
    background: #eef5ff;
}

@media (max-width: 768px) {
    .hero-section {
        padding: 3rem 0;
    }

    .hero-section h1 {
        font-size: 2rem;
    }
}
</style>