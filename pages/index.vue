<template>
  <div class="py-10 lg:py-16">
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-10">
      <!-- Left column: bio + inline nav -->
      <aside class="lg:col-span-4">
        <div class="sticky top-10">
          <div class="flex items-center gap-3">
            <div class="w-7 h-7 rounded-full bg-blue-400 flex items-center justify-center">
              <div class="w-2.5 h-2.5 rounded-full bg-white"></div>
            </div>
            <p class="text-sm muted">A minimalist space for builders.</p>
          </div>

          <h1 class="mt-8 text-3xl sm:text-4xl font-semibold tracking-tight">
            AceHQ
          </h1>

          <p class="mt-4 text-sm muted leading-relaxed">
            AceHQ is a home for young creatives building interesting projects—solving problems, scratching itches, and pushing boundaries.
          </p>

          <p class="mt-4 text-sm muted leading-relaxed">
            We collect project links, share short updates, and keep the site intentionally simple.
          </p>

          <!-- Inline nav (all links on one line) -->
          <nav class="mt-8">
            <div class="flex flex-wrap gap-x-4 gap-y-2 text-sm">
              <a class="link" href="#projects">Projects</a>
              <a class="link" href="#about">About</a>
              <a class="link" href="#blog">Blog</a>
              <a class="link" href="#contact">Contact</a>
            </div>
          </nav>
        </div>
      </aside>

      <!-- Right column: sections -->
      <div class="lg:col-span-8">
        <!-- Projects -->
        <section id="projects" class="scroll-mt-16">
          <h2 class="section-title">Projects</h2>

          <div class="mt-6 space-y-6">
            <article v-for="p in projects" :key="p.title">
              <a
                :href="p.url"
                target="_blank"
                rel="noopener noreferrer"
                class="link text-[15px] font-medium"
              >
                {{ p.title }}
              </a>

              <p class="mt-1 text-sm muted">
                {{ p.description }}
              </p>

              <p class="mt-2 text-xs text-gray-500 dark:text-gray-400">
                {{ p.creator }} · {{ p.status }} · {{ p.categories.join(' · ') }}
              </p>
            </article>
          </div>
        </section>

        <div class="my-14 hr"></div>

        <!-- About -->
        <section id="about" class="scroll-mt-16">
          <h2 class="section-title">About</h2>

          <div class="mt-6 prose prose-gray dark:prose-invert max-w-none">
            <ContentDoc path="/pages/about" />
          </div>
        </section>

        <div class="my-14 hr"></div>

        <!-- Blog -->
        <section id="blog" class="scroll-mt-16">
          <div class="flex items-baseline justify-between gap-6 flex-wrap">
            <h2 class="section-title">Blog</h2>
            <NuxtLink to="/blog" class="text-sm link">View all</NuxtLink>
          </div>

          <div v-if="posts?.length" class="mt-6 space-y-6">
            <article v-for="post in posts" :key="post._path">
              <NuxtLink :to="post._path" class="link text-[15px] font-medium">
                {{ post.title }}
              </NuxtLink>
              <p class="mt-1 text-xs text-gray-500 dark:text-gray-400">
                {{ post.author }} · {{ formatDate(post.date) }}
              </p>
              <p class="mt-2 text-sm muted">
                {{ post.description }}
              </p>
            </article>
          </div>

          <p v-else class="mt-6 text-sm muted">No posts yet.</p>
        </section>

        <div class="my-14 hr"></div>

        <!-- Contact -->
        <section id="contact" class="scroll-mt-16">
          <h2 class="section-title">Contact</h2>
          <p class="mt-6 text-sm muted">
            Want to share a project or say hi? Email
            <a class="link" href="mailto:hello@acehq.xyz">hello@acehq.xyz</a>
            or join the Discord:
            <a class="link" href="https://discord.gg/acehq" target="_blank" rel="noopener noreferrer">discord.gg/acehq</a>.
          </p>
        </section>
      </div>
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

const { data: posts } = await useAsyncData('home-blog', () =>
  queryContent('blog').sort({ date: -1 }).limit(3).find()
)

const formatDate = (value: string) => {
  try {
    return new Intl.DateTimeFormat('en-GB', { year: 'numeric', month: 'short', day: '2-digit' }).format(new Date(value))
  } catch {
    return value
  }
}

useSeoMeta({
  title: 'AceHQ',
  description: 'AceHQ is a minimalist platform for young creatives building interesting projects.'
})
</script>

<style scoped>
/* prevent anchor jumps from hiding under sticky left column on some browsers */
.scroll-mt-16 {
  scroll-margin-top: 4rem;
}
</style>
