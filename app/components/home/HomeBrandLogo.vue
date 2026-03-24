<template>
  <svg
    v-if="brand === 'jbl-synthesis'"
    v-bind="attrs"
    viewBox="0 0 272 44"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    :aria-label="label"
  >
    <rect x="0" y="4" width="36" height="36" rx="6" fill="var(--color-accent)" />
    <text
      x="18"
      y="28"
      text-anchor="middle"
      fill="#111111"
      font-family="Inter Tight, Segoe UI, sans-serif"
      font-size="13"
      font-weight="800"
      letter-spacing="0.08em"
    >
      JBL
    </text>
    <text
      x="56"
      y="27"
      fill="currentColor"
      font-family="Inter Tight, Segoe UI, sans-serif"
      font-size="14"
      font-weight="700"
      letter-spacing="0.22em"
    >
      SYNTHESIS
    </text>
  </svg>

  <svg
    v-else-if="brand === 'sony'"
    v-bind="attrs"
    viewBox="0 0 146 44"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    :aria-label="label"
  >
    <text
      x="0"
      y="30"
      fill="currentColor"
      font-family="Georgia, Times New Roman, serif"
      font-size="28"
      font-weight="700"
      letter-spacing="0.06em"
    >
      SONY
    </text>
  </svg>

  <svg
    v-else-if="brand === 'denon'"
    v-bind="attrs"
    viewBox="0 0 180 44"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    :aria-label="label"
  >
    <rect x="0" y="8" width="180" height="2" fill="currentColor" fill-opacity="0.24" />
    <text
      x="0"
      y="31"
      fill="currentColor"
      font-family="Inter Tight, Segoe UI, sans-serif"
      font-size="24"
      font-weight="800"
      letter-spacing="0.22em"
    >
      DENON
    </text>
  </svg>

  <svg
    v-else-if="brand === 'kef'"
    v-bind="attrs"
    viewBox="0 0 120 44"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    :aria-label="label"
  >
    <circle cx="10" cy="15" r="5" fill="var(--color-accent)" />
    <circle cx="24" cy="15" r="5" fill="currentColor" />
    <circle cx="38" cy="15" r="5" fill="currentColor" fill-opacity="0.55" />
    <text
      x="0"
      y="36"
      fill="currentColor"
      font-family="Inter Tight, Segoe UI, sans-serif"
      font-size="24"
      font-weight="800"
      letter-spacing="0.12em"
    >
      KEF
    </text>
  </svg>

  <svg
    v-else-if="brand === 'bowers-wilkins'"
    v-bind="attrs"
    viewBox="0 0 286 44"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    :aria-label="label"
  >
    <circle cx="15" cy="22" r="12" stroke="currentColor" stroke-width="1.6" />
    <path d="M10 22H20" stroke="var(--color-accent)" stroke-width="2.2" stroke-linecap="round" />
    <text
      x="38"
      y="27"
      fill="currentColor"
      font-family="Inter Tight, Segoe UI, sans-serif"
      font-size="15"
      font-weight="600"
      letter-spacing="0.08em"
    >
      BOWERS &amp; WILKINS
    </text>
  </svg>

  <svg
    v-else-if="brand === 'epson'"
    v-bind="attrs"
    viewBox="0 0 154 44"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    :aria-label="label"
  >
    <path d="M8 12L22 6L18 16L8 12Z" fill="var(--color-accent)" />
    <text
      x="0"
      y="31"
      fill="currentColor"
      font-family="Inter Tight, Segoe UI, sans-serif"
      font-size="24"
      font-style="italic"
      font-weight="700"
      letter-spacing="0.08em"
    >
      EPSON
    </text>
  </svg>

  <svg
    v-else-if="brand === 'control4'"
    v-bind="attrs"
    viewBox="0 0 196 44"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    :aria-label="label"
  >
    <rect x="0" y="8" width="11" height="11" rx="2" fill="var(--color-accent)" />
    <rect x="14" y="8" width="11" height="11" rx="2" fill="currentColor" />
    <rect x="0" y="22" width="11" height="11" rx="2" fill="currentColor" fill-opacity="0.45" />
    <rect x="14" y="22" width="11" height="11" rx="2" fill="currentColor" />
    <text
      x="40"
      y="30"
      fill="currentColor"
      font-family="Inter Tight, Segoe UI, sans-serif"
      font-size="22"
      font-weight="700"
      letter-spacing="0.08em"
    >
      Control4
    </text>
  </svg>

  <svg
    v-else-if="brand === 'marantz'"
    v-bind="attrs"
    viewBox="0 0 186 44"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    :aria-label="label"
  >
    <path d="M0 22C12 10 25 8 40 8H58C73 8 86 10 98 22" stroke="var(--color-accent)" stroke-width="2.2" stroke-linecap="round" />
    <text
      x="0"
      y="34"
      fill="currentColor"
      font-family="Inter Tight, Segoe UI, sans-serif"
      font-size="22"
      font-weight="600"
      letter-spacing="0.16em"
    >
      marantz
    </text>
  </svg>

  <svg
    v-else
    v-bind="attrs"
    viewBox="0 0 180 44"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    :aria-label="label"
  >
    <text
      x="0"
      y="28"
      fill="currentColor"
      font-family="Inter Tight, Segoe UI, sans-serif"
      font-size="20"
      font-weight="700"
      letter-spacing="0.08em"
    >
      {{ label }}
    </text>
  </svg>
</template>

<script setup lang="ts">
import { computed, useAttrs } from 'vue'

defineOptions({
  inheritAttrs: false
})

const props = defineProps<{
  brand: string
  title?: string
}>()

const attrs = useAttrs()

const label = computed(() => props.title ?? props.brand)
</script>
