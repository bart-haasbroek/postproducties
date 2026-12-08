<script lang="ts" setup>
import { animations } from "~/data/media";

definePageMeta({ filterable: true });
usePageSeo({
  title: "Animaties | Postproducties – logo-animaties en motion graphics",
  description:
    "Logo-animaties, motion graphics en geanimeerde promo's door Postproducties. Korte animaties die je merk of boodschap helder en speels in beeld brengen.",
});

const { filtered } = useCategoryFilter(animations);
</script>

<template>
  <div class="min-h-full">
    <h1 class="sr-only">Animaties door Postproducties</h1>
    <VideoGallery
      kind="animaties"
      :items="filtered"
      tile-aspect="aspect-[8/5]"
      :attributes="{ preload: true, controls: false }"
      img-class="img-responsive w-full h-full object-cover object-top"
    />
  </div>
</template>
