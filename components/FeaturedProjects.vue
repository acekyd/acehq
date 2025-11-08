<template>
  <section class="py-20 bg-white dark:bg-gray-800">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Featured Projects
        </h2>
        <p class="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          A showcase of gaming platforms, open source projects, content creation, and AI workflow implementations
        </p>
      </div>
      
      <!-- Projects Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
        
        <!-- MyProClubs.com -->
        <ProjectCard
          title="MyProClubs.com"
          description="Full-featured tournament hosting platform for EA FC Pro Clubs mode, enabling organizers to create, manage, and run competitive gaming events with brackets and team management."
          category="Gaming Platform"
          status="Live"
          tech="Web Application, Database-driven"
          link="https://myproclubs.com"
          :tags="['Gaming', 'Community', 'Tournaments']"
          icon="heroicons:trophy-20-solid"
          color="yellow"
        />
        
        <!-- AceKYDtv -->
        <ProjectCard
          title="AceKYDtv"
          description="Multi-platform streaming and content creation brand covering gaming, tech, AI workflows, and developer content across Twitch, YouTube, and social media platforms."
          category="Media & Content"
          status="Active"
          tech="Streamlabs OBS, Professional cameras, automation tools"
          link="https://youtube.com/@aceKYDtv"
          :tags="['Streaming', 'Content', 'Gaming', 'Tech']"
          icon="heroicons:video-camera-20-solid"
          color="red"
        />
        
        <!-- MadeInNigeria.dev -->
        <ProjectCard
          title="MadeInNigeria.dev"
          description="Showcase platform for Nigerian developers and African tech talent, building visibility and connections in the global tech community through open source collaboration."
          category="Open Source Community"
          status="Active"
          tech="Community Initiative, Open Source"
          link="https://madeinnigeria.dev"
          :tags="['Open Source', 'Community', 'Africa']"
          icon="heroicons:users-20-solid"
          color="green"
        />
        
        <!-- AI Agent Workflows -->
        <ProjectCard
          title="AI Agent Workflows"
          description="Experimental implementations of AI agents, MCP servers, and development automation tools for real-world engineering teams, focusing on production-grade systems."
          category="Technical R&D"
          status="Ongoing"
          tech="MCP protocols, Goose, Cursor, custom integrations"
          :tags="['AI', 'MCP', 'Automation', 'DevTools']"
          icon="heroicons:cpu-chip-20-solid"
          color="blue"
          isInternal
        />
        
        <!-- BTG (Behind The Game) -->
        <ProjectCard
          title="BTG (Behind The Game)"
          description="Gaming content and community brand focusing on EA FC, esports, and competitive gaming culture with regular tournaments and community events."
          category="Gaming Community"
          status="Active"
          tech="Discord, Streaming, Social Media"
          :tags="['Gaming', 'Esports', 'Community']"
          icon="heroicons:puzzle-piece-20-solid"
          color="purple"
          isInternal
        />
        
        <!-- AceHQ Community -->
        <ProjectCard
          title="AceHQ Community"
          description="Discord-based community bringing together developers, gamers, and creators for discussions on AI workflows, gaming, career development, and collaboration."
          category="Community Platform"
          status="Growing"
          tech="Discord, Community Management"
          link="https://discord.gg/acehq"
          :tags="['Discord', 'Community', 'Networking']"
          icon="simple-icons:discord"
          color="indigo"
        />
      </div>
      
      <!-- View All Projects -->
      <div class="mt-16 text-center">
        <NuxtLink
          to="/projects"
          class="inline-flex items-center px-8 py-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-100 text-lg font-semibold rounded-xl transition-colors focus-ring"
        >
          View All Projects
          <UIcon name="i-heroicons-arrow-right-20-solid" class="w-5 h-5 ml-2" />
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup>
// Import the ProjectCard component (we'll create this next)
</script>
