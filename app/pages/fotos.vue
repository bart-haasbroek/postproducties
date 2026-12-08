<script lang="ts" setup>
import { photos, type Photo } from "~/data/photos";

definePageMeta({ filterable: true });
usePageSeo({
  title: "Fotografie | Postproducties – portret, bruiloft en familie",
  description:
    "Bekijk het fotografiewerk van Postproducties: portretten, koppels, families, bruiloften en zakelijke reportages, met oog voor het verhaal achter elk beeld.",
});

// Fisher-Yates: elke keer dat de pagina opent een willekeurige volgorde.
function shuffle<T>(input: readonly T[]): T[] {
  const array = [...input];
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j]!, array[i]!];
  }
  return array;
}

// Husselen gebeurt pas in de browser (anders verschilt de volgorde van de vooraf gerenderde html).
const shuffled = shallowRef<Photo[]>([]);
onMounted(() => (shuffled.value = shuffle(photos)));

const { matches } = useCategoryFilter(photos);
const visible = computed(() => shuffled.value.filter(matches));
</script>

<template>
  <div class="min-h-full">
    <h1 class="sr-only">Fotografie door Postproducties</h1>
    <PhotoGallery v-if="shuffled.length" :items="visible" />
    <!-- Tot het husselen klaar is: een leeg raster van dezelfde maat. -->
    <div v-else class="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 2xl:grid-cols-5">
      <div class="aspect-[4/3]" />
      <div v-for="photo of photos" :key="photo.url" class="aspect-[4/3]" />
    </div>
  </div>
</template>
