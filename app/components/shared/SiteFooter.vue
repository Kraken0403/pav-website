<template>
  <footer class="bg-white text-[#141414]">
    <section class="relative overflow-hidden">
      <div class="relative h-[85svh] min-h-[32rem] sm:min-h-[38rem] lg:h-[100svh] lg:min-h-[42rem]">
        <img
          src="/reference/hero.jpg"
          alt="Pavilion team collaboration"
          class="absolute inset-0 h-full w-full object-cover"
        >
        <div class="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.38)_0%,rgba(0,0,0,0.16)_45%,rgba(0,0,0,0.08)_100%)]" />

        <div class="section-shell relative flex h-full items-end px-5 pb-8 sm:px-8 sm:pb-12 lg:px-10 lg:pb-14">
          <div class="max-w-[18rem] sm:max-w-full">
            <h2 class="font-display text-[2.75rem] uppercase leading-[0.95] text-white sm:text-[5rem] lg:text-[6.2rem]">
              Building The Future With Strategic Design
            </h2>
            <a
              href="#pricing"
              class="mt-6 inline-flex rounded-full bg-[var(--color-accent)] px-5 py-3 text-base font-medium text-[var(--color-accent-contrast)] transition hover:opacity-90 sm:px-7 sm:py-4 sm:text-lg"
            >
              Let&apos;s Collaborate
            </a>
          </div>
        </div>
      </div>

      <div class="border-b border-black/8">
        <div class="section-shell flex flex-col gap-5 px-5 py-6 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-10">
          <NuxtLink to="/" class="shrink-0">
            <img :src="logoImage" alt="Pavilion logo" class="h-8 w-auto sm:h-10 lg:h-12">
          </NuxtLink>

          <div class="flex flex-wrap items-center gap-3 sm:gap-5">
            <button class="relative inline-flex h-10 w-10 items-center justify-center text-[#111111] sm:h-11 sm:w-11" type="button" aria-label="Cart">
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
              class="rounded-full bg-[var(--color-accent)] px-5 py-3 text-base font-medium text-[var(--color-accent-contrast)] transition hover:opacity-90 sm:px-7 sm:py-3.5 sm:text-lg"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </div>

      <div class="section-shell px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
        <div class="grid gap-14 lg:grid-cols-[1.45fr_0.82fr_0.82fr_0.82fr] lg:gap-10">
          <div>
            <h2 class="section-title max-w-[10ch] font-medium tracking-[-0.06em] text-[#141414]">
              Listen. Watch. Experience
            </h2>

            <div class="mt-12 grid gap-10 sm:grid-cols-2">
              <div class="min-w-0">
                <h3 class="text-[1.35rem] font-medium tracking-[-0.05em] text-[#141414] sm:text-[1.8rem]">Contact</h3>
                <p class="mt-8 text-sm text-black/46 sm:text-base">Email</p>
                <a
                  href="mailto:hello@pavilionelectronics.com"
                  class="body-copy mt-2 block max-w-full text-[#141414] [overflow-wrap:anywhere]"
                >
                  hello@pavilionelectronics.com
                </a>
              </div>

              <div class="min-w-0">
                <h3 class="text-[1.35rem] font-medium tracking-[-0.05em] text-[#141414] sm:text-[1.8rem]">Our Office</h3>
                <p class="body-copy mt-8 max-w-[21rem] text-[#141414]">
                  113, Shangrila Arcade, 100 Feet Road, Nr. Shyamal Cross Road, Satellite, Ahmedabad - 380015, Gujarat, India
                </p>
              </div>
            </div>
          </div>

          <div
            v-for="column in footerColumns"
            :key="column.title"
          >
            <h3 class="text-[1.35rem] font-medium tracking-[-0.05em] text-[#141414] sm:text-[1.8rem]">
              {{ column.title }}
            </h3>
            <ul class="mt-6 space-y-3 text-base leading-7 text-black/70 lg:mt-8 lg:text-[20px] lg:leading-[1.55]">
              <li v-for="link in column.links" :key="link.label">
                <a :href="link.href" class="transition hover:text-black">
                  {{ link.label }}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div class="border-t border-black/8">
        <div class="section-shell flex flex-col gap-4 px-5 py-6 text-sm text-black/72 sm:px-8 sm:text-base lg:flex-row lg:items-center lg:justify-between lg:px-10">
          <p class="leading-6">
            &copy; Copyright 2026 | Design &amp; Developed By
            <a href="#top" class="font-medium text-black underline decoration-black/25 underline-offset-4">Pavilion Electronics</a>
            | Powered By
            <a href="#top" class="font-medium text-black underline decoration-black/25 underline-offset-4">Nuxt</a>
          </p>
        </div>
      </div>


    </section>
  </footer>
</template>

<script setup lang="ts">
import logoImage from '~/assets/images/logo.png'

const footerColumns = [
  {
    title: 'Pages',
    links: [
      { label: 'Home', href: '#top' },
      { label: 'About', href: '#about' },
      { label: 'Project', href: '#projects' },
      { label: 'Blogs', href: '#pricing' },
      { label: 'Pricing', href: '#pricing' }
    ]
  },
  {
    title: 'Inner Pages',
    links: [
      { label: 'Project Single', href: '#projects' },
      { label: 'Services Single', href: '#services' },
      { label: 'Blog Single', href: '#pricing' },
      { label: 'Pricing Single', href: '#pricing' },
      { label: 'Contact', href: '#pricing' }
    ]
  },
  {
    title: 'Utility Pages',
    links: [
      { label: 'Style Guide', href: '#top' },
      { label: 'Change Log', href: '#top' },
      { label: 'Password Protect', href: '#top' },
      { label: '404', href: '#top' }
    ]
  }
]
</script>
