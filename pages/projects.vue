<template>
  <div>
    <!-- Hero Section -->
    <section class="relative py-20 bg-gradient-to-br from-gray-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-purple-900">
      <div class="absolute inset-0 grid-pattern opacity-20"></div>
      
      <div class="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6 text-balance">
          Featured <span class="gradient-text">Projects</span>
        </h1>
        <p class="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 text-balance">
          A diverse portfolio spanning gaming platforms, AI workflows, open source community projects, and content creation
        </p>
        
        <!-- Project Categories Filter -->
        <div class="flex flex-wrap justify-center gap-3 mb-8">
          <button
            v-for="category in categories"
            :key="category"
            @click="activeCategory = category"
            class="px-6 py-2 rounded-full text-sm font-medium transition-colors focus-ring"
            :class="activeCategory === category
              ? 'bg-blue-600 text-white'
              : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 border border-gray-200 dark:border-gray-700'"
          >
            {{ category }}
          </button>
        </div>
      </div>
    </section>

    <!-- Projects Grid -->
    <section class="py-20 bg-white dark:bg-gray-800">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Transition Group for Filtered Projects -->
        <TransitionGroup
          name="project-fade"
          tag="div"
          class="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8"
        >
          <ProjectCard
            v-for="project in filteredProjects"
            :key="project.id"
            :title="project.title"
            :description="project.description"
            :category="project.category"
            :status="project.status"
            :tech="project.tech"
            :link="project.link"
            :tags="project.tags"
            :icon="project.icon"
            :color="project.color"
            :is-internal="project.isInternal"
          />
        </TransitionGroup>
        
        <!-- Empty State -->
        <div v-if="filteredProjects.length === 0" class="text-center py-16">
          <Icon name="heroicons:folder-open-20-solid" class="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">No projects found</h3>
          <p class="text-gray-600 dark:text-gray-400">Try selecting a different category to see projects.</p>
        </div>
      </div>
    </section>

    <!-- Project Highlights -->
    <section class="py-20 bg-gray-50 dark:bg-gray-900">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Project Highlights
          </h2>
          <p class="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Key metrics and achievements from our featured projects
          </p>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <!-- Gaming Platform Metrics -->
          <div class="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md border border-gray-200 dark:border-gray-700">
            <div class="flex items-center mb-4">
              <div class="bg-yellow-100 dark:bg-yellow-900/30 p-2 rounded-lg mr-3">
                <Icon name="heroicons:trophy-20-solid" class="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
              </div>
              <h3 class="font-semibold text-gray-900 dark:text-white">Gaming Platform</h3>
            </div>
            <div class="space-y-2">
              <div class="flex justify-between">
                <span class="text-gray-600 dark:text-gray-400 text-sm">Active Tournaments</span>
                <span class="font-semibold text-gray-900 dark:text-white">Live</span>
              </div>
              <div class="flex justify-between">
                <span class="text-gray-600 dark:text-gray-400 text-sm">Community Size</span>
                <span class="font-semibold text-gray-900 dark:text-white">Growing</span>
              </div>
            </div>
          </div>
          
          <!-- Content Creation Metrics -->
          <div class="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md border border-gray-200 dark:border-gray-700">
            <div class="flex items-center mb-4">
              <div class="bg-red-100 dark:bg-red-900/30 p-2 rounded-lg mr-3">
                <Icon name="heroicons:video-camera-20-solid" class="w-6 h-6 text-red-600 dark:text-red-400" />
              </div>
              <h3 class="font-semibold text-gray-900 dark:text-white">Content Creation</h3>
            </div>
            <div class="space-y-2">
              <div class="flex justify-between">
                <span class="text-gray-600 dark:text-gray-400 text-sm">Platforms</span>
                <span class="font-semibold text-gray-900 dark:text-white">5+</span>
              </div>
              <div class="flex justify-between">
                <span class="text-gray-600 dark:text-gray-400 text-sm">Content Types</span>
                <span class="font-semibold text-gray-900 dark:text-white">Multi-format</span>
              </div>
            </div>
          </div>
          
          <!-- Open Source Impact -->
          <div class="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md border border-gray-200 dark:border-gray-700">
            <div class="flex items-center mb-4">
              <div class="bg-green-100 dark:bg-green-900/30 p-2 rounded-lg mr-3">
                <Icon name="heroicons:users-20-solid" class="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
              <h3 class="font-semibold text-gray-900 dark:text-white">Open Source</h3>
            </div>
            <div class="space-y-2">
              <div class="flex justify-between">
                <span class="text-gray-600 dark:text-gray-400 text-sm">Community Focus</span>
                <span class="font-semibold text-gray-900 dark:text-white">Global</span>
              </div>
              <div class="flex justify-between">
                <span class="text-gray-600 dark:text-gray-400 text-sm">Impact</span>
                <span class="font-semibold text-gray-900 dark:text-white">Growing</span>
              </div>
            </div>
          </div>
          
          <!-- AI Workflows -->
          <div class="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md border border-gray-200 dark:border-gray-700">
            <div class="flex items-center mb-4">
              <div class="bg-blue-100 dark:bg-blue-900/30 p-2 rounded-lg mr-3">
                <Icon name="heroicons:cpu-chip-20-solid" class="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 class="font-semibold text-gray-900 dark:text-white">AI Workflows</h3>
            </div>
            <div class="space-y-2">
              <div class="flex justify-between">
                <span class="text-gray-600 dark:text-gray-400 text-sm">Implementation</span>
                <span class="font-semibold text-gray-900 dark:text-white">Production</span>
              </div>
              <div class="flex justify-between">
                <span class="text-gray-600 dark:text-gray-400 text-sm">Technology</span>
                <span class="font-semibold text-gray-900 dark:text-white">Cutting-edge</span>
              </div>
            </div>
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
            <Icon name="heroicons:chat-bubble-bottom-center-text-20-solid" class="w-5 h-5 mr-2" />
            Discuss Your Project
          </NuxtLink>
          
          <NuxtLink
            to="/services"
            class="inline-flex items-center px-8 py-4 bg-transparent border-2 border-white text-white hover:bg-white hover:text-blue-600 text-lg font-semibold rounded-xl transition-colors focus-ring"
          >
            View Services
            <Icon name="heroicons:arrow-right-20-solid" class="w-5 h-5 ml-2" />
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
// Project data
const projects = [
  {
    id: 1,
    title: "MyProClubs.com",
    description: "Full-featured tournament hosting platform for EA FC Pro Clubs mode, enabling organizers to create, manage, and run competitive gaming events with comprehensive bracket systems and team management.",
    category: "Gaming Platform",
    status: "Live",
    tech: "Web Application, Database-driven, Tournament Management System",
    link: "https://myproclubs.com",
    tags: ["Gaming", "Community", "Tournaments", "EA FC", "Esports"],
    icon: "heroicons:trophy-20-solid",
    color: "yellow",
    isInternal: false,
    categoryFilter: ["All", "Gaming", "Community"]
  },
  {
    id: 2,
    title: "AceKYDtv",
    description: "Multi-platform streaming and content creation brand covering gaming, tech, AI workflows, and developer content across Twitch, YouTube, and social media platforms with professional production setup.",
    category: "Media & Content",
    status: "Active",
    tech: "Streamlabs OBS, Professional cameras, TouchPortal, Automation tools",
    link: "https://youtube.com/@aceKYDtv",
    tags: ["Streaming", "Content", "Gaming", "Tech", "YouTube", "Twitch"],
    icon: "heroicons:video-camera-20-solid",
    color: "red",
    isInternal: false,
    categoryFilter: ["All", "Content", "Gaming"]
  },
  {
    id: 3,
    title: "MadeInNigeria.dev",
    description: "Showcase platform for Nigerian developers and African tech talent, building visibility and connections in the global tech community through open source collaboration and community initiatives.",
    category: "Open Source Community",
    status: "Active",
    tech: "Community Initiative, Open Source, Developer Showcase",
    link: "https://madeinnigeria.dev",
    tags: ["Open Source", "Community", "Africa", "Nigeria", "Developers"],
    icon: "heroicons:users-20-solid",
    color: "green",
    isInternal: false,
    categoryFilter: ["All", "Open Source", "Community"]
  },
  {
    id: 4,
    title: "AI Agent Workflows",
    description: "Experimental implementations of AI agents, MCP servers, and development automation tools for real-world engineering teams, focusing on production-grade systems and developer velocity improvements.",
    category: "Technical R&D",
    status: "Ongoing",
    tech: "MCP protocols, Codename Goose, Cursor, Custom integrations",
    tags: ["AI", "MCP", "Automation", "DevTools", "Productivity"],
    icon: "heroicons:cpu-chip-20-solid",
    color: "blue",
    isInternal: true,
    categoryFilter: ["All", "AI & Tech", "Professional"]
  },
  {
    id: 5,
    title: "BTG (Behind The Game)",
    description: "Gaming content and community brand focusing on EA FC, esports, and competitive gaming culture with regular tournaments, community events, and content creation around gaming lifestyle.",
    category: "Gaming Community",
    status: "Active",
    tech: "Discord, Streaming, Social Media, Community Management",
    tags: ["Gaming", "Esports", "Community", "EA FC", "Content"],
    icon: "heroicons:puzzle-piece-20-solid",
    color: "purple",
    isInternal: true,
    categoryFilter: ["All", "Gaming", "Community"]
  },
  {
    id: 6,
    title: "AceHQ Community",
    description: "Discord-based community bringing together developers, gamers, and creators for discussions on AI workflows, gaming, career development, and collaboration opportunities in tech.",
    category: "Community Platform",
    status: "Growing",
    tech: "Discord, Community Management, Engagement Strategies",
    link: "https://discord.gg/acehq",
    tags: ["Discord", "Community", "Networking", "Developers", "Gaming"],
    icon: "simple-icons:discord",
    color: "indigo",
    isInternal: false,
    categoryFilter: ["All", "Community", "Professional"]
  },
  {
    id: 7,
    title: "Conference Speaking",
    description: "Regular speaking engagements at technology conferences covering AI agents, MCP implementations, developer relations, and community building topics with real-world case studies and practical insights.",
    category: "Speaking & Education",
    status: "Ongoing",
    tech: "Conference Presentations, Workshops, Technical Education",
    tags: ["Speaking", "Education", "AI", "DevRel", "MCP"],
    icon: "heroicons:microphone-20-solid",
    color: "orange",
    isInternal: true,
    categoryFilter: ["All", "Professional", "Content"]
  },
  {
    id: 8,
    title: "Personal Brand Sites",
    description: "Professional portfolio and personal brand websites (acekyd.com, adewaleabati.com) showcasing developer advocacy work, conference talks, and career journey in the tech industry.",
    category: "Personal Brand",
    status: "Live",
    tech: "Web Development, Personal Branding, Professional Portfolio",
    link: "https://adewaleabati.com",
    tags: ["Portfolio", "Branding", "Professional", "Web Development"],
    icon: "heroicons:user-circle-20-solid",
    color: "indigo",
    isInternal: false,
    categoryFilter: ["All", "Professional"]
  }
]

