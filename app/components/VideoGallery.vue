<script lang="ts" setup>
import { detailPath, type MediaItem, type MediaKind } from "~/data/media";

const props = defineProps<{
  kind: MediaKind;
  items: MediaItem[];
  /** HTML5-videoattributen in de lightbox. */
  attributes: { preload: boolean; controls: boolean };
  /** Klassen op link en thumbnail (gelijk aan het origineel per pagina). */
  linkClass?: string;
  imgClass?: string;
  /** Verhouding van de logotegel, gelijk aan de thumbnails. */
  tileAspect: string;
}>();

// 1 kolom op mobiel, 2 vanaf md, 3 vanaf lg; de zijbalk is 150px.
const sizes = "(min-width: 1024px) calc((100vw - 150px) / 3), (min-width: 768px) calc((100vw - 150px) / 2), 100vw";

const { staggering, delay } = useStagger();
const grid = ref<{ $el: HTMLElement } | null>(null);
const gallery = computed(() => grid.value?.$el ?? null);
// closeOnTap uit: per ongeluk naast de video tikken sluit de lightbox niet meer.
// Sluiten kan met het kruisje, Escape of naar beneden swipen.
const { refresh } = useLightGallery(gallery, {
  video: true,
  settings: { speed: 500, closeOnTap: false, swipeToClose: true },
});

// Na filteren: de lightbox bladert alleen door wat er nog zichtbaar is.
watch(() => props.items, () => nextTick(refresh), { flush: "post" });

// lightGallery leest href als bron (href → src). De href wijst naar de detailpagina
// (voor zoekmachines, nieuw tabblad en toetsenbord); de lege data-src erna overschrijft
// die bron, zodat lightGallery de tegel als HTML5-video uit data-video afspeelt.
const escapeHtml = (text: string) =>
  text.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// data-title: voor de statistiek (zie plugins/analytics.client.ts). lightGallery zet
// attributes zonder escaping in de html, dus de titel wordt hier ge-escaped.
const videoData = (item: MediaItem) =>
  JSON.stringify({
    source: [{ src: item.src, type: "video/mp4" }],
    attributes: { ...props.attributes, playsinline: true, loop: true, "data-title": escapeHtml(item.title) },
  });

// Balk onderin de lightbox met titel en een link naar de detailpagina.
const caption = (item: MediaItem) => `
  <div class="lg-cta">
    <span class="lg-cta-title">${escapeHtml(item.title)}</span>
    <a class="lg-cta-button" href="${detailPath(props.kind, item)}" data-lg-route>
      Meer over deze ${props.kind === "videos" ? "video" : "animatie"}
    </a>
  </div>`;
</script>

<template>
  <TransitionGroup ref="grid" tag="div" name="filter" :class="{ stagger: staggering }" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
    <LogoTile key="logo" :aspect="tileAspect" :style="delay(0)" />
    <a
      v-for="(item, index) of items"
      :key="item.src"
      :style="delay(index + 1)"
      :href="detailPath(kind, item)"
      data-src=""
      :data-video="videoData(item)"
      :data-poster="image(item.thumb).src('webp')"
      :data-sub-html="caption(item)"
      :class="linkClass"
      class="relative cursor-pointer group outline-none"
      :aria-label="item.title"
    >
      <ResponsiveImg
        :name="item.thumb"
        :sizes="sizes"
        :class="imgClass"
        :loading="index < 4 ? 'eager' : 'lazy'"
        :alt="item.title"
      />
      <HoverOverlay />
    </a>
  </TransitionGroup>
</template>
