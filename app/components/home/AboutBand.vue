<template>
  <section id="about" class="section-shell bg-[#ffffff] px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
    <div class="space-y-16 sm:space-y-20 lg:space-y-24">
      <div class="max-w-[58rem]">
        <h2
          class="section-title font-display reveal-up uppercase text-[#141414]"
          data-reveal
        >
          We Design Audio Video Environments That Feel Architecturally Calm, Technically Precise, And Effortless To Use.
        </h2>
      </div>

      <div class="reveal-up flex justify-end" data-reveal>
        <div class="w-full lg:w-[58.8%]">
          <div class="overflow-hidden">
            <img
              src="/reference/about-top.webp"
              alt="Premium interior lounge"
              class="h-[22rem] w-full object-cover sm:h-[28rem] lg:h-[31rem]"
            >
          </div>
        </div>
      </div>

      <div class="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
        <div class="reveal-up overflow-hidden" data-reveal>
          <img
            src="/reference/about-side.webp"
            alt="Project collaboration"
            class="h-[24rem] w-full object-cover sm:h-[30rem] lg:h-[35rem]"
          >
        </div>

        <div class="reveal-up flex flex-col justify-start" data-reveal>
          <div
            v-for="(feature, index) in features"
            :key="feature.title"
            class="border-b border-black/10"
          >
            <button
              type="button"
              class="flex w-full items-start gap-6 py-7 text-left sm:gap-8 sm:py-8"
              :aria-expanded="activeIndex === index"
              :aria-controls="`about-panel-${index}`"
              @click="toggleItem(index)"
            >
              <span class="min-w-0 flex-1">
              <span class="block text-[1.55rem] leading-[1.08] text-[#141414] sm:text-[2.35rem]">
                  {{ feature.title }}
                </span>
              </span>

              <span
                class="mt-1 flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-lg transition-colors duration-300"
                :class="
                  activeIndex === index
                    ? 'border border-black/20 text-[#141414]'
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
            </button>

            <HomeSmoothAccordionPanel :open="activeIndex === index">
              <div :id="`about-panel-${index}`" class="pb-7 pr-0 sm:pb-8 sm:pr-10 lg:pr-20">
                <p class="body-copy max-w-[35rem] text-black/62">
                  {{ feature.description }}
                </p>
              </div>
            </HomeSmoothAccordionPanel>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { FeatureItem } from '~/data/homepage'

defineProps<{
  features: FeatureItem[]
}>()

const activeIndex = ref(0)

const toggleItem = (index: number) => {
  activeIndex.value = activeIndex.value === index ? -1 : index
}
</script>
