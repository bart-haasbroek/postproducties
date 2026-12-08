/**
 * Tegels in een raster na binnenkomst gespreid laten inanimeren.
 * Na afloop gaat de klasse eraf, zodat filteren zijn eigen animatie houdt.
 */
export function useStagger(duration = 1200) {
  const staggering = ref(true);
  onMounted(() => setTimeout(() => (staggering.value = false), duration));
  /** Vertraging per tegel; na de 12e komen de rest tegelijk. */
  const delay = (index: number) => ({ "--i": Math.min(index, 12) });
  return { staggering, delay };
}
