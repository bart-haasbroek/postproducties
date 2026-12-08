<script lang="ts" setup>
// Filtericoon (trechter) dat de blauwe categoriebalk opent en sluit.
defineProps<{ variant: "desktop" | "mobile" }>();

const route = useRoute();
const available = computed(() => Boolean(route.meta.filterable));
const filterOpen = useFilterOpen();
// Gedimd = niet "open" weergeven, ook al onthoudt de balk dat hij open stond.
const open = computed({ get: () => filterOpen.value && available.value, set: (v) => (filterOpen.value = v) });
const filtering = computed(() => available.value && typeof route.query.categorie === "string");
</script>

<template>
  <button
    type="button"
    :class="[
      variant === 'desktop'
        ? 'w-full py-3 flex flex-col items-center gap-1 text-base transition-all rounded-xs border-b border-white/10'
        : 'inline-flex items-center p-2 rounded-lg',
      variant === 'desktop' && (open ? 'bg-white/15 text-white hover:bg-white/25' : 'text-white hover:bg-white hover:text-[#333]'),
      variant === 'mobile' && ['text-white', open && 'bg-white/20'],
      { 'opacity-30 pointer-events-none': !available },
    ]"
    aria-controls="filter-bar"
    :aria-expanded="open"
    :aria-label="filtering ? 'Filter (actief)' : 'Filter'"
    :disabled="!available"
    :title="available ? undefined : 'Filteren kan bij foto\'s, video\'s en animaties'"
    @click="open = !open"
  >
    <span class="relative">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        stroke-width="1.5"
        stroke="currentColor"
        :class="variant === 'desktop' ? 'w-7 h-7' : 'w-8 h-8'"
        aria-hidden="true"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 01-.659 1.591l-5.432 5.432a2.25 2.25 0 00-.659 1.591v2.927a2.25 2.25 0 01-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 00-.659-1.591L3.659 7.409A2.25 2.25 0 013 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0112 3z"
        />
      </svg>
      <!-- Stip: er staat een categorie aan. -->
      <span
        v-if="filtering"
        class="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-brand ring-2"
        :class="variant === 'desktop' && !open ? 'ring-[#333]' : 'ring-white'"
      />
    </span>
    <span v-if="variant === 'desktop'">Filter</span>
  </button>
</template>
