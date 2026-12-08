<script lang="ts" setup>
import { videos } from "~/data/media";

// De homepage toont de video's (vroeger /videos; die url stuurt hierheen door).
definePageMeta({ filterable: true });
usePageSeo({
  title: "Postproducties – video's, animaties en fotografie",
  description:
    "Bedrijfsfilms, commercials, aftermovies en muziekvideo's door Postproducties. Montage met een sterk verhaal: niet alleen mooie beelden, maar inhoud die blijft hangen.",
});

const { filtered } = useCategoryFilter(videos);
</script>

<template>
  <div class="min-h-full">
    <h1 class="sr-only">Video's door Postproducties</h1>
    <VideoGallery
      kind="videos"
      :items="filtered"
      tile-aspect="aspect-[9/5]"
      :attributes="{ preload: false, controls: true }"
      link-class="img-responsive w-full h-full object-cover object-top"
    />
  </div>
</template>
