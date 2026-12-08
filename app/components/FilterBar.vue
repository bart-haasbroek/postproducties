<script lang="ts" setup>
// Blauwe categoriebalk. Staat in de layout, zodat hij bij wisselen van pagina blijft staan
// en op pagina's zonder filter (Over mij) soepel inklapt in plaats van te verdwijnen.
const route = useRoute();
const open = useFilterOpen();
const categories = useFilterCategories();

const hydrated = ref(false);
onMounted(() => (hydrated.value = true));

// De pagina geeft haar categorieën pas door nadat de layout op de server al gerenderd is;
// de balk is bij het laden altijd dicht, dus de knoppen pas na hydratie tonen.
const buttons = computed(() => (hydrated.value ? [null, ...categories.value] : []));

const visible = computed(() => open.value && Boolean(route.meta.filterable));
const active = computed(() => {
  const query = route.query.categorie;
  if (!hydrated.value || typeof query !== "string") return null;
  return categories.value.find((category) => slugify(category) === query) ?? null;
});

function select(category: string | null) {
  track("filter", { categorie: category ?? "alle" });
  navigateTo(
    { query: { ...route.query, categorie: category ? slugify(category) : undefined } },
    { replace: true },
  );
}
</script>

<template>
  <div
    class="sticky top-0 z-20 grid transition-[grid-template-rows] duration-500 ease-out"
    :class="visible ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'"
    :inert="!visible"
  >
    <div class="overflow-hidden">
      <div
        id="filter-bar"
        class="bg-brand flex flex-wrap gap-2 px-4 py-3"
        role="toolbar"
        aria-label="Filter op categorie"
      >
        <TransitionGroup name="chip">
          <button
            v-for="category of buttons"
            :key="category ?? 'alle'"
            type="button"
            class="px-4 py-1.5 rounded-sm text-sm font-semibold transition-colors"
            :class="active === category ? 'bg-white text-brand' : 'text-white hover:bg-white/15'"
            :aria-pressed="active === category"
            @click="select(category)"
          >
            {{ category ?? "Alle" }}
          </button>
        </TransitionGroup>
      </div>
    </div>
  </div>
</template>
