<template>
  <article class="rounded-xl border border-gray-200 dark:border-gray-800 p-6 hover:border-blue-200 dark:hover:border-blue-400/40 hover:shadow-sm transition">
    <div class="flex items-start justify-between gap-4">
      <h2 class="text-base font-semibold leading-snug">
        <a
          :href="project.url"
          target="_blank"
          rel="noopener noreferrer"
          class="hover:opacity-70 transition-opacity"
        >
          {{ project.title }}
        </a>
      </h2>

      <span
        class="shrink-0 text-xs px-2 py-1 rounded-full border"
        :class="statusPillClass"
      >
        {{ project.status }}
      </span>
    </div>

    <p class="mt-3 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
      {{ project.description }}
    </p>

    <div class="mt-5 flex items-center justify-between gap-4 text-xs text-gray-500 dark:text-gray-400">
      <span>{{ project.creator }}</span>

      <div class="flex flex-wrap gap-2 justify-end">
        <span
          v-for="cat in project.categories"
          :key="cat"
          class="px-2 py-1 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300"
        >
          {{ cat }}
        </span>
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
export type Project = {
  title: string
  description: string
  creator: string
  status: string
  categories: string[]
  url: string
  date: string
}

const props = defineProps<{ project: Project }>()

const statusPillClass = computed(() => {
  switch (props.project.status) {
    case 'live':
      return 'border-green-200 text-green-700 dark:border-green-900/50 dark:text-green-300 bg-green-50 dark:bg-green-950/20'
    case 'completed':
      return 'border-blue-200 text-blue-700 dark:border-blue-900/50 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/20'
    case 'in-progress':
      return 'border-yellow-200 text-yellow-800 dark:border-yellow-900/50 dark:text-yellow-300 bg-yellow-50 dark:bg-yellow-950/20'
    default:
      return 'border-gray-200 text-gray-700 dark:border-gray-800 dark:text-gray-300 bg-white/50 dark:bg-gray-900/50'
  }
})
</script>
