<script lang="ts" setup>
import type { Photo } from "~/data/photos";

const props = defineProps<{ items: Photo[] }>();

// 1 kolom, 3 vanaf sm, 4 vanaf md (met zijbalk van 150px), 5 vanaf 2xl.
const sizes =
  "(min-width: 1536px) calc((100vw - 150px) / 5), (min-width: 768px) calc((100vw - 150px) / 4), (min-width: 640px) 33vw, 100vw";

const { staggering, delay } = useStagger();
const grid = ref<{ $el: HTMLElement } | null>(null);
const gallery = computed(() => grid.value?.$el ?? null);
const { refresh } = useLightGallery(gallery);

// Na filteren: de lightbox bladert alleen door wat er nog zichtbaar is.
watch(() => props.items, () => nextTick(refresh), { flush: "post" });

// Beschrijvende alt-tekst op basis van de categorie (goed voor Google Afbeeldingen en schermlezers).
const altText: Record<string, string> = {
  Portret: "Portretfoto",
  Koppels: "Fotoshoot van een koppel",
  Familie: "Familiefotoshoot",
  Bruiloft: "Bruiloftsfotografie",
  Zakelijk: "Zakelijke fotografie",
};
const altFor = (photo: Photo) => `${altText[photo.categories[0] ?? ""] ?? "Foto"} door Postproducties`;

const lightboxSources = (url: string) =>
  JSON.stringify([{ srcset: image(url).src("avif"), type: "image/avif" }]);
</script>

<template>
  <TransitionGroup
    ref="grid"
    tag="div"
    name="filter"
    :class="{ stagger: staggering }"
    class="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 2xl:grid-cols-5"
  >
    <LogoTile key="logo" aspect="aspect-[4/3]" :style="delay(0)" />
    <a
      v-for="(photo, index) of items"
      :key="photo.url"
      :style="delay(index + 1)"
      :href="image(photo.url).src('webp')"
      :data-sources="lightboxSources(photo.url)"
      class="relative cursor-pointer group aspect-[4/3] outline-none"
    >
      <ResponsiveImg
        :name="photo.thumb"
        :sizes="sizes"
        class="img-responsive w-full h-full object-cover object-top"
        :loading="index < 8 ? 'eager' : 'lazy'"
        :fetchpriority="index < 4 ? 'high' : undefined"
        :alt="altFor(photo)"
      />
      <HoverOverlay />
    </a>
  </TransitionGroup>
</template>
