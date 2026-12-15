<script setup>
// Portada armada con la paleta y el gesto de COLAB (franjas en diagonal + logotipo
// itálico condensado). Reemplazar por un mockup real cuando esté exportado.
</script>

<template>
  <div
    class="colab-cover"
    role="img"
    aria-label="COLAB Streaming"
  >
    <div class="colab-cover__franjas">
      <span class="f f--menta" />
      <span class="f f--rosa" />
      <span class="f f--amarillo" />
      <span class="f f--naranja" />
    </div>
    <p class="colab-cover__logo">
      COLAB
    </p>
    <ul class="colab-cover__programas">
      <li>Cover</li>
      <li>Collage</li>
      <li>Corta</li>
      <li>Cosmos</li>
    </ul>
  </div>
</template>

<style scoped>
.colab-cover {
  --noche: #0e1822;
  --mentolado: #eafff6;
  position: relative;
  width: 100%;
  height: 100%;
  background: var(--noche);
  overflow: hidden;
  container-type: inline-size;
}

.colab-cover__franjas {
  position: absolute;
  inset: -30% -10%;
  display: flex;
  gap: 2.2cqi;
  transform: rotate(-24deg) translateX(38cqi);
  transition: transform 700ms var(--ease-out-expo);
}

.f {
  flex: 0 0 6.5cqi;
  height: 100%;
}
.f--menta    { background: #6ec3a7; }
.f--rosa     { background: #fb5c93; }
.f--amarillo { background: #fdb302; }
.f--naranja  { background: #fd6402; }

.colab-cover__logo {
  position: absolute;
  left: 7cqi;
  bottom: 9cqi;
  font-family: 'Barlow', sans-serif;
  font-weight: 900;
  font-style: italic;
  font-size: 19cqi;
  line-height: 0.8;
  letter-spacing: -0.04em;
  color: var(--mentolado);
  transform: skewX(-8deg) scaleX(0.82);
  transform-origin: left bottom;
}

.colab-cover__programas {
  position: absolute;
  top: 6cqi;
  left: 7cqi;
  list-style: none;
  display: flex;
  gap: 2.4cqi;
  font-family: var(--font-mono);
  font-size: max(9px, 1.5cqi);
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--mentolado);
  opacity: 0.75;
}

@media (hover: hover) {
  :global(.project-card:hover) .colab-cover__franjas {
    transform: rotate(-24deg) translateX(30cqi);
  }
}
</style>