// Category filter
const categories = ["All", "Gaming", "AI & Tech", "Community", "Open Source", "Content", "Professional"]
const activeCategory = ref("All")

// Computed filtered projects
const filteredProjects = computed(() => {
  if (activeCategory.value === "All") {
    return projects
  }
  return projects.filter(project => 
    project.categoryFilter.includes(activeCategory.value)
  )
})

// SEO and meta configuration
useSeoMeta({
  title: 'Featured Projects - Gaming Platforms, AI Workflows & Community Building | AceHQ',
  description: 'Explore AceHQ\'s diverse portfolio including MyProClubs.com gaming platform, AceKYDtv content creation, MadeInNigeria.dev open source community, and AI workflow implementations.',
  ogTitle: 'Featured Projects - AceHQ Portfolio',
  ogDescription: 'Gaming platforms, AI workflows, open source projects, and content creation spanning multiple platforms and communities.',
  ogImage: '/images/projects-og.jpg', // TODO: Create projects-specific OG image
})

// Structured data for projects
useSchemaOrg([
  {
    '@type': 'CreativeWork',
    name: 'AceHQ Projects Portfolio',
    description: 'Collection of gaming platforms, AI workflows, community projects, and content creation initiatives',
    author: {
      '@type': 'Person',
      name: 'Adewale Abati'
    },
    publisher: {
      '@type': 'Organization',
      name: 'AceHQ'
    }
  }
])
</script>

<style scoped>
/* Transition animations for project filtering */
.project-fade-enter-active,
.project-fade-leave-active {
  transition: all 0.3s ease;
}

.project-fade-enter-from,
.project-fade-leave-to {
  opacity: 0;
  transform: scale(0.95) translateY(20px);
}

.project-fade-move {
  transition: transform 0.3s ease;
}
</style>
