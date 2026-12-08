/**
 * Paginatransitie: de inhoud faded uit en weer in (de zijbalk blijft staan).
 * Tussen uit en in springt de inhoud terug naar boven.
 */
export default defineNuxtRouteMiddleware((to, from) => {
  if (import.meta.server || to.path === from.path) return;

  to.meta.pageTransition = {
    name: "page-fade",
    mode: "out-in",
    onAfterLeave: () => document.querySelector("main")?.scrollTo(0, 0),
  };
});
