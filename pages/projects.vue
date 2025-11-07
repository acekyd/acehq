<template>
  <div>
    <!-- Hero Section -->
    <section class="relative py-20 bg-gradient-to-br from-gray-50 via-white to-blue-50">
      <div class="absolute inset-0 grid-pattern opacity-20"></div>
      
      <div class="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 text-balance">
          Featured <span class="gradient-text">Projects</span>
        </h1>
        <p class="text-xl md:text-2xl text-gray-600 mb-8 text-balance">
          A diverse portfolio spanning gaming platforms, AI workflows, open source community projects, and content creation
        </p>
      </div>
    </section>

    <!-- Simple Projects List -->
    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          <!-- MyProClubs.com -->
          <div class="bg-white p-6 rounded-xl shadow-md border border-gray-200">
            <div class="flex items-center mb-4">
              <div class="bg-yellow-100 p-3 rounded-lg mr-4">
                <UIcon name="i-heroicons-trophy-20-solid" class="w-6 h-6 text-yellow-600" />
              </div>
              <div>
                <h3 class="text-lg font-semibold text-gray-900">MyProClubs.com</h3>
                <span class="text-sm text-green-600 bg-green-100 px-2 py-1 rounded">Live</span>
              </div>
            </div>
            <p class="text-gray-600 mb-4">
              Tournament hosting platform for EA FC Pro Clubs mode with brackets and team management.
            </p>
            <a 
              href="https://myproclubs.com" 
              target="_blank" 
              class="text-blue-600 hover:text-blue-700 font-medium"
            >
              Visit Project →
            </a>
          </div>

          <!-- AceKYDtv -->
          <div class="bg-white p-6 rounded-xl shadow-md border border-gray-200">
            <div class="flex items-center mb-4">
              <div class="bg-red-100 p-3 rounded-lg mr-4">
                <UIcon name="i-heroicons-video-camera-20-solid" class="w-6 h-6 text-red-600" />
              </div>
              <div>
                <h3 class="text-lg font-semibold text-gray-900">AceKYDtv</h3>
                <span class="text-sm text-blue-600 bg-blue-100 px-2 py-1 rounded">Active</span>
              </div>
            </div>
            <p class="text-gray-600 mb-4">
              Multi-platform streaming and content creation covering gaming, tech, and AI workflows.
            </p>
            <a 
              href="https://youtube.com/@aceKYDtv" 
              target="_blank" 
              class="text-blue-600 hover:text-blue-700 font-medium"
            >
              Visit Channel →
            </a>
          </div>

          <!-- MadeInNigeria.dev -->
          <div class="bg-white p-6 rounded-xl shadow-md border border-gray-200">
            <div class="flex items-center mb-4">
              <div class="bg-green-100 p-3 rounded-lg mr-4">
                <UIcon name="i-heroicons-users-20-solid" class="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h3 class="text-lg font-semibold text-gray-900">MadeInNigeria.dev</h3>
                <span class="text-sm text-green-600 bg-green-100 px-2 py-1 rounded">Active</span>
              </div>
            </div>
            <p class="text-gray-600 mb-4">
              Showcase platform for Nigerian developers and African tech talent in the global community.
            </p>
            <a 
              href="https://madeinnigeria.dev" 
              target="_blank" 
              class="text-blue-600 hover:text-blue-700 font-medium"
            >
              Visit Project →
            </a>
          </div>

          <!-- AI Agent Workflows -->
          <div class="bg-white p-6 rounded-xl shadow-md border border-gray-200">
            <div class="flex items-center mb-4">
              <div class="bg-blue-100 p-3 rounded-lg mr-4">
                <UIcon name="i-heroicons-cpu-chip-20-solid" class="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 class="text-lg font-semibold text-gray-900">AI Agent Workflows</h3>
                <span class="text-sm text-orange-600 bg-orange-100 px-2 py-1 rounded">Ongoing</span>
              </div>
            </div>
            <p class="text-gray-600 mb-4">
              Production-grade AI agent implementations, MCP servers, and automation tools for engineering teams.
            </p>
            <span class="text-gray-500">Internal R&D</span>
          </div>

          <!-- BTG -->
          <div class="bg-white p-6 rounded-xl shadow-md border border-gray-200">
            <div class="flex items-center mb-4">
              <div class="bg-purple-100 p-3 rounded-lg mr-4">
                <UIcon name="i-heroicons-puzzle-piece-20-solid" class="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <h3 class="text-lg font-semibold text-gray-900">BTG (Behind The Game)</h3>
                <span class="text-sm text-blue-600 bg-blue-100 px-2 py-1 rounded">Active</span>
              </div>
            </div>
            <p class="text-gray-600 mb-4">
              Gaming content and community brand focusing on EA FC, esports, and competitive gaming culture.
            </p>
            <span class="text-gray-500">Community Initiative</span>
          </div>

          <!-- AceHQ Community -->
          <div class="bg-white p-6 rounded-xl shadow-md border border-gray-200">
            <div class="flex items-center mb-4">
              <div class="bg-indigo-100 p-3 rounded-lg mr-4">
                <UIcon name="i-simple-icons-discord" class="w-6 h-6 text-indigo-600" />
              </div>
              <div>
                <h3 class="text-lg font-semibold text-gray-900">AceHQ Community</h3>
                <span class="text-sm text-purple-600 bg-purple-100 px-2 py-1 rounded">Growing</span>
              </div>
            </div>
            <p class="text-gray-600 mb-4">
              Discord community for developers, gamers, and creators discussing AI workflows and collaboration.
            </p>
            <a 
              href="https://discord.gg/acehq" 
              target="_blank" 
              class="text-blue-600 hover:text-blue-700 font-medium"
            >
              Join Community →
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- Contact CTA -->
    <section class="py-20 bg-blue-600 text-white">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-3xl md:text-4xl font-bold mb-6">
          Have a Project Idea?
        </h2>
        <p class="text-xl mb-8 text-blue-100">
          Whether it's AI workflows, gaming platforms, or community building, let's bring your vision to life.
        </p>
        
        <div class="flex flex-col sm:flex-row justify-center gap-4">
          <NuxtLink
            to="/contact"
            class="inline-flex items-center px-8 py-4 bg-white text-blue-600 hover:bg-gray-100 text-lg font-semibold rounded-xl transition-colors focus-ring"
          >
            <UIcon name="i-heroicons-chat-bubble-bottom-center-text-20-solid" class="w-5 h-5 mr-2" />
            Discuss Your Project
          </NuxtLink>
          
          <NuxtLink
            to="/services"
            class="inline-flex items-center px-8 py-4 bg-transparent border-2 border-white text-white hover:bg-white hover:text-blue-600 text-lg font-semibold rounded-xl transition-colors focus-ring"
          >
            View Services
            <UIcon name="i-heroicons-arrow-right-20-solid" class="w-5 h-5 ml-2" />
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
// SEO and meta configuration
useSeoMeta({
  title: 'Featured Projects - Gaming Platforms, AI Workflows & Community Building | AceHQ',
  description: 'Explore AceHQ\'s diverse portfolio including MyProClubs.com gaming platform, AceKYDtv content creation, MadeInNigeria.dev open source community, and AI workflow implementations.',
})
</script>
