import type { MaybeRefOrGetter } from "vue";

/** Of de blauwe filterbalk open staat (gedeeld door menu en pagina). */
export const useFilterOpen = () => useState("filter-open", () => false);

/** Categorieën van de huidige pagina; de balk zelf staat in de layout (app.vue). */
export const useFilterCategories = () => useState<string[]>("filter-categories", () => []);

/**
 * Filter op categorie. De gekozen categorie staat in de url (?categorie=portret),
 * zodat terug-navigeren vanaf een detailpagina het filter bewaart.
 */
export function useCategoryFilter<T extends { categories: string[] }>(items: MaybeRefOrGetter<T[]>) {
  const route = useRoute();
  const open = useFilterOpen();

  // De pagina's zijn vooraf gerenderd zonder filter; pas na hydratie filteren voorkomt een mismatch.
  const hydrated = ref(false);
  onMounted(() => (hydrated.value = true));

  const categories = computed(() =>
    [...new Set(toValue(items).flatMap((item) => item.categories))].sort((a, b) => a.localeCompare(b, "nl")),
  );

  const active = computed(() => {
    const query = route.query.categorie;
    if (!hydrated.value || typeof query !== "string") return null;
    return categories.value.find((category) => slugify(category) === query) ?? null;
  });

  const matches = (item: T) => !active.value || item.categories.includes(active.value);
  const filtered = computed(() => toValue(items).filter(matches));

  // Laat de balk in de layout de categorieën van deze pagina tonen.
  const shared = useFilterCategories();
  watch(categories, (list) => (shared.value = list), { immediate: true });

  // Staat er bij binnenkomst een categorie in de url, laat de balk dan zien.
  watch(active, (category) => category && (open.value = true), { immediate: true });

  return { categories, active, matches, filtered };
}
