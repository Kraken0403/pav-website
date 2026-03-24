<template>
  <section id="services" class="bg-[#f9f9f9] py-20 sm:py-24">
    <div class="section-shell px-5 sm:px-8 lg:px-10">
      <div class="mx-auto max-w-4xl text-center">
        <h2
          class="section-title font-display reveal-up uppercase text-[#141414]"
          data-reveal
        >
          Signature Audio Video Systems For Cinemas, Listening Rooms, And Smart Spaces
        </h2>
      </div>

      <div class="mt-12 space-y-4">
        <article
          v-for="(service, index) in services"
          :key="service.title"
          class="reveal-up overflow-hidden rounded-[1.9rem] border border-black/8 px-4 transition-[background-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-6 lg:px-[30px]"
          :class="
            activeIndex === index
              ? 'bg-[var(--color-accent)] shadow-[0_24px_50px_rgba(255,115,0,0.22)]'
              : 'bg-white'
          "
          data-reveal
        >
          <button
            type="button"
            class="w-full py-6 text-left sm:py-8"
            :aria-expanded="activeIndex === index"
            :aria-controls="`service-panel-${index}`"
            @click="toggleItem(index)"
          >
            <div class="grid gap-5 sm:grid-cols-[1fr_auto] sm:items-start">
              <div class="min-w-0">
                <div class="flex items-start gap-4 sm:gap-6">
                  <span class="pt-1 text-xs font-semibold uppercase tracking-[0.26em] text-black/35 sm:text-sm">
                    {{ formatIndex(index) }}
                  </span>

                  <div class="min-w-0">
                    <h3 class="text-[1.45rem] font-medium leading-[0.98] text-[#141414] sm:text-[28px] lg:text-[32px]">
                      {{ service.title }}
                    </h3>
                    <p class="body-copy mt-4 max-w-3xl text-black/62">
                      {{ service.description }}
                    </p>
                  </div>
                </div>
              </div>

              <span
                class="flex h-12 w-12 items-center justify-center rounded-full transition-colors duration-300"
                :class="
                  activeIndex === index
                    ? 'border border-black/18 text-[#141414]'
                    : 'bg-black text-white'
                "
              >
                <svg
                  class="h-4 w-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  :class="activeIndex === index ? 'rotate-45' : 'rotate-0'"
                  viewBox="0 0 20 20"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M10 4V16M4 10H16"
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-width="1.8"
                  />
                </svg>
              </span>
            </div>
          </button>

          <HomeSmoothAccordionPanel :open="activeIndex === index">
            <div :id="`service-panel-${index}`" class="pb-6 sm:pb-8">
              <div class="grid gap-6 rounded-[1.7rem] bg-white/22 p-4 sm:p-6 lg:grid-cols-[minmax(18rem,0.88fr)_minmax(0,1.12fr)] lg:gap-8 lg:p-8">
                <div class="overflow-hidden rounded-[1.3rem] bg-black/8">
                  <HomeAvSceneArtwork
                    :scene="service.scene"
                    class="h-[16rem] w-full sm:h-[20rem] lg:h-full lg:min-h-[19rem]"
                  />
                </div>

                <div class="flex flex-col justify-between">
                  <p class="body-copy max-w-[35rem] text-black/70">
                    {{ service.detail }}
                  </p>

                  <ul class="mt-6 flex flex-wrap gap-3">
                    <li
                      v-for="highlight in service.highlights"
                      :key="highlight"
                      class="rounded-full border border-black/10 bg-black px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white sm:text-[0.8rem]"
                    >
                      {{ highlight }}
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </HomeSmoothAccordionPanel>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { ServiceItem } from '~/data/homepage'

defineProps<{
  services: ServiceItem[]
}>()

const activeIndex = ref(0)

const toggleItem = (index: number) => {
  activeIndex.value = activeIndex.value === index ? -1 : index
}

const formatIndex = (index: number) => String(index + 1).padStart(2, '0')
</script>
