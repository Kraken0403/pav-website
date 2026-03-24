<template>
  <section id="projects" class="section-shell overflow-hidden px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
    <div class="grid gap-10 lg:grid-cols-[minmax(0,1.08fr)_minmax(19rem,0.76fr)] lg:items-start">
      <div>
        <h2
          class="section-title font-display reveal-up uppercase text-[#141414]"
          data-reveal
        >
          Recent Installations Across Luxury Residences And Performance-Led Workspaces
        </h2>
      </div>

      <div class="reveal-up flex flex-col items-start gap-6 lg:justify-self-end lg:pt-5" data-reveal>
        <p class="body-copy max-w-[28rem] text-black/60">
          Each project is planned around room behavior, user habits, and the visual language of the space so the final
          system feels composed, effortless, and built to last.
        </p>

        <div class="flex items-center gap-3">
          <button
            type="button"
            class="flex h-12 w-12 items-center justify-center rounded-full border transition sm:h-14 sm:w-14"
            :class="canScrollPrev ? 'border-black/14 bg-white text-black hover:bg-black hover:text-white' : 'border-black/10 bg-transparent text-black/24'"
            :disabled="!canScrollPrev"
            aria-label="Scroll to previous project"
            @click="scrollToSlide(-1)"
          >
            <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M15 18L9 12L15 6" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9" />
            </svg>
          </button>

          <button
            type="button"
            class="flex h-12 w-12 items-center justify-center rounded-full border transition sm:h-14 sm:w-14"
            :class="canScrollNext ? 'border-black bg-black text-white hover:bg-[#2b2b2b]' : 'border-black/10 bg-black/12 text-white/42'"
            :disabled="!canScrollNext"
            aria-label="Scroll to next project"
            @click="scrollToSlide(1)"
          >
            <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M9 18L15 12L9 6" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9" />
            </svg>
          </button>
        </div>
      </div>
    </div>

    <div class="mt-14 sm:mt-16">
      <div
        ref="slider"
        class="project-slider no-scrollbar flex cursor-pointer snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-4 sm:gap-7"
      >
        <article
          v-for="project in projects"
          :key="project.id"
          class="group reveal-up flex w-[86vw] max-w-[21.5rem] shrink-0 snap-start flex-col sm:w-[21.5rem] lg:w-[21rem] xl:w-[21.5rem]"
          data-reveal
        >
          <div class="overflow-hidden rounded-[0.9rem] bg-[#111111]">
            <HomeAvSceneArtwork
              :scene="project.scene"
              class="h-[25rem] w-full transition duration-700 group-hover:scale-[1.03] sm:h-[28rem] lg:h-[29rem] xl:h-[30rem]"
            />
          </div>

          <div class="mt-5 flex items-start gap-4 text-[#141414] sm:gap-5">
            <span class="min-w-[2.75rem] text-[1.2rem] leading-none tracking-[-0.06em] text-black/44 sm:text-[1.2rem]">
              {{ project.id }}
            </span>

            <div class="min-w-0">
              <div class="flex flex-wrap gap-2">
                <span class="rounded-full bg-[#111111] px-3 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-white">
                  {{ project.category }}
                </span>
                <span class="max-w-full rounded-full border border-black/10 bg-[#f3ede6] px-3 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-black/58 [overflow-wrap:anywhere]">
                  {{ project.location }}
                </span>
              </div>
              <p class="mt-2 text-[1.55rem] leading-[1.2] sm:text-[1.7rem]">
                {{ project.title }}
              </p>
              <p class="mt-3 text-sm leading-6 text-black/62">
                {{ project.summary }}
              </p>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, useTemplateRef } from 'vue'
import type { ProjectItem } from '~/data/homepage'

defineProps<{
  projects: ProjectItem[]
}>()

const slider = useTemplateRef<HTMLDivElement>('slider')
const canScrollPrev = ref(false)
const canScrollNext = ref(false)
const slideStep = ref(0)

let resizeObserver: ResizeObserver | null = null
let frameId = 0

const updateSliderState = () => {
  const sliderElement = slider.value

  if (!sliderElement) {
    canScrollPrev.value = false
    canScrollNext.value = false
    slideStep.value = 0
    return
  }

  const slideElements = Array.from(sliderElement.children) as HTMLElement[]

  if (!slideElements.length) {
    canScrollPrev.value = false
    canScrollNext.value = false
    slideStep.value = 0
    return
  }

  if (slideElements.length > 1) {
    slideStep.value = slideElements[1].offsetLeft - slideElements[0].offsetLeft
  } else {
    slideStep.value = slideElements[0].clientWidth
  }

  const maxScrollLeft = sliderElement.scrollWidth - sliderElement.clientWidth
  canScrollPrev.value = sliderElement.scrollLeft > 8
  canScrollNext.value = sliderElement.scrollLeft < maxScrollLeft - 8
}

const queueSliderStateUpdate = () => {
  if (frameId) {
    return
  }

  frameId = window.requestAnimationFrame(() => {
    frameId = 0
    updateSliderState()
  })
}

const scrollToSlide = (direction: -1 | 1) => {
  const sliderElement = slider.value

  if (!sliderElement) {
    return
  }

  sliderElement.scrollBy({
    left: direction * (slideStep.value || (sliderElement.clientWidth * 0.82)),
    behavior: 'smooth',
  })
}

onMounted(async () => {
  await nextTick()
  updateSliderState()

  slider.value?.addEventListener('scroll', queueSliderStateUpdate, { passive: true })
  window.addEventListener('resize', queueSliderStateUpdate)

  if (window.ResizeObserver) {
    resizeObserver = new ResizeObserver(queueSliderStateUpdate)

    if (slider.value) {
      resizeObserver.observe(slider.value)
    }
  }
})

onBeforeUnmount(() => {
  if (frameId) {
    window.cancelAnimationFrame(frameId)
  }

  slider.value?.removeEventListener('scroll', queueSliderStateUpdate)
  window.removeEventListener('resize', queueSliderStateUpdate)
  resizeObserver?.disconnect()
})
</script>
