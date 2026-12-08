<script lang="ts" setup>
import type { NuxtError } from "#app";

const props = defineProps<{ error: NuxtError }>();
const notFound = props.error.statusCode === 404;

useHead({ title: `${notFound ? "Niet gevonden" : "Er ging iets mis"} – Postproducties` });
</script>

<template>
  <div class="min-h-dvh grid place-items-center p-8 text-center">
    <div>
      <p class="text-7xl font-semibold text-brand">{{ error.statusCode }}</p>
      <h1 class="text-2xl text-[#333] mt-4">
        {{ notFound ? "Deze pagina bestaat niet (meer)." : "Er ging iets mis." }}
      </h1>
      <button
        type="button"
        class="mt-8 px-5 py-3 rounded-sm bg-brand text-white font-semibold hover:bg-[#333] transition-colors"
        @click="clearError({ redirect: '/' })"
      >
        Naar de homepage
      </button>
    </div>
  </div>
</template>
