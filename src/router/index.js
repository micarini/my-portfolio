import { createRouter, createWebHistory } from 'vue-router';
import Home from '../pages/Home.vue';
import ProjectPage from '../pages/ProjectPage.vue';

/**
 * Rutas de la SPA. createWebHistory usa la History API del navegador
 * (URLs limpias sin #); vercel.json reescribe todo a index.html para
 * que el refresh en rutas internas no devuelva 404.
 */
const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: Home },
    { path: '/proyectos/:slug', name: 'proyecto', component: ProjectPage },
  ],
  scrollBehavior(to, from, savedPosition) {
    // Volver con el botón del navegador recupera la posición anterior.
    if (savedPosition) return savedPosition;
    // Un ancla (/#proyectos) baja a esa sección cuando termina la transición de página.
    if (to.hash) {
      return new Promise((resolve) => {
        setTimeout(() => resolve({ el: to.hash, top: 52 }), 450);
      });
    }
    return { top: 0 };
  },
});

export default router;
