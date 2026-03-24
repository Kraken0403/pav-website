<template>
  <div class="min-h-screen bg-[#ffffff] text-[#141414]">
    <SharedSiteHeader />
    <slot />
    <SharedSiteFooter />
  </div>
</template>

<script setup lang="ts">
import SharedSiteFooter from '~/components/shared/SiteFooter.vue'
import SharedSiteHeader from '~/components/shared/SiteHeader.vue'
</script>
