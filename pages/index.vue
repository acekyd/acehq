<template>
  <div>
    <!-- Hero Section -->
    <section class="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-blue-900">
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
          <h1 class="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 dark:text-white mb-6 text-balance">
            Empowering Engineering Teams with 
            <span class="gradient-text">AI Workflows</span>
          </h1>
          
          <!-- Subheadline -->
          <p class="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-4xl mx-auto text-balance">
            AceHQ brings cutting-edge AI agent implementations, developer advocacy, and community building to your organization. 
            Real-world expertise from a Staff Developer Advocate at Block.
          </p>
          
          <!-- Trust Indicators -->
          <div class="flex flex-wrap justify-center items-center gap-6 mb-12 text-sm text-gray-600 dark:text-gray-400">
            <div class="flex items-center gap-2">
              <Icon name="heroicons:building-office-20-solid" class="w-5 h-5 text-blue-600" />
              Staff DevRel at Block
            </div>
            <div class="flex items-center gap-2">
              <Icon name="heroicons:map-pin-20-solid" class="w-5 h-5 text-purple-600" />
              Amsterdam, Working Globally
            </div>
            <div class="flex items-center gap-2">
              <Icon name="heroicons:microphone-20-solid" class="w-5 h-5 text-cyan-600" />
              Conference Speaker
            </div>
            <div class="flex items-center gap-2">
              <Icon name="heroicons:users-20-solid" class="w-5 h-5 text-orange-600" />
              Community Builder
            </div>
          </div>
          
          <!-- CTA Buttons -->
          <div class="flex flex-col sm:flex-row justify-center gap-4 mb-16">
            <NuxtLink
              to="/contact"
              class="inline-flex items-center px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white text-lg font-semibold rounded-xl transition-colors focus-ring btn-primary-hover shadow-lg"
            >
              <Icon name="heroicons:calendar-days-20-solid" class="w-5 h-5 mr-2" />
              Book a Consultation
            </NuxtLink>
            
            <NuxtLink
              to="/projects"
              class="inline-flex items-center px-8 py-4 bg-white dark:bg-gray-800 border-2 border-blue-600 text-blue-600 dark:text-blue-400 text-lg font-semibold rounded-xl hover:bg-blue-50 dark:hover:bg-gray-700 transition-colors focus-ring"
            >
              <Icon name="heroicons:rocket-launch-20-solid" class="w-5 h-5 mr-2" />
              Explore Projects
            </NuxtLink>
          </div>
        </div>
      </div>
      
      <!-- Scroll Indicator -->
      <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <Icon name="heroicons:chevron-down-20-solid" class="w-6 h-6 text-gray-400" />
      </div>
    </section>

    <!-- About AceHQ Section -->
    <section class="py-20 bg-white dark:bg-gray-800">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 class="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
              Where Technology Meets Community
            </h2>
            <div class="prose prose-lg dark:prose-invert">
              <p class="text-gray-600 dark:text-gray-300 mb-6">
                AceHQ is the umbrella brand for Adewale Abati's consulting, content creation, and digital ventures. 
                From AI workflow implementations at Block to building gaming communities, we bring real-world expertise to every project.
              </p>
              <p class="text-gray-600 dark:text-gray-300 mb-8">
                As a highly skilled migrant based in Amsterdam, I combine technical expertise with authentic community engagement, 
                helping organizations adopt AI agents, improve developer velocity, and build sustainable communities around technology.
              </p>
            </div>
            
            <!-- Key Differentiators -->
            <div class="grid grid-cols-2 gap-6">
              <div class="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <div class="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-2">Staff DevRel</div>
                <div class="text-sm text-gray-600 dark:text-gray-400">at Block</div>
              </div>
              <div class="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                <div class="text-2xl font-bold text-purple-600 dark:text-purple-400 mb-2">AI Specialist</div>
                <div class="text-sm text-gray-600 dark:text-gray-400">MCP & Agents</div>
              </div>
            </div>
          </div>
          
          <div class="relative">
            <!-- Placeholder for professional photo -->
            <div class="aspect-square bg-gradient-to-br from-blue-400 to-purple-600 rounded-2xl flex items-center justify-center text-white text-6xl font-bold shadow-2xl">
              AA
            </div>
            <!-- Floating badges -->
            <div class="absolute -top-4 -right-4 bg-white dark:bg-gray-800 p-3 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
              <Icon name="simple-icons:netlify" class="w-8 h-8 text-blue-600" />
            </div>
            <div class="absolute -bottom-4 -left-4 bg-white dark:bg-gray-800 p-3 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
              <Icon name="simple-icons:vue" class="w-8 h-8 text-green-600" />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Services Overview -->
    <ServicesOverview />

    <!-- Featured Projects -->
    <FeaturedProjects />

    <!-- Latest Updates -->
    <section class="py-20 bg-gray-50 dark:bg-gray-900">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Latest Updates
          </h2>
          <p class="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Stay up to date with recent projects, conference talks, and community insights
          </p>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <!-- Recent Content Cards -->
          <article class="card-hover bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md">
            <div class="flex items-center mb-4">
              <div class="bg-blue-100 dark:bg-blue-900/30 p-2 rounded-lg mr-3">
                <Icon name="heroicons:microphone-20-solid" class="w-5 h-5 text-blue-600 dark:text-blue-400" />
              </div>
              <span class="text-sm text-gray-500 dark:text-gray-400">Conference Talk</span>
            </div>
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-3">
              AI Agents in Production: Real-World MCP Implementations
            </h3>
            <p class="text-gray-600 dark:text-gray-400 mb-4">
              Sharing insights from implementing AI agents at scale, covering MCP server architecture and developer productivity gains.
            </p>
            <div class="text-sm text-blue-600 dark:text-blue-400 font-medium">
              Upcoming Conference • 2024
            </div>
          </article>

          <article class="card-hover bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md">
            <div class="flex items-center mb-4">
              <div class="bg-purple-100 dark:bg-purple-900/30 p-2 rounded-lg mr-3">
                <Icon name="heroicons:code-bracket-20-solid" class="w-5 h-5 text-purple-600 dark:text-purple-400" />
              </div>
              <span class="text-sm text-gray-500 dark:text-gray-400">Project Update</span>
            </div>
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-3">
              MyProClubs.com Gaming Platform Launch
            </h3>
            <p class="text-gray-600 dark:text-gray-400 mb-4">
              Successfully launched a comprehensive tournament hosting platform for EA FC Pro Clubs, serving the competitive gaming community.
            </p>
            <div class="text-sm text-purple-600 dark:text-purple-400 font-medium">
              Live Platform • Ongoing
            </div>
          </article>

          <article class="card-hover bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md">
            <div class="flex items-center mb-4">
              <div class="bg-green-100 dark:bg-green-900/30 p-2 rounded-lg mr-3">
                <Icon name="heroicons:users-20-solid" class="w-5 h-5 text-green-600 dark:text-green-400" />
              </div>
              <span class="text-sm text-gray-500 dark:text-gray-400">Community</span>
            </div>
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-3">
              AceHQ Discord Community Growing
            </h3>
            <p class="text-gray-600 dark:text-gray-400 mb-4">
              Our community of developers, gamers, and creators continues to grow with active discussions on AI workflows and gaming.
            </p>
            <div class="text-sm text-green-600 dark:text-green-400 font-medium">
              Join the Community →
            </div>
          </article>
        </div>
        
        <!-- View All Button -->
        <div class="text-center mt-12">
          <NuxtLink
            to="/blog"
            class="inline-flex items-center px-6 py-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors focus-ring"
          >
            View All Updates
            <Icon name="heroicons:arrow-right-20-solid" class="w-4 h-4 ml-2" />
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Final CTA Section -->
    <section class="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-3xl md:text-4xl font-bold mb-6">
          Ready to Transform Your Developer Experience?
        </h2>
        <p class="text-xl mb-8 text-blue-100">
          Let's discuss how AI workflows and developer relations can accelerate your engineering team's productivity.
        </p>
        
        <div class="flex flex-col sm:flex-row justify-center gap-4">
          <NuxtLink
            to="/contact"
            class="inline-flex items-center px-8 py-4 bg-white text-blue-600 hover:bg-gray-100 text-lg font-semibold rounded-xl transition-colors focus-ring"
          >
            <Icon name="heroicons:calendar-days-20-solid" class="w-5 h-5 mr-2" />
            Schedule Discovery Call
          </NuxtLink>
          
          <a
            href="https://discord.gg/acehq"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center px-8 py-4 bg-transparent border-2 border-white text-white hover:bg-white hover:text-blue-600 text-lg font-semibold rounded-xl transition-colors focus-ring"
          >
            <Icon name="simple-icons:discord" class="w-5 h-5 mr-2" />
            Join Community
          </a>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
