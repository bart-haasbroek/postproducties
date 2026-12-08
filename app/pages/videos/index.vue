<script lang="ts" setup>
import { videos } from "~/data/media";

definePageMeta({ filterable: true });
usePageSeo({
  title: "Video's | Postproducties – bedrijfsfilms, commercials en events",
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
