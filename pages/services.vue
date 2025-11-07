<template>
  <div>
    <!-- Hero Section -->
    <section class="relative py-20 bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-blue-900">
      <div class="absolute inset-0 grid-pattern opacity-20"></div>
      
      <div class="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6 text-balance">
          Professional Services for
          <span class="gradient-text">Modern Engineering Teams</span>
        </h1>
        <p class="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 text-balance">
          AI workflow consulting, developer relations strategy, and community building from a Staff Developer Advocate at Block
        </p>
        
        <div class="flex flex-col sm:flex-row justify-center gap-4">
          <NuxtLink
            to="/contact"
            class="inline-flex items-center px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white text-lg font-semibold rounded-xl transition-colors focus-ring btn-primary-hover"
          >
            <Icon name="heroicons:calendar-days-20-solid" class="w-5 h-5 mr-2" />
            Schedule Discovery Call
          </NuxtLink>
          
          <a
            href="#services"
            class="inline-flex items-center px-8 py-4 bg-white dark:bg-gray-800 border-2 border-blue-600 text-blue-600 dark:text-blue-400 text-lg font-semibold rounded-xl hover:bg-blue-50 dark:hover:bg-gray-700 transition-colors focus-ring"
          >
            Explore Services
            <Icon name="heroicons:arrow-down-20-solid" class="w-5 h-5 ml-2" />
          </a>
        </div>
      </div>
    </section>

    <!-- Services Overview -->
    <section id="services" class="py-20 bg-white dark:bg-gray-800">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <!-- Service Navigation -->
          <div class="lg:sticky lg:top-8 lg:self-start">
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Services</h3>
            <nav class="space-y-2">
              <a
                v-for="service in services"
                :key="service.id"
                :href="`#${service.id}`"
                class="block px-4 py-2 text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                @click="smoothScroll"
              >
                {{ service.title }}
              </a>
            </nav>
          </div>
          
          <!-- Service Details -->
          <div class="lg:col-span-3 space-y-16">
            <!-- AI Workflow Consulting -->
            <ServiceSection
              id="ai-consulting"
              title="AI Workflow Consulting"
              subtitle="Strategic AI Agent Implementation & MCP Server Optimization"
              icon="heroicons:cpu-chip-20-solid"
              color="blue"
            >
              <template #description>
                <p class="text-gray-600 dark:text-gray-400 mb-6">
                  Transform your engineering team's productivity with cutting-edge AI agent implementations, Model Context Protocol (MCP) server optimization, and custom automation workflows. Drawing from real-world experience implementing AI systems at Block.
                </p>
              </template>
              
              <template #offerings>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div class="space-y-4">
                    <h4 class="font-semibold text-gray-900 dark:text-white">What We Offer</h4>
                    <ul class="space-y-3 text-sm text-gray-600 dark:text-gray-400">
                      <li class="flex items-start">
                        <Icon name="heroicons:check-circle-20-solid" class="w-5 h-5 text-green-500 mt-0.5 mr-3 flex-shrink-0" />
                        AI agent strategy and implementation planning
                      </li>
                      <li class="flex items-start">
                        <Icon name="heroicons:check-circle-20-solid" class="w-5 h-5 text-green-500 mt-0.5 mr-3 flex-shrink-0" />
                        MCP server setup and optimization
                      </li>
                      <li class="flex items-start">
                        <Icon name="heroicons:check-circle-20-solid" class="w-5 h-5 text-green-500 mt-0.5 mr-3 flex-shrink-0" />
                        Developer velocity improvements through automation
                      </li>
                      <li class="flex items-start">
                        <Icon name="heroicons:check-circle-20-solid" class="w-5 h-5 text-green-500 mt-0.5 mr-3 flex-shrink-0" />
                        Custom workflow development (Cursor, Goose integration)
                      </li>
                      <li class="flex items-start">
                        <Icon name="heroicons:check-circle-20-solid" class="w-5 h-5 text-green-500 mt-0.5 mr-3 flex-shrink-0" />
                        Team training and onboarding programs
                      </li>
                    </ul>
                  </div>
                  
                  <div class="space-y-4">
                    <h4 class="font-semibold text-gray-900 dark:text-white">Ideal For</h4>
                    <ul class="space-y-3 text-sm text-gray-600 dark:text-gray-400">
                      <li class="flex items-start">
                        <Icon name="heroicons:building-office-20-solid" class="w-5 h-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0" />
                        Engineering teams adopting AI agents
                      </li>
                      <li class="flex items-start">
                        <Icon name="heroicons:chart-bar-20-solid" class="w-5 h-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0" />
                        Companies scaling developer productivity
                      </li>
                      <li class="flex items-start">
                        <Icon name="heroicons:cog-6-tooth-20-solid" class="w-5 h-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0" />
                        Organizations implementing MCP protocols
                      </li>
                      <li class="flex items-start">
                        <Icon name="heroicons:wrench-screwdriver-20-solid" class="w-5 h-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0" />
                        Developer tools companies
                      </li>
                    </ul>
                  </div>
                </div>
              </template>

              <template #process>
                <div class="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-xl mb-8">
                  <h4 class="font-semibold text-gray-900 dark:text-white mb-4">Our Process</h4>
                  <div class="space-y-4">
                    <div class="flex items-start">
                      <div class="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-medium mr-4 mt-0.5 flex-shrink-0">1</div>
                      <div>
                        <h5 class="font-medium text-gray-900 dark:text-white">Discovery & Assessment</h5>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Understand your current workflows, pain points, and AI adoption goals</p>
                      </div>
                    </div>
                    <div class="flex items-start">
                      <div class="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-medium mr-4 mt-0.5 flex-shrink-0">2</div>
                      <div>
                        <h5 class="font-medium text-gray-900 dark:text-white">Strategic Roadmap</h5>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Develop a phased implementation plan with clear milestones and ROI metrics</p>
                      </div>
                    </div>
                    <div class="flex items-start">
                      <div class="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-medium mr-4 mt-0.5 flex-shrink-0">3</div>
                      <div>
                        <h5 class="font-medium text-gray-900 dark:text-white">Implementation & Training</h5>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Hands-on setup, configuration, and team training with ongoing support</p>
                      </div>
                    </div>
                    <div class="flex items-start">
                      <div class="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-medium mr-4 mt-0.5 flex-shrink-0">4</div>
                      <div>
                        <h5 class="font-medium text-gray-900 dark:text-white">Optimization & Scale</h5>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Continuous improvement, performance monitoring, and scaling guidance</p>
                      </div>
                    </div>
                  </div>
                </div>
              </template>
            </ServiceSection>

            <!-- Developer Relations -->
            <ServiceSection
              id="devrel"
              title="Developer Relations Strategy"
              subtitle="Building Authentic Developer Communities & Advocacy Programs"
              icon="heroicons:user-group-20-solid"
              color="purple"
            >
              <template #description>
                <p class="text-gray-600 dark:text-gray-400 mb-6">
                  Leverage Staff-level Developer Relations expertise to build sustainable developer communities, create effective advocacy programs, and drive meaningful engagement. Based on proven strategies from Block and conference speaking experience.
                </p>
              </template>
              
              <template #offerings>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div class="space-y-4">
                    <h4 class="font-semibold text-gray-900 dark:text-white">Core Services</h4>
                    <ul class="space-y-3 text-sm text-gray-600 dark:text-gray-400">
                      <li class="flex items-start">
                        <Icon name="heroicons:check-circle-20-solid" class="w-5 h-5 text-green-500 mt-0.5 mr-3 flex-shrink-0" />
                        DevRel strategy development and roadmaps
                      </li>
                      <li class="flex items-start">
                        <Icon name="heroicons:check-circle-20-solid" class="w-5 h-5 text-green-500 mt-0.5 mr-3 flex-shrink-0" />
                        Community building frameworks and playbooks
                      </li>
                      <li class="flex items-start">
                        <Icon name="heroicons:check-circle-20-solid" class="w-5 h-5 text-green-500 mt-0.5 mr-3 flex-shrink-0" />
                        Developer advocacy program design
                      </li>
                      <li class="flex items-start">
                        <Icon name="heroicons:check-circle-20-solid" class="w-5 h-5 text-green-500 mt-0.5 mr-3 flex-shrink-0" />
                        Content strategy for technical audiences
                      </li>
                      <li class="flex items-start">
                        <Icon name="heroicons:check-circle-20-solid" class="w-5 h-5 text-green-500 mt-0.5 mr-3 flex-shrink-0" />
                        Conference speaking and workshop development
                      </li>
                    </ul>
                  </div>
                  
                  <div class="space-y-4">
                    <h4 class="font-semibold text-gray-900 dark:text-white">Deliverables</h4>
                    <ul class="space-y-3 text-sm text-gray-600 dark:text-gray-400">
                      <li class="flex items-start">
                        <Icon name="heroicons:document-text-20-solid" class="w-5 h-5 text-purple-500 mt-0.5 mr-3 flex-shrink-0" />
                        Comprehensive DevRel roadmaps
                      </li>
                      <li class="flex items-start">
                        <Icon name="heroicons:users-20-solid" class="w-5 h-5 text-purple-500 mt-0.5 mr-3 flex-shrink-0" />
                        Community engagement playbooks
                      </li>
                      <li class="flex items-start">
                        <Icon name="heroicons:calendar-days-20-solid" class="w-5 h-5 text-purple-500 mt-0.5 mr-3 flex-shrink-0" />
                        Content calendars and strategy guides
                      </li>
                      <li class="flex items-start">
                        <Icon name="heroicons:chart-bar-20-solid" class="w-5 h-5 text-purple-500 mt-0.5 mr-3 flex-shrink-0" />
                        Metrics and KPIs frameworks
                      </li>
                    </ul>
                  </div>
                </div>
              </template>
            </ServiceSection>

            <!-- Community Building -->
            <ServiceSection
              id="community"
              title="Community Building & Management"
              subtitle="Discord Communities, Events & Sustainable Engagement"
              icon="heroicons:users-20-solid"
              color="green"
            >
              <template #description>
                <p class="text-gray-600 dark:text-gray-400 mb-6">
                  Build and manage thriving online communities with proven strategies from running gaming communities, Discord servers, and developer groups. Focus on sustainable growth, authentic engagement, and meaningful connections.
                </p>
              </template>
              
              <template #offerings>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div class="space-y-4">
                    <h4 class="font-semibold text-gray-900 dark:text-white">Community Services</h4>
                    <ul class="space-y-3 text-sm text-gray-600 dark:text-gray-400">
                      <li class="flex items-start">
                        <Icon name="heroicons:check-circle-20-solid" class="w-5 h-5 text-green-500 mt-0.5 mr-3 flex-shrink-0" />
                        Discord server setup and management
                      </li>
                      <li class="flex items-start">
                        <Icon name="heroicons:check-circle-20-solid" class="w-5 h-5 text-green-500 mt-0.5 mr-3 flex-shrink-0" />
                        Community engagement strategies
                      </li>
                      <li class="flex items-start">
                        <Icon name="heroicons:check-circle-20-solid" class="w-5 h-5 text-green-500 mt-0.5 mr-3 flex-shrink-0" />
                        Event planning and execution (virtual/in-person)
                      </li>
                      <li class="flex items-start">
                        <Icon name="heroicons:check-circle-20-solid" class="w-5 h-5 text-green-500 mt-0.5 mr-3 flex-shrink-0" />
                        Moderation and safety protocols
                      </li>
                      <li class="flex items-start">
                        <Icon name="heroicons:check-circle-20-solid" class="w-5 h-5 text-green-500 mt-0.5 mr-3 flex-shrink-0" />
                        Creator collaboration frameworks
                      </li>
                    </ul>
                  </div>
                  
                  <div class="space-y-4">
                    <h4 class="font-semibold text-gray-900 dark:text-white">Experience</h4>
                    <ul class="space-y-3 text-sm text-gray-600 dark:text-gray-400">
                      <li class="flex items-start">
                        <Icon name="simple-icons:discord" class="w-5 h-5 text-green-500 mt-0.5 mr-3 flex-shrink-0" />
                        Running AceHQ Discord community
                      </li>
                      <li class="flex items-start">
                        <Icon name="heroicons:puzzle-piece-20-solid" class="w-5 h-5 text-green-500 mt-0.5 mr-3 flex-shrink-0" />
                        Gaming communities (BTG, myproclubs.com)
                      </li>
                      <li class="flex items-start">
                        <Icon name="heroicons:microphone-20-solid" class="w-5 h-5 text-green-500 mt-0.5 mr-3 flex-shrink-0" />
                        Conference networking and events
                      </li>
                      <li class="flex items-start">
                        <Icon name="heroicons:video-camera-20-solid" class="w-5 h-5 text-green-500 mt-0.5 mr-3 flex-shrink-0" />
                        Streaming community engagement
                      </li>
                    </ul>
                  </div>
                </div>
              </template>
            </ServiceSection>

            <!-- Content Creation & Training -->
            <ServiceSection
              id="content"
              title="Content Creation & Training"
              subtitle="Streaming, Video Production & Technical Education"
              icon="heroicons:video-camera-20-solid"
              color="orange"
            >
              <template #description>
                <p class="text-gray-600 dark:text-gray-400 mb-6">
                  Professional content creation across multiple platforms including live streaming, video production, technical tutorials, and workshop development. Covering AI workflows, gaming, and developer career topics.
                </p>
              </template>
              
              <template #offerings>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div class="space-y-4">
                    <h4 class="font-semibold text-gray-900 dark:text-white">Content Formats</h4>
                    <ul class="space-y-3 text-sm text-gray-600 dark:text-gray-400">
                      <li class="flex items-start">
                        <Icon name="heroicons:check-circle-20-solid" class="w-5 h-5 text-green-500 mt-0.5 mr-3 flex-shrink-0" />
                        Live streaming (Twitch, YouTube)
                      </li>
                      <li class="flex items-start">
                        <Icon name="heroicons:check-circle-20-solid" class="w-5 h-5 text-green-500 mt-0.5 mr-3 flex-shrink-0" />
                        Video production and editing
                      </li>
                      <li class="flex items-start">
                        <Icon name="heroicons:check-circle-20-solid" class="w-5 h-5 text-green-500 mt-0.5 mr-3 flex-shrink-0" />
                        Technical tutorials and documentation
                      </li>
                      <li class="flex items-start">
                        <Icon name="heroicons:check-circle-20-solid" class="w-5 h-5 text-green-500 mt-0.5 mr-3 flex-shrink-0" />
                        Conference talks and presentations
                      </li>
                      <li class="flex items-start">
                        <Icon name="heroicons:check-circle-20-solid" class="w-5 h-5 text-green-500 mt-0.5 mr-3 flex-shrink-0" />
                        Blog posts and newsletters
                      </li>
                    </ul>
                  </div>
                  
                  <div class="space-y-4">
                    <h4 class="font-semibold text-gray-900 dark:text-white">Equipment & Setup</h4>
                    <ul class="space-y-3 text-sm text-gray-600 dark:text-gray-400">
                      <li class="flex items-start">
                        <Icon name="heroicons:camera-20-solid" class="w-5 h-5 text-orange-500 mt-0.5 mr-3 flex-shrink-0" />
                        Professional DSLR cameras
                      </li>
                      <li class="flex items-start">
                        <Icon name="heroicons:computer-desktop-20-solid" class="w-5 h-5 text-orange-500 mt-0.5 mr-3 flex-shrink-0" />
                        Streamlabs OBS setup
                      </li>
                      <li class="flex items-start">
                        <Icon name="heroicons:device-tablet-20-solid" class="w-5 h-5 text-orange-500 mt-0.5 mr-3 flex-shrink-0" />
                        TouchPortal stream control
                      </li>
                      <li class="flex items-start">
                        <Icon name="heroicons:cog-6-tooth-20-solid" class="w-5 h-5 text-orange-500 mt-0.5 mr-3 flex-shrink-0" />
                        Automation tools (Streamer.bot)
                      </li>
                    </ul>
                  </div>
                </div>
              </template>
            </ServiceSection>
          </div>
        </div>
      </div>
    </section>

    <!-- Pricing & Consultation -->
    <section class="py-20 bg-gray-50 dark:bg-gray-900">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
          Ready to Get Started?
        </h2>
        <p class="text-xl text-gray-600 dark:text-gray-400 mb-8">
          Every project is unique. Let's discuss your specific needs and create a custom solution that delivers results.
        </p>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <!-- Consultation -->
          <div class="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-md border border-gray-200 dark:border-gray-700">
            <div class="text-center mb-6">
              <div class="inline-flex p-3 bg-blue-100 dark:bg-blue-900/30 rounded-xl mb-4">
                <Icon name="heroicons:chat-bubble-bottom-center-text-20-solid" class="w-8 h-8 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">Discovery Call</h3>
              <p class="text-gray-600 dark:text-gray-400">Free 30-minute consultation to discuss your needs</p>
            </div>
            
            <ul class="space-y-3 text-sm text-gray-600 dark:text-gray-400 mb-6">
              <li class="flex items-center">
                <Icon name="heroicons:check-circle-20-solid" class="w-4 h-4 text-green-500 mr-3" />
                Understand your current challenges
              </li>
              <li class="flex items-center">
                <Icon name="heroicons:check-circle-20-solid" class="w-4 h-4 text-green-500 mr-3" />
                Explore potential solutions
              </li>
              <li class="flex items-center">
                <Icon name="heroicons:check-circle-20-solid" class="w-4 h-4 text-green-500 mr-3" />
                Discuss project scope and timeline
              </li>
              <li class="flex items-center">
                <Icon name="heroicons:check-circle-20-solid" class="w-4 h-4 text-green-500 mr-3" />
                Get initial recommendations
              </li>
            </ul>
            
            <NuxtLink
              to="/contact"
              class="w-full inline-flex items-center justify-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors focus-ring"
            >
              <Icon name="heroicons:calendar-days-20-solid" class="w-5 h-5 mr-2" />
              Schedule Call
            </NuxtLink>
          </div>
          
          <!-- Custom Quote -->
          <div class="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-md border border-gray-200 dark:border-gray-700">
            <div class="text-center mb-6">
              <div class="inline-flex p-3 bg-purple-100 dark:bg-purple-900/30 rounded-xl mb-4">
                <Icon name="heroicons:document-text-20-solid" class="w-8 h-8 text-purple-600 dark:text-purple-400" />
              </div>
              <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">Custom Quote</h3>
              <p class="text-gray-600 dark:text-gray-400">Detailed proposal for your specific project</p>
            </div>
            
            <ul class="space-y-3 text-sm text-gray-600 dark:text-gray-400 mb-6">
              <li class="flex items-center">
                <Icon name="heroicons:check-circle-20-solid" class="w-4 h-4 text-green-500 mr-3" />
                Comprehensive project breakdown
              </li>
              <li class="flex items-center">
                <Icon name="heroicons:check-circle-20-solid" class="w-4 h-4 text-green-500 mr-3" />
                Timeline and milestone planning
              </li>
              <li class="flex items-center">
                <Icon name="heroicons:check-circle-20-solid" class="w-4 h-4 text-green-500 mr-3" />
                Transparent pricing structure
              </li>
              <li class="flex items-center">
                <Icon name="heroicons:check-circle-20-solid" class="w-4 h-4 text-green-500 mr-3" />
                Success metrics and deliverables
              </li>
            </ul>
            
            <NuxtLink
              to="/contact"
              class="w-full inline-flex items-center justify-center px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-lg transition-colors focus-ring"
            >
              <Icon name="heroicons:envelope-20-solid" class="w-5 h-5 mr-2" />
              Request Quote
            </NuxtLink>
          </div>
        </div>
        
        <!-- Trust Indicators -->
        <div class="flex flex-wrap justify-center items-center gap-8 text-sm text-gray-500 dark:text-gray-400">
          <div class="flex items-center">
            <Icon name="heroicons:shield-check-20-solid" class="w-5 h-5 text-green-500 mr-2" />
            Staff DevRel Experience
          </div>
          <div class="flex items-center">
            <Icon name="heroicons:globe-europe-africa-20-solid" class="w-5 h-5 text-blue-500 mr-2" />
            Working Globally from Amsterdam
          </div>
          <div class="flex items-center">
            <Icon name="heroicons:chat-bubble-bottom-center-text-20-solid" class="w-5 h-5 text-purple-500 mr-2" />
            Transparent Communication
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
// Service navigation data
const services = [
  { id: 'ai-consulting', title: 'AI Workflow Consulting' },
  { id: 'devrel', title: 'Developer Relations' },
  { id: 'community', title: 'Community Building' },
  { id: 'content', title: 'Content & Training' }
]

// Smooth scroll function for navigation
const smoothScroll = (event) => {
  event.preventDefault()
  const target = event.target.getAttribute('href')
  const element = document.querySelector(target)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

// SEO and meta configuration
useSeoMeta({
  title: 'Professional Services - AI Workflows & Developer Relations | AceHQ',
  description: 'Expert AI workflow consulting, developer relations strategy, community building, and content creation services from a Staff Developer Advocate at Block.',
  ogTitle: 'Professional Services - AceHQ',
  ogDescription: 'Transform your engineering team with AI workflows, developer relations, and community building expertise from Amsterdam.',
  ogImage: '/images/services-og.jpg', // TODO: Create service-specific OG image
})

// Structured data for services
useSchemaOrg([
  {
    '@type': 'Service',
    name: 'AI Workflow Consulting',
    description: 'Strategic AI agent implementation, MCP server optimization, and automation workflows for engineering teams',
    provider: {
      '@type': 'Organization',
      name: 'AceHQ'
    }
  },
  {
    '@type': 'Service', 
    name: 'Developer Relations Strategy',
    description: 'DevRel strategy development, community building frameworks, and developer advocacy programs',
    provider: {
      '@type': 'Organization',
      name: 'AceHQ'
    }
  }
])
</script>
