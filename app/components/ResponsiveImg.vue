<script lang="ts" setup>
// <picture> met AVIF en WebP als terugval, in meerdere breedtes.
// Overige attributen (class, alt, loading, ...) gaan naar de <img>.
defineOptions({ inheritAttrs: false });

const props = defineProps<{ name: string; sizes: string }>();
const img = computed(() => image(props.name));
</script>

<template>
  <picture class="contents">
    <source type="image/avif" :srcset="img.srcset('avif')" :sizes="sizes" />
    <img
      v-bind="$attrs"
      :src="img.src('webp')"
      :srcset="img.srcset('webp')"
      :sizes="sizes"
      :width="img.width"
      :height="img.height"
      decoding="async"
    />
  </picture>
</template>
