<template>
  <header class="relative z-40 bg-white">
    <div class="section-shell px-4 sm:px-8 lg:px-10">
      <div class="flex items-center justify-between gap-4 py-4 lg:gap-6 lg:py-4">
        <NuxtLink to="/" class="shrink-0">
          <img :src="logoImage" alt="Pavilion logo" class="h-8 w-auto sm:h-10 lg:h-12">
        </NuxtLink>

        <nav class="hidden items-center gap-3 text-[1.05rem] text-black/68 lg:flex">
          <a href="#top" class="rounded-full bg-[#111111] px-9 py-3.5 text-white">Home</a>
          <a href="#about" class="px-6 py-3 transition hover:text-black">About</a>
          <a href="#projects" class="px-6 py-3 transition hover:text-black">Project</a>
          <a href="#pricing" class="flex items-center gap-2 px-6 py-3 transition hover:text-black">
            <span>Pages</span>
            <span class="text-sm">+</span>
          </a>
          <a href="#pricing" class="px-6 py-3 transition hover:text-black">Pricing</a>
        </nav>

        <div class="flex items-center gap-3 sm:gap-4 lg:gap-5">
          <button class="relative hidden h-11 w-11 items-center justify-center text-[#111111] lg:inline-flex" type="button" aria-label="Cart">
            <svg viewBox="0 0 24 24" class="h-7 w-7 fill-none stroke-current" stroke-width="1.9">
              <path d="M3 4h2l2.2 10.2a1 1 0 0 0 1 .8h8.9a1 1 0 0 0 1-.8L20 7H7" />
              <circle cx="10" cy="19" r="1.5" />
              <circle cx="18" cy="19" r="1.5" />
            </svg>
            <span class="absolute right-0 top-0 flex h-[1.15rem] w-[1.15rem] items-center justify-center rounded-full bg-[var(--color-accent)] text-[10px] font-semibold text-[var(--color-accent-contrast)]">
              0
            </span>
          </button>

          <a
            href="#pricing"
            class="rounded-full bg-[var(--color-accent)] px-4 py-2.5 text-sm font-medium text-[var(--color-accent-contrast)] transition hover:opacity-90 sm:px-6 sm:py-3 sm:text-base lg:px-7 lg:py-3.5 lg:text-lg"
          >
            Get in Touch
          </a>
        </div>
      </div>

      <nav class="no-scrollbar -mx-1 flex gap-2 overflow-x-auto pb-4 lg:hidden">
        <a href="#top" class="shrink-0 rounded-full bg-[#111111] px-4 py-2 text-sm font-medium text-white">Home</a>
        <a href="#about" class="shrink-0 rounded-full border border-black/10 px-4 py-2 text-sm text-black/68 transition hover:text-black">About</a>
        <a href="#projects" class="shrink-0 rounded-full border border-black/10 px-4 py-2 text-sm text-black/68 transition hover:text-black">Projects</a>
        <a href="#services" class="shrink-0 rounded-full border border-black/10 px-4 py-2 text-sm text-black/68 transition hover:text-black">Services</a>
        <a href="#pricing" class="shrink-0 rounded-full border border-black/10 px-4 py-2 text-sm text-black/68 transition hover:text-black">Contact</a>
      </nav>
    </div>
  </header>
</template>

<script setup lang="ts">
import logoImage from '~/assets/images/logo.png'
</script>
