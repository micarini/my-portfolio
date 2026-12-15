<script setup>
import { computed, watchEffect } from 'vue';
import { useRoute, RouterLink } from 'vue-router';
import ColabCover from '../components/ColabCover.vue';
import { useProyectos } from '../composables/useProyectos.js';

const route = useRoute();
const { proyectos, loading, error } = useProyectos();

// Solo los proyectos con ficha propia entran en la secuencia anterior / siguiente.
const conFicha = computed(() => proyectos.value.filter((p) => p.slug));
const indice = computed(() => conFicha.value.findIndex((p) => p.slug === route.params.slug));
const proyecto = computed(() => conFicha.value[indice.value] || null);
const siguiente = computed(() => {
  const lista = conFicha.value;
  if (!lista.length || indice.value < 0) return null;
  return lista[(indice.value + 1) % lista.length];
});

const ficha = computed(() => {
  const p = proyecto.value;
  if (!p) return [];
  return [
    ['Año', p.anio],
    ['Disciplina', p.categoria],
    ['Sector', p.sector],
    ['Herramientas', p.herramientas?.join(', ')],
    ['Formato', p.equipo ? 'Proyecto en equipo' : null],
  ].filter(([, valor]) => valor);
});

watchEffect(() => {
  document.title = proyecto.value
    ? `${proyecto.value.titulo} — MIA CARINI ROJO`
    : 'MIA CARINI ROJO — PORTFOLIO ©2026';
});
</script>

<template>
  <article
    v-if="proyecto"
    class="ficha container"
  >
    <RouterLink
      to="/#proyectos"
      class="ficha__volver"
    >
      ← Proyectos
    </RouterLink>

    <header class="ficha__cabecera">
      <h1
        class="ficha__titulo"
        :class="{ 'ficha__titulo--largo': proyecto.titulo.length > 10 }"
      >
        {{ proyecto.titulo }}
      </h1>
      <p class="ficha__descripcion">
        {{ proyecto.descripcion }}
      </p>
    </header>

    <div class="ficha__portada">
      <ColabCover v-if="proyecto.portada === 'colab'" />
      <img
        v-else
        :src="proyecto.imagen"
        :alt="proyecto.titulo"
      >
    </div>

    <div class="ficha__datos">
      <dl class="ficha__tabla">
        <div
          v-for="[etiqueta, valor] in ficha"
          :key="etiqueta"
        >
          <dt>{{ etiqueta }}</dt>
          <dd>{{ valor }}</dd>
        </div>
      </dl>

      <a
        v-if="proyecto.url"
        :href="proyecto.url"
        target="_blank"
        rel="noopener noreferrer"
        class="ficha__sitio"
      >
        Ver el sitio <span aria-hidden="true">↗</span>
      </a>
    </div>

    <RouterLink
      v-if="siguiente && siguiente.slug !== proyecto.slug"
      :to="`/proyectos/${siguiente.slug}`"
      class="ficha__siguiente"
    >
      <span class="ficha__siguiente-etiqueta">Siguiente</span>
      <span class="ficha__siguiente-titulo">{{ siguiente.titulo }}</span>
    </RouterLink>
  </article>

  <div
    v-else-if="!loading"
    class="ficha container ficha--vacia"
  >
    <p class="ficha__titulo">
      {{ error ? 'No se pudieron cargar los proyectos.' : 'Este proyecto no existe.' }}
    </p>
    <RouterLink
      to="/#proyectos"
      class="ficha__volver"
    >
      ← Proyectos
    </RouterLink>
  </div>
</template>

<style scoped>
.ficha {
  padding-block: var(--space-4) var(--space-5);
  min-height: 80vh;
}

.ficha__volver {
  font-family: var(--font-mono);
  font-size: var(--text-micro);
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--color-paper);
  opacity: 0.6;
  text-decoration: none;
  transition: opacity 200ms ease;
}

.ficha__volver:hover {
  opacity: 1;
}

.ficha__cabecera {
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
  gap: var(--space-4);
  align-items: end;
  padding-block: var(--space-4) var(--space-3);
}

.ficha__titulo {
  font-family: var(--font-display);
  font-weight: 500;
  font-size: clamp(3rem, 9vw, 8rem);
  line-height: 0.88;
  letter-spacing: -0.04em;
  color: var(--color-paper);
  overflow-wrap: break-word;
}

.ficha__titulo--largo {
  font-size: clamp(3rem, 6vw, 5.5rem);
}

.ficha__descripcion {
  font-family: 'DM Sans', sans-serif;
  font-size: clamp(1rem, 1.3vw, 1.15rem);
  line-height: 1.5;
  max-width: 42ch;
  color: var(--color-paper);
  opacity: 0.85;
}

.ficha__portada {
  aspect-ratio: 16 / 9;
  overflow: hidden;
  background: var(--color-sepia);
}

.ficha__portada img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.ficha__datos {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: var(--space-4);
  padding-block: var(--space-3);
  border-bottom: 1px solid rgba(217, 222, 236, 0.12);
}

.ficha__tabla {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2) var(--space-4);
  font-family: var(--font-mono);
  font-size: var(--text-micro);
  text-transform: uppercase;
  letter-spacing: 0.1em;
}

.ficha__tabla dt {
  opacity: 0.5;
}

.ficha__tabla dd {
  color: var(--color-paper);
}

.ficha__sitio {
  flex-shrink: 0;
  font-family: var(--font-display);
  font-style: italic;
  font-size: clamp(1.2rem, 2vw, 1.6rem);
  color: var(--color-primary);
  text-decoration: none;
  border-bottom: 1px solid currentColor;
}

.ficha__siguiente {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: var(--space-1);
  padding-top: var(--space-5);
  text-decoration: none;
  color: var(--color-paper);
}

.ficha__siguiente-etiqueta {
  font-family: var(--font-mono);
  font-size: var(--text-micro);
  text-transform: uppercase;
  letter-spacing: 0.1em;
  opacity: 0.5;
}

.ficha__siguiente-titulo {
  font-family: var(--font-display);
  font-size: clamp(2rem, 6vw, 5rem);
  line-height: 0.9;
  letter-spacing: -0.03em;
  transition: color 240ms ease, transform 500ms var(--ease-out-expo);
}

.ficha__siguiente:hover .ficha__siguiente-titulo {
  color: var(--color-primary);
  transform: translateX(-0.15em);
}

.ficha--vacia {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  justify-content: center;
}

.ficha--vacia .ficha__titulo {
  font-size: var(--text-h1);
}

@media (max-width: 719px) {
  .ficha__cabecera {
    grid-template-columns: 1fr;
    gap: var(--space-2);
  }

  .ficha__portada {
    aspect-ratio: 3 / 2;
  }

  .ficha__datos {
    flex-direction: column;
  }
}
</style>
