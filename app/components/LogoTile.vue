<script lang="ts" setup>
// Vaste eerste tegel in elk raster: het logo, met een link naar de pagina Postproducties.
// Op de telefoon niet: daar staat het logo al in de blauwe balk.
defineProps<{ aspect: string }>();
</script>

<template>
  <NuxtLink
    to="/postproducties"
    class="logo-tile relative group grid max-md:hidden place-items-center bg-brand text-white outline-none overflow-hidden"
    :class="aspect"
    aria-label="Over Postproducties"
    @click="track('logotegel')"
  >
    <!-- Logo blijft in het midden; de tekst hangt er direct onder en verschijnt bij hover. -->
    <span class="relative block w-3/4 max-w-80">
      <span
        class="logo-mask logo-mask--full block w-full aspect-[3.08] transition-transform duration-500 group-hover:scale-105"
      />
      <span
        class="absolute left-1/2 top-full mt-3 -translate-x-1/2 whitespace-nowrap text-sm font-semibold tracking-wide opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0 transition-all duration-300"
      >
        Over Postproducties →
      </span>
    </span>
  </NuxtLink>
</template>
