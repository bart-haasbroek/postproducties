<script lang="ts" setup>
import { collections, detailPath, listPath, slugOf, type MediaKind } from "~/data/media";
import { details } from "~/data/details";
import videoMeta from "~/data/video-meta.json";

const props = defineProps<{ kind: MediaKind }>();

const route = useRoute();
const list = collections[props.kind];
const index = list.findIndex((item) => slugOf(item) === route.params.slug);
if (index === -1) {
  throw createError({ statusCode: 404, statusMessage: "Niet gevonden", fatal: true });
}

const base = list[index]!;
const item = { ...base, ...details[slugOf(base)] };
const previous = list[index - 1];
const next = list[index + 1];
const noun = props.kind === "videos" ? "video" : "animatie";
const label = props.kind === "videos" ? "video's" : "animaties";
const poster = image(item.thumb);

const kindLabel = props.kind === "videos" ? "Video" : "Animatie";
const description =
  item.about?.[0] ??
  `${item.title}: ${noun}${item.client ? ` voor ${item.client}` : ""} door Postproducties. Bekijk de ${noun} en lees meer over de opdracht en de aanpak.`;

usePageSeo({
  title: `${item.title} | ${kindLabel}${item.client ? ` voor ${item.client}` : ""} – Postproducties`,
  description,
  image: `/images/${item.thumb}-og.jpg`,
  type: "video.other",
});

// Gestructureerde data: Google begrijpt dat hier een video staat (en het pad ernaartoe).
const absolute = useAbsoluteUrl();
const meta = (videoMeta as Record<string, { duration: number; width: number; height: number }>)[item.src];
useJsonLd({
  "@graph": [
    {
      "@type": "VideoObject",
      name: item.title,
      description,
      thumbnailUrl: absolute(poster.src("webp")),
      contentUrl: absolute(item.src),
      ...(meta && { duration: `PT${Math.floor(meta.duration / 60)}M${meta.duration % 60}S`, width: meta.width, height: meta.height }),
      ...(item.year && { uploadDate: item.year }),
      inLanguage: "nl",
      creator: { "@type": "Organization", name: "Postproducties" },
      genre: item.categories,
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Postproducties", item: absolute("/") },
        { "@type": "ListItem", position: 2, name: kindLabel === "Video" ? "Video's" : "Animaties", item: absolute(listPath(props.kind)) },
        { "@type": "ListItem", position: 3, name: item.title, item: absolute(detailPath(props.kind, item)) },
      ],
    },
  ],
});

const sections = [
  { title: `Over deze ${noun}`, paragraphs: item.about },
  { title: "De opdracht", paragraphs: item.assignment },
  { title: "Aanpak", paragraphs: item.approach },
  { title: "Resultaat", paragraphs: item.result },
].filter((section) => section.paragraphs?.length);

const facts = [
  { label: "Opdrachtgever", value: item.client },
  { label: "Jaar", value: item.year },
  { label: "Mijn rol", value: item.role },
  { label: "Categorie", value: item.categories.join(", ") },
  { label: "Software", value: item.tools?.join(", ") },
].filter((fact) => fact.value);
</script>

<template>
  <article class="p-4 lg:p-12 max-w-6xl mx-auto">
    <NuxtLink :to="listPath(kind)" class="inline-flex items-center gap-2 text-brand hover:underline mb-6">
      <span aria-hidden="true">←</span> Terug naar {{ label }}
    </NuxtLink>

    <h1 class="text-3xl lg:text-4xl font-semibold text-[#333] mb-6">{{ item.title }}</h1>

    <div class="bg-black border-b-8 border-brand">
      <video
        class="w-full max-h-[75dvh] mx-auto"
        :src="item.src"
        :data-title="item.title"
        :poster="poster.src('webp')"
        controls
        playsinline
        preload="metadata"
        :loop="kind === 'animaties'"
      />
    </div>

    <div class="grid grid-cols-1 md:grid-cols-[1fr_16rem] gap-10 mt-10">
      <div class="space-y-10 min-w-0">
        <section v-for="section of sections" :key="section.title">
          <h2 class="text-xl font-semibold text-[#333] pb-2 mb-4 border-b-4 border-brand inline-block">
            {{ section.title }}
          </h2>
          <div class="prose max-w-none">
            <p v-for="(paragraph, i) of section.paragraphs" :key="i">{{ paragraph }}</p>
          </div>
        </section>

        <figure v-if="item.quote" class="border-l-4 border-brand bg-[#f3f4f6] px-6 py-5">
          <blockquote class="text-lg italic text-[#333]">“{{ item.quote.text }}”</blockquote>
          <figcaption class="mt-3 text-sm text-[#6b7280]">— {{ item.quote.author }}</figcaption>
        </figure>

        <section v-if="item.credits?.length">
          <h2 class="text-xl font-semibold text-[#333] pb-2 mb-4 border-b-4 border-brand inline-block">Credits</h2>
          <dl class="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2">
            <template v-for="credit of item.credits" :key="credit.role + credit.name">
              <dt class="text-[#6b7280]">{{ credit.role }}</dt>
              <dd class="text-[#333]">{{ credit.name }}</dd>
            </template>
          </dl>
        </section>
      </div>

      <aside>
        <dl class="space-y-4 md:border-l-4 md:border-brand md:pl-6 md:sticky md:top-6">
          <div v-for="fact of facts" :key="fact.label">
            <dt class="text-sm uppercase tracking-wide text-[#6b7280]">{{ fact.label }}</dt>
            <dd class="text-lg text-[#333]">{{ fact.value }}</dd>
          </div>
        </dl>
      </aside>
    </div>

    <nav class="flex justify-between gap-4 mt-12 pt-6 border-t border-[#e5e7eb]">
      <NuxtLink v-if="previous" :to="detailPath(kind, previous)" class="text-brand hover:underline">
        ← {{ previous.title }}
      </NuxtLink>
      <span v-else />
      <NuxtLink v-if="next" :to="detailPath(kind, next)" class="text-brand hover:underline text-right">
        {{ next.title }} →
      </NuxtLink>
    </nav>
  </article>
</template>
