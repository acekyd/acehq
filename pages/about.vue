<template>
  <div>
    <!-- Hero Section -->
    <section class="relative py-20 bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-blue-900">
      <div class="absolute inset-0 grid-pattern opacity-20"></div>
      
      <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <!-- Profile Image and Quick Info -->
          <div class="text-center lg:text-left">
            <!-- Placeholder for professional photo -->
            <div class="relative inline-block mb-8">
              <div class="w-64 h-64 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center text-white text-6xl font-bold shadow-2xl mx-auto lg:mx-0">
                AA
              </div>
              <!-- Status badge -->
              <div class="absolute -bottom-4 -right-4 bg-green-500 text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg">
                <div class="flex items-center">
                  <div class="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></div>
                  Available for Consulting
                </div>
              </div>
            </div>
            
            <!-- Location and Social -->
            <div class="space-y-4 mb-8">
              <div class="flex items-center justify-center lg:justify-start text-gray-600 dark:text-gray-400">
                <Icon name="heroicons:map-pin-20-solid" class="w-5 h-5 mr-2" />
                Amsterdam, Netherlands
              </div>
              
              <div class="flex justify-center lg:justify-start space-x-4">
                <a href="https://twitter.com/acekyd" target="_blank" rel="noopener noreferrer" class="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  <Icon name="simple-icons:x" class="w-6 h-6" />
                </a>
                <a href="https://linkedin.com/in/adewaleabati" target="_blank" rel="noopener noreferrer" class="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  <Icon name="simple-icons:linkedin" class="w-6 h-6" />
                </a>
                <a href="https://github.com/acekyd" target="_blank" rel="noopener noreferrer" class="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  <Icon name="simple-icons:github" class="w-6 h-6" />
                </a>
                <a href="https://youtube.com/@aceKYDtv" target="_blank" rel="noopener noreferrer" class="text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors">
                  <Icon name="simple-icons:youtube" class="w-6 h-6" />
                </a>
              </div>
            </div>
          </div>
          
          <!-- Introduction -->
          <div>
            <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6 text-center lg:text-left">
              Hello, I'm <span class="gradient-text">Adewale Abati</span>
            </h1>
            <p class="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 text-center lg:text-left">
              Staff Developer Advocate at Block, AI workflow specialist, and community builder based in Amsterdam
            </p>
            
            <!-- Key Highlights -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <div class="flex items-center justify-center lg:justify-start">
                <div class="bg-blue-100 dark:bg-blue-900/30 p-2 rounded-lg mr-3">
                  <Icon name="heroicons:building-office-20-solid" class="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </div>
                <span class="text-gray-700 dark:text-gray-300 font-medium">Staff DevRel at Block</span>
              </div>
              
              <div class="flex items-center justify-center lg:justify-start">
                <div class="bg-purple-100 dark:bg-purple-900/30 p-2 rounded-lg mr-3">
                  <Icon name="heroicons:cpu-chip-20-solid" class="w-5 h-5 text-purple-600 dark:text-purple-400" />
                </div>
                <span class="text-gray-700 dark:text-gray-300 font-medium">AI Workflow Specialist</span>
              </div>
              
              <div class="flex items-center justify-center lg:justify-start">
                <div class="bg-green-100 dark:bg-green-900/30 p-2 rounded-lg mr-3">
                  <Icon name="heroicons:microphone-20-solid" class="w-5 h-5 text-green-600 dark:text-green-400" />
                </div>
                <span class="text-gray-700 dark:text-gray-300 font-medium">Conference Speaker</span>
              </div>
              
              <div class="flex items-center justify-center lg:justify-start">
                <div class="bg-orange-100 dark:bg-orange-900/30 p-2 rounded-lg mr-3">
                  <Icon name="heroicons:users-20-solid" class="w-5 h-5 text-orange-600 dark:text-orange-400" />
                </div>
                <span class="text-gray-700 dark:text-gray-300 font-medium">Community Builder</span>
              </div>
            </div>
            
            <div class="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <NuxtLink
                to="/contact"
                class="inline-flex items-center px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white text-lg font-semibold rounded-xl transition-colors focus-ring btn-primary-hover"
              >
                <Icon name="heroicons:chat-bubble-bottom-center-text-20-solid" class="w-5 h-5 mr-2" />
                Let's Connect
              </NuxtLink>
              
              <NuxtLink
                to="/projects"
                class="inline-flex items-center px-8 py-4 bg-white dark:bg-gray-800 border-2 border-blue-600 text-blue-600 dark:text-blue-400 text-lg font-semibold rounded-xl hover:bg-blue-50 dark:hover:bg-gray-700 transition-colors focus-ring"
              >
                View My Work
                <Icon name="heroicons:arrow-right-20-solid" class="w-5 h-5 ml-2" />
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Professional Journey -->
    <section class="py-20 bg-white dark:bg-gray-800">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-12 text-center">
          Professional Journey
        </h2>
        
        <div class="prose prose-lg dark:prose-invert max-w-none">
          <p class="text-xl text-gray-600 dark:text-gray-400 mb-8 text-center">
            I'm a Staff Developer Advocate at Block, based in Amsterdam, Netherlands. Originally from Nigeria, I've built my career at the intersection of AI workflows, developer relations, and community building.
          </p>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div>
              <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-4">Current Focus</h3>
              <ul class="space-y-3 text-gray-600 dark:text-gray-400">
                <li class="flex items-start">
                  <Icon name="heroicons:check-circle-20-solid" class="w-5 h-5 text-green-500 mt-1 mr-3 flex-shrink-0" />
                  AI agent implementations and MCP server optimization
                </li>
                <li class="flex items-start">
                  <Icon name="heroicons:check-circle-20-solid" class="w-5 h-5 text-green-500 mt-1 mr-3 flex-shrink-0" />
                  Developer velocity and automation workflows
                </li>
                <li class="flex items-start">
                  <Icon name="heroicons:check-circle-20-solid" class="w-5 h-5 text-green-500 mt-1 mr-3 flex-shrink-0" />
                  Community building and authentic engagement
                </li>
                <li class="flex items-start">
                  <Icon name="heroicons:check-circle-20-solid" class="w-5 h-5 text-green-500 mt-1 mr-3 flex-shrink-0" />
                  Conference speaking on AI agents and DevRel
                </li>
              </ul>
            </div>
            
            <div>
              <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-4">Background</h3>
              <ul class="space-y-3 text-gray-600 dark:text-gray-400">
                <li class="flex items-start">
                  <Icon name="heroicons:academic-cap-20-solid" class="w-5 h-5 text-blue-500 mt-1 mr-3 flex-shrink-0" />
                  Nigerian developer advocating for global tech inclusion
                </li>
                <li class="flex items-start">
                  <Icon name="heroicons:globe-europe-africa-20-solid" class="w-5 h-5 text-blue-500 mt-1 mr-3 flex-shrink-0" />
                  Highly skilled migrant in the Netherlands
                </li>
                <li class="flex items-start">
                  <Icon name="heroicons:building-office-20-solid" class="w-5 h-5 text-blue-500 mt-1 mr-3 flex-shrink-0" />
                  Staff-level experience in developer relations
                </li>
                <li class="flex items-start">
                  <Icon name="heroicons:users-20-solid" class="w-5 h-5 text-blue-500 mt-1 mr-3 flex-shrink-0" />
                  Multi-platform content creator and community leader
                </li>
              </ul>
            </div>
          </div>
          
          <p class="text-gray-600 dark:text-gray-400 mb-8">
            As a highly skilled migrant based in Amsterdam, I bring a global perspective to developer advocacy, combining technical expertise with authentic community engagement. My work focuses on empowering engineering teams through AI agent adoption, improving developer velocity, and building sustainable communities around technology.
          </p>
          
          <p class="text-gray-600 dark:text-gray-400 mb-8">
            My unique position allows me to bridge different communities - from the African diaspora in tech to gaming communities and AI enthusiasts. I believe in authentic representation and building connections that matter, whether it's through conference stages, Discord communities, or streaming platforms.
          </p>
        </div>
      </div>
    </section>

    <!-- AceHQ Story -->
    <section class="py-20 bg-gray-50 dark:bg-gray-900">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-12 text-center">
          The AceHQ Story
        </h2>
        
        <div class="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-md border border-gray-200 dark:border-gray-700 mb-12">
          <div class="prose prose-lg dark:prose-invert max-w-none">
            <p class="text-gray-600 dark:text-gray-400 mb-6">
              <strong class="text-gray-900 dark:text-white">AceHQ started as a way to organize my various projects and consulting work under one professional umbrella.</strong> What began as personal sites (acekyd.com, adewaleabati.com) evolved into a business structure that houses consulting, gaming ventures, content creation, and open source work.
            </p>
            
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6 my-8">
              <div class="text-center">
                <div class="bg-blue-100 dark:bg-blue-900/30 p-4 rounded-xl mb-4 inline-block">
                  <Icon name="heroicons:lightbulb-20-solid" class="w-8 h-8 text-blue-600 dark:text-blue-400" />
                </div>
                <h4 class="font-semibold text-gray-900 dark:text-white mb-2">Mission</h4>
                <p class="text-sm text-gray-600 dark:text-gray-400">
                  Empower developers and engineering teams through AI workflows, community building, and authentic advocacy
                </p>
              </div>
              
              <div class="text-center">
                <div class="bg-purple-100 dark:bg-purple-900/30 p-4 rounded-xl mb-4 inline-block">
                  <Icon name="heroicons:heart-20-solid" class="w-8 h-8 text-purple-600 dark:text-purple-400" />
                </div>
                <h4 class="font-semibold text-gray-900 dark:text-white mb-2">Values</h4>
                <p class="text-sm text-gray-600 dark:text-gray-400">
                  Real-world expertise, community-first approach, transparency, and global perspective with local execution
                </p>
              </div>
              
              <div class="text-center">
                <div class="bg-green-100 dark:bg-green-900/30 p-4 rounded-xl mb-4 inline-block">
                  <Icon name="heroicons:rocket-launch-20-solid" class="w-8 h-8 text-green-600 dark:text-green-400" />
                </div>
                <h4 class="font-semibold text-gray-900 dark:text-white mb-2">Vision</h4>
                <p class="text-sm text-gray-600 dark:text-gray-400">
                  Bridge the gap between cutting-edge technology and real-world implementation across diverse communities
                </p>
              </div>
            </div>
            
            <p class="text-gray-600 dark:text-gray-400">
              Today, AceHQ encompasses everything from AI workflow consulting for enterprise teams to gaming tournament platforms and open source community initiatives. It represents my commitment to authentic engagement across technology, gaming, and community building.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Personal Touch -->
    <section class="py-20 bg-white dark:bg-gray-800">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-12 text-center">
          Beyond Work
        </h2>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <!-- Interests -->
          <div class="bg-gray-50 dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-700">
            <h3 class="font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
              <Icon name="heroicons:heart-20-solid" class="w-5 h-5 text-red-500 mr-2" />
              Interests
            </h3>
            <ul class="space-y-2 text-gray-600 dark:text-gray-400">
              <li>🏀 NBA Lakers fan</li>
              <li>🎮 Gaming (EA FC, Apex Legends)</li>
              <li>💪 Fitness and gym workouts</li>
              <li>📸 Photography and video production</li>
              <li>🔧 3D printing hobbyist</li>
              <li>🪄 Card tricks and magic</li>
            </ul>
          </div>
          
          <!-- Tech Stack -->
          <div class="bg-gray-50 dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-700">
            <h3 class="font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
              <Icon name="heroicons:code-bracket-20-solid" class="w-5 h-5 text-blue-500 mr-2" />
              Tech I Love
            </h3>
            <ul class="space-y-2 text-gray-600 dark:text-gray-400">
              <li>🤖 AI Agents & MCP Servers</li>
              <li>⚡ Nuxt.js & Vue.js</li>
              <li>🛠️ Developer Tools (Cursor, Goose)</li>
              <li>📱 Content Creation Tech</li>
              <li>🎮 Gaming Platform Development</li>
              <li>🌐 Community Building Tools</li>
            </ul>
          </div>
          
          <!-- Fun Facts -->
          <div class="bg-gray-50 dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-700">
            <h3 class="font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
              <Icon name="heroicons:sparkles-20-solid" class="w-5 h-5 text-yellow-500 mr-2" />
              Fun Facts
            </h3>
            <ul class="space-y-2 text-gray-600 dark:text-gray-400">
              <li>🇳🇬 Nigerian living in Amsterdam</li>
              <li>🎤 Regular conference speaker</li>
              <li>📺 Streams on multiple platforms</li>
              <li>🏆 Built a tournament platform</li>
              <li>🎯 Advocates for African tech talent</li>
              <li>🌍 Working across time zones daily</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Speaking & Appearances -->
    <section class="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-3xl md:text-4xl font-bold mb-6">
          Speaking & Appearances
        </h2>
        <p class="text-xl mb-8 text-blue-100">
          I regularly speak at conferences about AI agents, MCP implementations, developer relations, and community building.
        </p>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div class="bg-white/10 backdrop-blur-sm p-6 rounded-xl">
            <h3 class="font-semibold mb-2">Conference Topics</h3>
            <ul class="text-sm text-blue-100 space-y-1">
              <li>AI Agents in Production</li>
              <li>MCP Server Implementations</li>
              <li>Developer Relations Strategy</li>
              <li>Community Building at Scale</li>
            </ul>
          </div>
          
          <div class="bg-white/10 backdrop-blur-sm p-6 rounded-xl">
            <h3 class="font-semibold mb-2">Content Platforms</h3>
            <ul class="text-sm text-blue-100 space-y-1">
              <li>YouTube (AceKYDtv)</li>
              <li>Twitch Streaming</li>
              <li>Conference Presentations</li>
              <li>Technical Workshops</li>
            </ul>
          </div>
          
          <div class="bg-white/10 backdrop-blur-sm p-6 rounded-xl">
            <h3 class="font-semibold mb-2">Community Impact</h3>
            <ul class="text-sm text-blue-100 space-y-1">
              <li>Discord Community Leader</li>
              <li>Open Source Contributor</li>
              <li>Gaming Community Builder</li>
              <li>Diaspora Tech Advocate</li>
            </ul>
          </div>
        </div>
        
        <div class="flex flex-col sm:flex-row justify-center gap-4">
          <NuxtLink
            to="/contact"
            class="inline-flex items-center px-8 py-4 bg-white text-blue-600 hover:bg-gray-100 text-lg font-semibold rounded-xl transition-colors focus-ring"
          >
            <Icon name="heroicons:microphone-20-solid" class="w-5 h-5 mr-2" />
            Book Speaking Engagement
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
  title: 'About Adewale Abati - Staff Developer Advocate & AI Workflow Specialist | AceHQ',
  description: 'Learn about Adewale Abati, Staff Developer Advocate at Block, based in Amsterdam. Specializing in AI workflows, developer relations, and community building with a focus on authentic global engagement.',
  ogTitle: 'About Adewale Abati - AceHQ Founder',
  ogDescription: 'Staff Developer Advocate, AI workflow specialist, and community builder. From Nigeria to Amsterdam, working globally to empower engineering teams.',
  ogImage: '/images/about-og.jpg', // TODO: Create about-specific OG image
})

// Structured data for person
useSchemaOrg([
  {
    '@type': 'Person',
    name: 'Adewale Abati',
    jobTitle: 'Staff Developer Advocate',
    worksFor: {
      '@type': 'Organization',
      name: 'Block'
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Amsterdam',
      addressCountry: 'Netherlands'
    },
    nationality: 'Nigerian',
    description: 'Staff Developer Advocate specializing in AI workflows, developer relations, and community building. Conference speaker and multi-platform content creator.',
    url: 'https://acehq.xyz/about',
    sameAs: [
      'https://twitter.com/acekyd',
      'https://linkedin.com/in/adewaleabati',
      'https://github.com/acekyd',
      'https://youtube.com/@aceKYDtv',
      'https://adewaleabati.com',
      'https://acekyd.com'
    ],
    knowsAbout: [
      'AI Workflows',
      'Developer Relations',
      'Community Building',
      'MCP Servers',
      'Conference Speaking',
      'Content Creation'
    ]
  }
])
</script>
