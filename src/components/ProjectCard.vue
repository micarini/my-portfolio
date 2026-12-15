<script setup>
import { computed } from 'vue';
import { RouterLink } from 'vue-router';
import ColabCover from './ColabCover.vue';

const props = defineProps({
  proyecto: {
    type: Object,
    required: true,
  },
});

// Con ficha propia (slug) navega dentro del sitio; si no, abre el proyecto afuera.
const interno = computed(() => Boolean(props.proyecto.slug));

const etiquetas = computed(() =>
  [props.proyecto.categoria, props.proyecto.sector].filter(Boolean).join(' · '),
);
</script>

<template>
  <component
    :is="interno ? RouterLink : 'a'"
    class="project-card"
    :class="{ 'project-card--destacado': proyecto.destacado }"
    v-bind="interno
      ? { to: `/proyectos/${proyecto.slug}` }
      : { href: proyecto.url, target: '_blank', rel: 'noopener noreferrer' }"
  >
    <div class="project-card__imagen-wrap">
      <ColabCover v-if="proyecto.portada === 'colab'" />
      <img
        v-else
        :src="proyecto.imagen"
        :alt="proyecto.titulo"
        class="project-card__imagen"
        loading="lazy"
      >
    </div>
    <div class="project-card__info">
      <h2 class="project-card__titulo">
        {{ proyecto.titulo }}<span
          v-if="!interno"
          class="project-card__flecha"
          aria-hidden="true"
        >↗</span>
      </h2>
      <span class="project-card__etiquetas">{{ etiquetas }}</span>
      <span class="project-card__anio">{{ proyecto.anio }}</span>
    </div>
  </component>
</template>

<style scoped>
.project-card {
  display: flex;
  flex-direction: column;
  cursor: pointer;
  text-decoration: none;
  color: inherit;
}

.project-card__imagen-wrap {
  overflow: hidden;
  flex-shrink: 0;
  aspect-ratio: 3 / 2;
  background: var(--color-sepia);
}

.project-card--destacado .project-card__imagen-wrap {
  aspect-ratio: 16 / 7;
}

.project-card__imagen {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  filter: saturate(0.9);
  transition:
    transform 500ms var(--ease-out-expo),
    filter 400ms ease;
}

.project-card:hover .project-card__imagen {
  transform: scale(1.03);
  filter: saturate(1.05) brightness(0.95);
}

.project-card__info {
  display: grid;
  grid-template-columns: 1fr auto auto;
  align-items: baseline;
  gap: var(--space-2);
  padding: var(--space-1) 0 var(--space-2);
  border-bottom: 1px solid rgba(217, 222, 236, 0.12);
}

.project-card__titulo {
  font-family: var(--font-display);
  font-weight: 500;
  font-size: clamp(1.15rem, 1.6vw, 1.45rem);
  line-height: 1.2;
  letter-spacing: -0.01em;
  color: var(--color-paper);
  transition: color 240ms ease;
}

.project-card__flecha {
  font-family: var(--font-mono);
  font-size: 0.6em;
  margin-left: 0.35em;
  vertical-align: 0.35em;
  opacity: 0.6;
}

.project-card:hover .project-card__titulo {
  color: var(--color-primary);
}

.project-card__etiquetas,
.project-card__anio {
  font-family: var(--font-mono);
  font-size: var(--text-micro);
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--color-paper-dark);
  opacity: 0.7;
  white-space: nowrap;
}

@media (max-width: 480px) {
  .project-card__info {
    grid-template-columns: 1fr auto;
    row-gap: 2px;
  }
  .project-card__etiquetas {
    grid-row: 2;
  }
}
</style>
