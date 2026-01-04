<template>
  <div class="py-16">
    <h1 class="text-3xl font-semibold tracking-tight">Projects</h1>
    <p class="mt-4 muted">Project titles link directly to the live project.</p>

    <div class="mt-10 space-y-6">
      <article v-for="p in projects" :key="p.title">
        <a
          :href="p.url"
          target="_blank"
          rel="noopener noreferrer"
          class="link text-[15px] font-medium"
        >
          {{ p.title }}
        </a>

        <p class="mt-1 text-sm muted">{{ p.description }}</p>
        <p class="mt-2 text-xs text-gray-500 dark:text-gray-400">
          {{ p.creator }} · {{ p.status }} · {{ p.categories.join(' · ') }}
        </p>
      </article>
    </div>
  </div>
</template>

<script setup lang="ts">
import projectsData from '~/data/projects.json'
import type { Project } from '~/components/ProjectCardMinimal.vue'

const projects = computed<Project[]>(() => {
  const list = [...(projectsData as Project[])]
  return list.sort((a, b) => (a.date < b.date ? 1 : -1))
})

useSeoMeta({
  title: 'Projects — AceHQ',
  description: 'A list of projects from AceHQ. Each title links directly to the live project.'
})
</script>
