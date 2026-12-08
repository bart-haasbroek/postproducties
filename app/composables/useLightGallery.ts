import type { Ref } from "vue";
import type { LightGallery, LightGallerySettings } from "lightgallery";

interface Options {
  /** Laad de videoplugin (alleen nodig op de video- en animatiepagina). */
  video?: boolean;
  settings?: Partial<LightGallerySettings>;
}

/**
 * Koppelt lightGallery aan de kinderen van `el`. De library en de css worden pas
 * in de browser geladen (eigen chunk), zodat de eerste paginaweergave licht blijft.
 *
 * Links in een onderschrift met `data-lg-route` sluiten de lightbox en navigeren
 * binnen de app (zonder de pagina opnieuw te laden).
 */
export function useLightGallery(el: Ref<HTMLElement | null>, options: Options = {}) {
  let instance: LightGallery | undefined;
  let destroyed = false;
  const { lightgalleryLicenseKey } = useRuntimeConfig().public;

  function onRouteLink(event: MouseEvent) {
    const link = (event.target as Element | null)?.closest<HTMLAnchorElement>("a[data-lg-route]");
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    event.stopPropagation();
    instance?.closeGallery(true);
    track("meer over", { naar: link.getAttribute("href")! });
    navigateTo(link.getAttribute("href")!);
  }

  onMounted(async () => {
    const [{ default: lightGallery }, video] = await Promise.all([
      import("lightgallery"),
      options.video ? import("lightgallery/plugins/video") : undefined,
      import("lightgallery/css/lightgallery-bundle.min.css"),
    ]);
    if (destroyed || !el.value) return;

    instance = lightGallery(el.value, {
      licenseKey: lightgalleryLicenseKey || undefined,
      plugins: video ? [video.default] : [],
      // Alt-teksten zijn er voor schermlezers, niet als onderschrift (zoals het origineel).
      getCaptionFromTitleOrAlt: false,
      // Alleen zichtbare items: niet de logotegel en niet wat wegfiltert (fade-out).
      selector: ":scope > a:not(.filter-leave-active):not(.logo-tile)",
      ...options.settings,
    });
    document.addEventListener("click", onRouteLink, true);

    // Statistiek: welk item is in de lightbox geopend (titel, of alt-tekst bij foto's).
    el.value.addEventListener("lgAfterOpen", () => {
      const item = instance?.items[instance.index] as HTMLElement | undefined;
      const titel = item?.getAttribute("aria-label") || item?.querySelector("img")?.alt || "onbekend";
      track("lightbox geopend", { titel });
    });
  });

  onBeforeUnmount(() => {
    destroyed = true;
    document.removeEventListener("click", onRouteLink, true);
    instance?.destroy();
    instance = undefined;
  });

  /** Na het filteren: lightbox opnieuw de (overgebleven) items laten inlezen. */
  return { refresh: () => instance?.refresh() };
}
