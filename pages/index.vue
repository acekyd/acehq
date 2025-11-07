<template>
  <div>
    <!-- Hero Section -->
    <section class="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <!-- Background Pattern -->
      <div class="absolute inset-0 grid-pattern opacity-30"></div>
      
      <!-- Floating Elements -->
      <div class="absolute inset-0 overflow-hidden pointer-events-none">
        <div class="absolute top-1/4 left-1/4 w-32 h-32 bg-blue-400/20 rounded-full blur-xl float-animation"></div>
        <div class="absolute top-3/4 right-1/4 w-48 h-48 bg-purple-400/20 rounded-full blur-xl float-animation" style="animation-delay: 1s;"></div>
        <div class="absolute bottom-1/4 left-1/3 w-24 h-24 bg-cyan-400/20 rounded-full blur-xl float-animation" style="animation-delay: 2s;"></div>
      </div>
      
      <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div class="fade-in-up">
          <!-- Headline -->
          <h1 class="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 text-balance">
            Empowering Engineering Teams with 
            <span class="gradient-text">AI Workflows</span>
          </h1>
          
          <!-- Subheadline -->
          <p class="text-xl md:text-2xl text-gray-600 mb-8 max-w-4xl mx-auto text-balance">
            AceHQ brings cutting-edge AI agent implementations, developer advocacy, and community building to your organization. 
            Real-world expertise from a Staff Developer Advocate at Block.
          </p>
          
          <!-- Trust Indicators -->
          <div class="flex flex-wrap justify-center items-center gap-6 mb-12 text-sm text-gray-600">
            <div class="flex items-center gap-2">
              <UIcon name="i-heroicons-building-office-20-solid" class="w-5 h-5 text-blue-600" />
              Staff DevRel at Block
            </div>
            <div class="flex items-center gap-2">
              <UIcon name="i-heroicons-map-pin-20-solid" class="w-5 h-5 text-purple-600" />
              Amsterdam, Working Globally
            </div>
            <div class="flex items-center gap-2">
              <UIcon name="i-heroicons-microphone-20-solid" class="w-5 h-5 text-cyan-600" />
              Conference Speaker
            </div>
            <div class="flex items-center gap-2">
              <UIcon name="i-heroicons-users-20-solid" class="w-5 h-5 text-orange-600" />
              Community Builder
            </div>
          </div>
          
          <!-- CTA Buttons -->
          <div class="flex flex-col sm:flex-row justify-center gap-4 mb-16">
            <NuxtLink
              to="/contact"
              class="inline-flex items-center px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white text-lg font-semibold rounded-xl transition-colors focus-ring btn-primary-hover shadow-lg"
            >
              <UIcon name="i-heroicons-calendar-days-20-solid" class="w-5 h-5 mr-2" />
              Book a Consultation
            </NuxtLink>
            
            <NuxtLink
              to="/projects"
              class="inline-flex items-center px-8 py-4 bg-white border-2 border-blue-600 text-blue-600 text-lg font-semibold rounded-xl hover:bg-blue-50 transition-colors focus-ring"
            >
              <UIcon name="i-heroicons-rocket-launch-20-solid" class="w-5 h-5 mr-2" />
              Explore Projects
            </NuxtLink>
          </div>
        </div>
      </div>
      
      <!-- Scroll Indicator -->
      <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <UIcon name="i-heroicons-chevron-down-20-solid" class="w-6 h-6 text-gray-400" />
      </div>
    </section>

    <!-- Simple About Section -->
    <section class="py-20 bg-white">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
          Where Technology Meets Community
        </h2>
        <p class="text-xl text-gray-600 mb-8">
          AceHQ is the umbrella brand for Adewale Abati's consulting, content creation, and digital ventures. 
          From AI workflow implementations at Block to building gaming communities.
        </p>
      </div>
    </section>
  </div>
</template>

<script setup>
// SEO and meta configuration
useSeoMeta({
  title: 'AceHQ - AI Workflows & Developer Relations Expertise',
  description: 'Empowering engineering teams through AI workflows, developer relations, and community building. Staff Developer Advocate expertise from Block, based in Amsterdam.',
})
</script>
