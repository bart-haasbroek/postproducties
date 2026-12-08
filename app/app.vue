<script lang="ts" setup>
import { navItems, type NavItem } from "~/data/nav";

const menuIsOpen = ref(false);

// Escape sluit het mobiele menu.
const closeOnEscape = (event: KeyboardEvent) => event.key === "Escape" && (menuIsOpen.value = false);
onMounted(() => window.addEventListener("keydown", closeOnEscape));
onBeforeUnmount(() => window.removeEventListener("keydown", closeOnEscape));

// Wie zit er achter de site (voor Google), op elke pagina.
const absolute = useAbsoluteUrl();
useJsonLd({
  "@graph": [
    {
      "@type": "Organization",
      "@id": absolute("/#organisatie"),
      name: "Postproducties",
      url: absolute("/"),
      logo: absolute("/icon-512.png"),
      description: "Video's, animaties en fotografie met een sterk verhaal.",
    },
    { "@type": "WebSite", name: "Postproducties", url: absolute("/"), inLanguage: "nl" },
  ],
});
const route = useRoute();

// "Videos" blijft actief op /videos/... (detailpagina's); "Fotos" (/) alleen op de homepage.
const isActive = (item: NavItem) =>
  route.path === item.to ||
  (item.to !== "/" && route.path.startsWith(`${item.to}/`)) ||
  (!!item.section && route.path.startsWith(`${item.section}/`));
</script>

<template>
  <!-- Vaste rijen: zonder deze rekt de rij van de mobiele kop op (witte strook onder de balk). -->
  <div
    class="w-screen h-dvh grid grid-cols-[1fr] grid-rows-[auto_minmax(0,1fr)] md:grid-cols-[150px_1fr] md:grid-rows-[minmax(0,1fr)]"
  >
    <nav
      id="mobile-menu"
      :class="menuIsOpen ? 'right-0' : '-right-[95vw] invisible'"
      class="md:hidden fixed w-[95vw] h-[calc(100dvh-80px)] z-30 top-20 bg-[#f3f4f6] shadow-[-8px_0_24px_rgb(0_0_0/0.25)] transition-all duration-500"
    >
      <ul>
        <li v-for="item of navItems" :key="item.to">
          <NuxtLink
            :to="item.to"
            class="flex gap-3 items-center text-xl px-6 py-6 text-brand"
            :class="{ 'is-active': isActive(item) }"
            @click="menuIsOpen = false"
          >
            <NavIcon :item="item" :size="item.mobileSize" />
            {{ item.label }}
          </NuxtLink>
        </li>
      </ul>
      <NuxtLink to="/privacy" class="block px-6 py-4 text-sm text-[#6b7280]" @click="menuIsOpen = false">
        Privacy
      </NuxtLink>
    </nav>
    <div
      class="h-20 w-full bg-brand flex items-center justify-end gap-2 pl-5 pr-8 md:hidden"
    >
      <NuxtLink to="/postproducties" class="mr-auto text-white" aria-label="Postproducties">
        <span class="logo-mask logo-mask--full block h-10 w-31" />
      </NuxtLink>
      <FilterToggle variant="mobile" />
      <button
        type="button"
        class="inline-flex items-center justify-center p-2 text-white rounded-lg md:hidden"
        aria-controls="mobile-menu"
        :aria-expanded="menuIsOpen"
        :aria-label="menuIsOpen ? 'Menu sluiten' : 'Menu openen'"
        @click="menuIsOpen = !menuIsOpen"
      >
        <!-- Hamburger die naar een kruis animeert. -->
        <span class="relative block w-7 h-[26px]" aria-hidden="true">
          <span
            class="burger-line top-0"
            :class="menuIsOpen && 'translate-y-[11.25px] rotate-45'"
          />
          <span
            class="burger-line top-[11.25px]"
            :class="menuIsOpen && 'opacity-0 scale-x-0'"
          />
          <span
            class="burger-line bottom-0"
            :class="menuIsOpen && '-translate-y-[11.25px] -rotate-45'"
          />
        </span>
      </button>
    </div>
    <aside class="h-full bg-[#333] hidden md:flex md:flex-col overflow-y-auto">
      <FilterToggle variant="desktop" />
      <nav>
        <ul class="flex flex-col gap-2">
          <li v-for="item of navItems" :key="item.to">
            <NuxtLink
              :to="item.to"
              class="py-3 gap-1 hover:bg-white flex flex-col text-white hover:text-[#333] items-center text-xl transition-all rounded-xs"
              :class="{ 'is-active': isActive(item) }"
            >
              <NavIcon :item="item" :size="item.desktopSize" />
              <span :class="item.labelClass">{{ item.label }}</span>
            </NuxtLink>
          </li>
        </ul>
      </nav>
      <NuxtLink to="/privacy" class="mt-auto py-3 text-center text-xs text-white/50 hover:text-white transition-colors">
        Privacy
      </NuxtLink>
    </aside>
    <main class="overflow-y-scroll overflow-x-hidden">
      <FilterBar />
      <NuxtPage />
    </main>
  </div>
</template>

<style>
.burger-line {
  position: absolute;
  left: 0;
  width: 100%;
  height: 3.5px;
  border-radius: 9999px;
  background: currentColor;
  transition:
    transform 0.3s ease,
    opacity 0.2s ease;
}

/* Actieve pagina: huisstijlblauw met witte letters (mobiel en desktop). */
.is-active {
  background-color: var(--color-brand);
  color: white;
}
</style>
