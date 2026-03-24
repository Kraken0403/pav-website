<template>
  <section id="pricing" class="section-shell py-20 sm:py-24">
    <div class="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
      <div>
        <h2
          class="section-title font-display reveal-up max-w-md uppercase text-[#141414]"
          data-reveal
        >
          Pricing That Matches Your Goals and Budget
        </h2>
      </div>

      <div class="reveal-up flex items-start justify-between gap-6" data-reveal>
        <p class="body-copy max-w-md text-black/62">
          Scope-based plans designed to fit your room type, equipment tier, automation depth, and long-term support requirements.
        </p>
        <div class="flex gap-2">
          <span class="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 text-black/38" aria-hidden="true">
            <svg class="h-4 w-4" viewBox="0 0 20 20" fill="none">
              <path d="M12.5 5L7.5 10L12.5 15" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" />
            </svg>
          </span>
          <span class="flex h-10 w-10 items-center justify-center rounded-full bg-black text-white" aria-hidden="true">
            <svg class="h-4 w-4" viewBox="0 0 20 20" fill="none">
              <path d="M7.5 5L12.5 10L7.5 15" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" />
            </svg>
          </span>
        </div>
      </div>
    </div>

    <div class="no-scrollbar mt-12 flex snap-x gap-5 overflow-x-auto pb-2">
      <article
        v-for="(plan, index) in plans"
        :key="plan.name"
        class="reveal-up min-w-[19rem] snap-start overflow-hidden rounded-[1.9rem] bg-white shadow-[0_18px_40px_rgba(0,0,0,0.08)] sm:min-w-[25rem] lg:min-w-[32rem]"
        data-reveal
      >
        <div class="grid min-h-[32rem] grid-cols-[1.05fr_0.95fr]">
          <div class="relative flex flex-col justify-between px-6 py-7 sm:px-8">
            <div>
              <p class="text-xs uppercase tracking-[0.2em] text-black/45">Featuring all core components in</p>
              <ul class="mt-6 space-y-3">
                <li
                  v-for="feature in plan.features"
                  :key="feature"
                  class="flex items-start gap-3 text-sm leading-6 text-[#141414]"
                >
                  <span class="mt-1.5 h-2.5 w-2.5 rounded-full bg-black" />
                  <span>{{ feature }}</span>
                </li>
              </ul>
            </div>

            <img
              src="/reference/phone.png"
              alt="Phone mockup"
              class="pointer-events-none absolute bottom-0 left-[46%] w-[58%] -translate-x-1/2 translate-y-[12%] rotate-[12deg] drop-shadow-[0_25px_30px_rgba(0,0,0,0.22)]"
            >
          </div>

          <div
            class="flex flex-col justify-between px-6 py-7 sm:px-8"
            :class="index === 0 ? 'bg-[var(--color-accent)] text-[var(--color-accent-contrast)]' : index === 1 ? 'bg-[#f4ede5] text-black' : 'bg-[#141414] text-white'"
          >
            <div>
              <h3 class="text-3xl leading-tight">{{ plan.name }}</h3>
              <p class="mt-6 text-xs uppercase tracking-[0.2em]" :class="index === 2 ? 'text-white/52' : 'text-black/45'">
                {{ plan.subtitle }}
              </p>
              <p class="mt-3 text-5xl font-semibold tracking-[-0.05em]">{{ plan.startingAt }}</p>
              <p class="body-copy mt-5" :class="index === 2 ? 'text-white/72' : 'text-black/68'">
                {{ plan.description }}
              </p>
            </div>

            <a
              href="mailto:hello@pavilionelectronics.com"
              class="inline-flex rounded-full border px-4 py-3 text-xs font-semibold uppercase tracking-[0.18em] transition"
              :class="index === 2 ? 'border-white/18 text-white hover:bg-white/8' : 'border-black/12 text-black hover:bg-black/4'"
            >
              Get Started
            </a>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { PricingPlan } from '~/data/homepage'

defineProps<{
  plans: PricingPlan[]
}>()
</script>
