import { ref } from 'vue';

// Estado compartido: el JSON se pide una sola vez y lo usan Home y la ficha de proyecto.
const proyectos = ref([]);
const loading = ref(true);
const error = ref(null);
let pedido = null;

function cargar() {
  if (pedido) return pedido;
  pedido = fetch('/contenido.json')
    .then((res) => {
      // fetch() solo rechaza por error de red; un 404 resuelve con res.ok = false.
      if (!res.ok) throw new Error(`Error HTTP ${res.status}: ${res.statusText}`);
      return res.json();
    })
    .then((datos) => {
      proyectos.value = datos;
    })
    .catch((e) => {
      error.value = e.message || 'Error desconocido al cargar los proyectos.';
      pedido = null; // permite reintentar en la próxima visita
    })
    .finally(() => {
      loading.value = false;
    });
  return pedido;
}

export function useProyectos() {
  cargar();
  return { proyectos, loading, error };
}
