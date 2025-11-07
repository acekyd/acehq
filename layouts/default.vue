<template>
  <div class="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
    <!-- Navigation -->
    <AppNavbar />
    
    <!-- Main Content -->
    <main>
      <slot />
    </main>
    
    <!-- Footer -->
    <AppFooter />
    
    <!-- Back to top button -->
    <button
      v-show="showBackToTop"
      @click="scrollToTop"
      class="fixed bottom-8 right-8 z-50 p-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg transition-all duration-300 focus-ring"
      aria-label="Back to top"
    >
      <Icon name="heroicons:arrow-up-20-solid" class="w-5 h-5" />
    </button>
  </div>
</template>

<script setup>
import { useWindowScroll } from '@vueuse/core'

// Handle back to top functionality
const { y } = useWindowScroll()
const showBackToTop = computed(() => y.value > 400)

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

// SEO and meta management
useHead({
  htmlAttrs: {
    lang: 'en'
  },
  meta: [
    {
      name: 'theme-color',
      content: () => {
        const colorMode = useColorMode()
        return colorMode.value === 'dark' ? '#111827' : '#ffffff'
      }
    }
  ]
})
</script>
