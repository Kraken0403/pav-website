<template>
  <main>
    <HomeHero />
    <LogoRail :items="partnerLogos" />
    <AboutBand :features="featureItems" />
    <ServicesGrid :services="serviceItems" />
    <ProjectsShowcase :projects="projectItems" />
    <TestimonialsSection :testimonials="testimonialItems" />
    <!-- <PackagesSection :plans="pricingPlans" /> -->
  </main>
</template>

<script setup lang="ts">
import { nextTick, onMounted } from 'vue'
import AboutBand from '~/components/home/AboutBand.vue'
import HomeHero from '~/components/home/HomeHero.vue'
import LogoRail from '~/components/home/LogoRail.vue'
import PackagesSection from '~/components/home/PackagesSection.vue'
import ProjectsShowcase from '~/components/home/ProjectsShowcase.vue'
import ServicesGrid from '~/components/home/ServicesGrid.vue'
import TestimonialsSection from '~/components/home/TestimonialsSection.vue'
import {
  featureItems,
  partnerLogos,
  pricingPlans,
  projectItems,
  serviceItems,
  testimonialItems
} from '~/data/homepage'

useHead({
  title: 'Pavilion Electronics',
  meta: [
    {
      name: 'description',
      content:
        'Pavilion Electronics is a high-end audio video solution provider creating private cinemas, smart homes, listening rooms, and premium commercial AV environments.'
    }
  ]
})

onMounted(async () => {
  await nextTick()
  const targets = document.querySelectorAll('[data-reveal]')

  if (!targets.length) {
    return
  }

  const { gsap } = await import('gsap')

  gsap.fromTo(
    targets,
    { opacity: 0, y: 28 },
    {
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: 0.08,
      ease: 'power3.out'
    }
  )
})
</script>
