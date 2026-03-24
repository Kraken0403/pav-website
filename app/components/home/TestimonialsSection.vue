<template>
  <section class="py-24 sm:py-28 lg:py-32 bg-[#f9f9f9]">
    <div class="section-shell px-5 sm:px-8 lg:px-10">
      <div class="mx-auto max-w-3xl text-center">
        <h2
          class="section-title font-display reveal-up uppercase text-[#141414]"
          data-reveal
        >
          What Clients Notice After The System Goes Live
        </h2>
      </div>

      <div class="mx-auto mt-14 grid max-w-[66rem] gap-6 lg:mt-20 lg:grid-cols-2 lg:items-start lg:gap-7">
        <div class="flex flex-col gap-6 lg:gap-7">
          <article
            v-for="testimonial in leftColumn"
            :key="testimonial.quote"
            class="reveal-up flex min-h-[20rem] flex-col justify-between bg-white px-6 py-6 sm:min-h-[24rem] sm:px-10 sm:py-10 lg:min-h-[26rem]"
            data-reveal
          >
            <div class="flex items-center gap-4">
              <div
                class="flex h-14 w-14 items-center justify-center rounded-full text-sm font-semibold uppercase tracking-[0.16em]"
                :style="{ background: testimonial.avatarBackground, color: testimonial.avatarColor }"
              >
                {{ getInitials(testimonial.name) }}
              </div>

              <div class="min-w-0">
                <p class="text-[1.05rem] font-semibold leading-none tracking-[-0.04em] text-[#141414] sm:text-[1.15rem]">
                  {{ testimonial.name }}
                </p>
                <p class="mt-2 text-sm leading-5 text-black/58 sm:text-[1rem]">
                  {{ testimonial.role }}
                </p>
              </div>
            </div>

            <p class="mt-10 text-[1.45rem] leading-[1.12] text-[#141414] sm:mt-12 sm:text-[1.6rem] lg:text-[1.8rem]">
              "{{ testimonial.quote }}"
            </p>
          </article>
        </div>

        <div class="flex flex-col gap-6 lg:gap-7 lg:pt-[6.5rem]">
          <article
            v-for="testimonial in rightColumn"
            :key="testimonial.quote"
            class="reveal-up flex min-h-[20rem] flex-col justify-between bg-white px-6 py-6 sm:min-h-[24rem] sm:px-10 sm:py-10 lg:min-h-[26rem]"
            data-reveal
          >
            <div class="flex items-center gap-4">
              <div
                class="flex h-14 w-14 items-center justify-center rounded-full text-sm font-semibold uppercase tracking-[0.16em]"
                :style="{ background: testimonial.avatarBackground, color: testimonial.avatarColor }"
              >
                {{ getInitials(testimonial.name) }}
              </div>

              <div class="min-w-0">
                <p class="text-[1.05rem] font-semibold leading-none tracking-[-0.04em] text-[#141414] sm:text-[1.15rem]">
                  {{ testimonial.name }}
                </p>
                <p class="mt-2 text-sm leading-5 text-black/58 sm:text-[1rem]">
                  {{ testimonial.role }}
                </p>
              </div>
            </div>

            <p class="mt-10 text-[1.45rem] leading-[1.12] text-[#141414] sm:mt-12 sm:text-[1.6rem] lg:text-[1.8rem]">
              "{{ testimonial.quote }}"
            </p>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { TestimonialItem } from '~/data/homepage'

const props = defineProps<{
  testimonials: TestimonialItem[]
}>()

const leftColumn = computed(() => props.testimonials.slice(0, 2))
const rightColumn = computed(() => props.testimonials.slice(2))

const getInitials = (name: string) =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map(part => part[0])
    .join('')
</script>
