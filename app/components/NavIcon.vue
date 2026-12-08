<script lang="ts" setup>
import type { NavItem } from "~/data/nav";

defineProps<{ item: NavItem; size: string }>();
</script>

<template>
  <!-- Logo-icoon als masker, zodat het de tekstkleur volgt (wit, grijs of blauw). -->
  <span v-if="item.logo" class="logo-mask block" :class="size" aria-hidden="true" />
  <svg
    v-else
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    :stroke-width="item.strokeWidth"
    stroke="currentColor"
    :class="size"
    aria-hidden="true"
  >
    <path
      v-for="path in item.paths"
      :key="path.d"
      stroke-linecap="round"
      :stroke-linejoin="path.linejoin ? 'round' : undefined"
      :d="path.d"
    />
  </svg>
</template>
