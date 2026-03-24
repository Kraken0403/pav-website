<template>
  <section class="section-wrapper">
    <div class="overflow-hidden bg-[#000] px-5 py-5 sm:px-7">
      <div class="logo-marquee">
        <div class="logo-track items-center gap-4 sm:gap-5">
          <div
            v-for="item in duplicated"
            :key="item.uid"
            class="inline-flex h-16 min-w-max items-center justify-center rounded-[1.35rem] border border-white/10 bg-white/[0.04] px-7 sm:h-[4.4rem] sm:px-8"
          >
            <HomeBrandLogo
              :brand="item.id"
              :title="item.name"
              class="h-5 w-auto text-white/90 sm:h-6"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { PartnerLogo } from '~/data/homepage'

const props = defineProps<{
  items: PartnerLogo[]
}>()

const duplicated = computed(() =>
  [...props.items, ...props.items].map((item, index) => ({
    ...item,
    uid: `${item.id}-${index}`
  }))
)
</script>
