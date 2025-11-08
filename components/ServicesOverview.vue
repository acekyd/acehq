<template>
  <section class="py-20 bg-gray-50 dark:bg-gray-900">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Professional Services
        </h2>
        <p class="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Comprehensive solutions for AI adoption, developer relations, and community building
        </p>
      </div>
      
      <!-- Services Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <!-- AI Workflow Consulting -->
        <div class="group card-hover bg-white dark:bg-gray-800 p-8 rounded-xl shadow-md border border-gray-200 dark:border-gray-700">
          <div class="mb-6">
            <div class="inline-flex p-3 bg-blue-100 dark:bg-blue-900/30 rounded-xl group-hover:bg-blue-200 dark:group-hover:bg-blue-800/40 transition-colors">
              <UIcon name="i-heroicons-cpu-chip-20-solid" class="w-8 h-8 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
          
          <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            AI Workflow Consulting
          </h3>
          <p class="text-gray-600 dark:text-gray-400 mb-6">
            Strategic AI agent implementation, MCP server setup, and automation workflows to accelerate your development team's productivity.
          </p>
          
          <ul class="space-y-2 mb-6 text-sm text-gray-600 dark:text-gray-400">
            <li class="flex items-center">
              <UIcon name="i-heroicons-check-circle-20-solid" class="w-4 h-4 text-green-500 mr-2" />
              MCP Server Implementation
            </li>
            <li class="flex items-center">
              <UIcon name="i-heroicons-check-circle-20-solid" class="w-4 h-4 text-green-500 mr-2" />
              AI Agent Strategy
            </li>
            <li class="flex items-center">
              <UIcon name="i-heroicons-check-circle-20-solid" class="w-4 h-4 text-green-500 mr-2" />
              Developer Velocity Optimization
            </li>
          </ul>
          
          <NuxtLink
            to="/services#ai-consulting"
            class="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium transition-colors"
          >
            Learn More
            <UIcon name="i-heroicons-arrow-right-20-solid" class="w-4 h-4 ml-1" />
          </NuxtLink>
        </div>
        
        <!-- Developer Relations -->
        <div class="group card-hover bg-white dark:bg-gray-800 p-8 rounded-xl shadow-md border border-gray-200 dark:border-gray-700">
          <div class="mb-6">
            <div class="inline-flex p-3 bg-purple-100 dark:bg-purple-900/30 rounded-xl group-hover:bg-purple-200 dark:group-hover:bg-purple-800/40 transition-colors">
              <UIcon name="i-heroicons-user-group-20-solid" class="w-8 h-8 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
          
          <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            Developer Relations
          </h3>
          <p class="text-gray-600 dark:text-gray-400 mb-6">
            DevRel strategy development, community building frameworks, and developer advocacy programs based on Staff-level experience.
          </p>
          
          <ul class="space-y-2 mb-6 text-sm text-gray-600 dark:text-gray-400">
            <li class="flex items-center">
              <UIcon name="i-heroicons-check-circle-20-solid" class="w-4 h-4 text-green-500 mr-2" />
              DevRel Strategy & Roadmaps
            </li>
            <li class="flex items-center">
              <UIcon name="i-heroicons-check-circle-20-solid" class="w-4 h-4 text-green-500 mr-2" />
              Developer Community Building
            </li>
            <li class="flex items-center">
              <UIcon name="i-heroicons-check-circle-20-solid" class="w-4 h-4 text-green-500 mr-2" />
              Conference Speaking & Training
            </li>
          </ul>
          
          <NuxtLink
            to="/services#devrel"
            class="inline-flex items-center text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 font-medium transition-colors"
          >
            Learn More
            <UIcon name="i-heroicons-arrow-right-20-solid" class="w-4 h-4 ml-1" />
          </NuxtLink>
        </div>
        
        <!-- Community Building -->
        <div class="group card-hover bg-white dark:bg-gray-800 p-8 rounded-xl shadow-md border border-gray-200 dark:border-gray-700">
          <div class="mb-6">
            <div class="inline-flex p-3 bg-green-100 dark:bg-green-900/30 rounded-xl group-hover:bg-green-200 dark:group-hover:bg-green-800/40 transition-colors">
              <UIcon name="i-heroicons-users-20-solid" class="w-8 h-8 text-green-600 dark:text-green-400" />
            </div>
          </div>
          
          <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            Community Building
          </h3>
          <p class="text-gray-600 dark:text-gray-400 mb-6">
            Discord server setup, community engagement strategies, event planning, and sustainable community growth frameworks.
          </p>
          
          <ul class="space-y-2 mb-6 text-sm text-gray-600 dark:text-gray-400">
            <li class="flex items-center">
              <UIcon name="i-heroicons-check-circle-20-solid" class="w-4 h-4 text-green-500 mr-2" />
              Discord Server Management
            </li>
            <li class="flex items-center">
              <UIcon name="i-heroicons-check-circle-20-solid" class="w-4 h-4 text-green-500 mr-2" />
              Engagement Strategies
            </li>
            <li class="flex items-center">
              <UIcon name="i-heroicons-check-circle-20-solid" class="w-4 h-4 text-green-500 mr-2" />
              Event Planning & Execution
            </li>
          </ul>
          
          <NuxtLink
            to="/services#community"
            class="inline-flex items-center text-green-600 dark:text-green-400 hover:text-green-700 dark:hover:text-green-300 font-medium transition-colors"
          >
            Learn More
            <UIcon name="i-heroicons-arrow-right-20-solid" class="w-4 h-4 ml-1" />
          </NuxtLink>
        </div>
        
        <!-- Content Creation -->
        <div class="group card-hover bg-white dark:bg-gray-800 p-8 rounded-xl shadow-md border border-gray-200 dark:border-gray-700">
          <div class="mb-6">
            <div class="inline-flex p-3 bg-orange-100 dark:bg-orange-900/30 rounded-xl group-hover:bg-orange-200 dark:group-hover:bg-orange-800/40 transition-colors">
              <UIcon name="i-heroicons-video-camera-20-solid" class="w-8 h-8 text-orange-600 dark:text-orange-400" />
            </div>
          </div>
          
          <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            Content & Training
          </h3>
          <p class="text-gray-600 dark:text-gray-400 mb-6">
            Live streaming, video production, technical tutorials, and training content covering AI workflows, gaming, and developer topics.
          </p>
          
          <ul class="space-y-2 mb-6 text-sm text-gray-600 dark:text-gray-400">
            <li class="flex items-center">
              <UIcon name="i-heroicons-check-circle-20-solid" class="w-4 h-4 text-green-500 mr-2" />
              Live Streaming Production
            </li>
            <li class="flex items-center">
              <UIcon name="i-heroicons-check-circle-20-solid" class="w-4 h-4 text-green-500 mr-2" />
              Technical Tutorials
            </li>
            <li class="flex items-center">
              <UIcon name="i-heroicons-check-circle-20-solid" class="w-4 h-4 text-green-500 mr-2" />
              Workshop Development
            </li>
          </ul>
          
          <NuxtLink
            to="/services#content"
            class="inline-flex items-center text-orange-600 dark:text-orange-400 hover:text-orange-700 dark:hover:text-orange-300 font-medium transition-colors"
          >
            Learn More
            <UIcon name="i-heroicons-arrow-right-20-solid" class="w-4 h-4 ml-1" />
          </NuxtLink>
        </div>
      </div>
      
      <!-- Bottom CTA -->
      <div class="mt-16 text-center">
        <p class="text-lg text-gray-600 dark:text-gray-400 mb-6">
          Need a custom solution or want to discuss your specific requirements?
        </p>
        <NuxtLink
          to="/contact"
          class="inline-flex items-center px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white text-lg font-semibold rounded-xl transition-colors focus-ring btn-primary-hover"
        >
          <UIcon name="i-heroicons-chat-bubble-bottom-center-text-20-solid" class="w-5 h-5 mr-2" />
          Let's Talk
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
