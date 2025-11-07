// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: [
    '@vueuse/nuxt',
    '@nuxtjs/color-mode',
    '@nuxt/icon'
  ],
  
  // Color mode configuration for dark/light theme
  colorMode: {
    preference: 'system',
    fallback: 'light',
    classSuffix: '',
    storageKey: 'acehq-color-mode'
  },

  // App configuration
  app: {
    head: {
      title: 'AceHQ - Empowering Engineering Teams with AI Workflows',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'AceHQ brings cutting-edge AI agent implementations, developer advocacy, and community building. Staff Developer Advocate expertise in AI workflows, MCP servers, and developer relations consulting.' },
        { name: 'author', content: 'Adewale Abati' },
        { property: 'og:title', content: 'AceHQ - AI Workflows & Developer Relations Expertise' },
        { property: 'og:description', content: 'Professional AI workflow consulting, developer relations strategy, and community building from a Staff Developer Advocate at Block.' },
        { property: 'og:type', content: 'website' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:creator', content: '@acekyd' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
      ]
    }
  },

  // CSS configuration with Tailwind
  css: ['~/assets/css/main.css'],
  
  // Add Tailwind CSS
  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },

  // Runtime config for environment variables
  runtimeConfig: {
    public: {
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'https://acehq.xyz'
    }
  }
})