// SEO and meta configuration
useSeoMeta({
  title: 'AceHQ - AI Workflows & Developer Relations Expertise',
  description: 'Empowering engineering teams through AI workflows, developer relations, and community building. Staff Developer Advocate expertise from Block, based in Amsterdam.',
  ogTitle: 'AceHQ - Empowering Engineering Teams with AI Workflows',
  ogDescription: 'Professional AI workflow consulting, developer relations strategy, and community building from a Staff Developer Advocate at Block.',
  ogImage: '/images/og-image.jpg', // TODO: Create OG image
  ogUrl: 'https://acehq.xyz',
  twitterCard: 'summary_large_image',
  twitterCreator: '@acekyd'
})

// Structured data for SEO
useSchemaOrg([
  {
    '@type': 'Person',
    name: 'Adewale Abati',
    jobTitle: 'Staff Developer Advocate',
    worksFor: {
      '@type': 'Organization',
      name: 'Block'
    },
    url: 'https://acehq.xyz',
    sameAs: [
      'https://twitter.com/acekyd',
      'https://linkedin.com/in/adewaleabati',
      'https://github.com/acekyd'
    ]
  },
  {
    '@type': 'Organization',
    name: 'AceHQ',
    url: 'https://acehq.xyz',
    description: 'AI workflow consulting, developer relations, and community building services',
    founder: {
      '@type': 'Person',
      name: 'Adewale Abati'
    }
  }
])
</script>
