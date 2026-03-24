<template>
  <div
    class="accordion-motion grid overflow-hidden transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
    :class="open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'"
    :aria-hidden="!open"
  >
    <div class="min-h-0 overflow-hidden">
      <div
        class="accordion-motion transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
        :class="open ? 'translate-y-0' : '-translate-y-2'"
      >
        <slot />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  open: boolean
}>()
</script>
