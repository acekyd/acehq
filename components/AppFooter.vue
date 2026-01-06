<template>
  <footer class="bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        
        <!-- Brand Section -->
        <div class="lg:col-span-2">
          <div class="flex items-center space-x-2 mb-4">
            <div class="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <span class="text-white font-bold text-sm">A</span>
            </div>
            <span class="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              AceHQ
            </span>
          </div>
          
          <p class="text-gray-600 dark:text-gray-400 mb-6 max-w-md">
            Professional AI workflow consulting, developer relations strategy, and community building services. 
            We partner with organizations to accelerate engineering velocity and drive developer satisfaction.
          </p>
          
          <!-- Social Links -->
          <div class="flex space-x-4">
            <a
              v-for="social in socialLinks"
              :key="social.name"
              :href="social.url"
              target="_blank"
              rel="noopener noreferrer"
              class="text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
              :aria-label="social.name"
            >
              <Icon :name="social.icon" class="w-5 h-5" />
            </a>
          </div>
        </div>
        
        <!-- Quick Links -->
        <div>
          <h3 class="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wider">
            Quick Links
          </h3>
          <ul class="space-y-3">
            <li v-for="link in quickLinks" :key="link.name">
              <NuxtLink
                :to="link.href"
                class="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                {{ link.name }}
              </NuxtLink>
            </li>
          </ul>
        </div>
        
        <!-- Services -->
        <div>
          <h3 class="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wider">
            Services
          </h3>
          <ul class="space-y-3">
            <li v-for="service in services" :key="service.name">
              <NuxtLink
                :to="service.href"
                class="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                {{ service.name }}
              </NuxtLink>
            </li>
          </ul>
        </div>
      </div>
      
      <!-- Newsletter Signup -->
      <div class="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700">
        <div class="max-w-md mx-auto lg:mx-0">
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            Stay Updated
          </h3>
          <p class="text-gray-600 dark:text-gray-400 mb-4">
            Get the latest insights on AI workflows, developer relations, and community building.
          </p>
          
          <form @submit.prevent="subscribeToNewsletter" class="flex gap-3">
            <input
              v-model="email"
              type="email"
              placeholder="Enter your email"
              required
              class="flex-1 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 dark:text-white"
            >
            <button
              type="submit"
              :disabled="isSubscribing"
              class="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-lg transition-colors focus-ring"
            >
              <span v-if="!isSubscribing">Subscribe</span>
              <Icon v-else name="i-heroicons-arrow-path-20-solid" class="w-4 h-4 animate-spin" />
            </button>
          </form>
        </div>
      </div>
      
      <!-- Bottom Section -->
      <div class="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700">
        <div class="flex flex-col sm:flex-row justify-between items-center">
          <p class="text-gray-500 dark:text-gray-400 text-sm">
            © {{ currentYear }} AceHQ. Built by 
            <a 
              href="https://adewaleabati.com" 
              target="_blank" 
              rel="noopener noreferrer"
              class="text-blue-600 dark:text-blue-400 hover:underline"
            >
              Adewale Abati
            </a>
            in Amsterdam.
          </p>
          
          <div class="flex items-center space-x-4 mt-4 sm:mt-0">
            <span class="flex items-center text-sm text-gray-500 dark:text-gray-400">
              <Icon name="i-heroicons-heart-20-solid" class="w-4 h-4 text-red-500 mr-1" />
              Built with Nuxt.js
            </span>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
const email = ref('')
const isSubscribing = ref(false)
const currentYear = new Date().getFullYear()

// Social media links
const socialLinks = [
  {
    name: 'Twitter/X',
    url: 'https://twitter.com/acekyd',
    icon: 'simple-icons:x'
  },
  {
    name: 'LinkedIn',
    url: 'https://linkedin.com/in/adewaleabati',
    icon: 'simple-icons:linkedin'
  },
  {
    name: 'GitHub',
    url: 'https://github.com/acekyd',
    icon: 'simple-icons:github'
  },
  {
    name: 'YouTube',
    url: 'https://youtube.com/@aceKYDtv',
    icon: 'simple-icons:youtube'
  },
  {
    name: 'Twitch',
    url: 'https://twitch.tv/acekydtv',
    icon: 'simple-icons:twitch'
  },
  {
    name: 'Discord',
    url: 'https://discord.gg/acehq', // Update with actual invite link
    icon: 'simple-icons:discord'
  }
]

// Quick navigation links
const quickLinks = [
  { name: 'Home', href: '/' },
  { name: 'Services', href: '/services' },
  { name: 'Case Studies', href: '/projects' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' }
]

// Service offerings
const services = [
  { name: 'AI Workflow Consulting', href: '/services#ai-consulting' },
  { name: 'Developer Relations', href: '/services#devrel' },
  { name: 'Community Building', href: '/services#community' },
  { name: 'Speaking Engagements', href: '/services#speaking' }
]

// Newsletter subscription handler
const subscribeToNewsletter = async () => {
  if (!email.value) return
  
  isSubscribing.value = true
  
  try {
    // TODO: Implement newsletter subscription logic
    // This would integrate with your email service (ConvertKit, Mailchimp, etc.)
    console.log('Subscribing email:', email.value)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Show success message (you can implement a toast notification)
    alert('Thank you for subscribing! You\'ll receive updates on AI workflows and developer relations insights.')
    email.value = ''
    
  } catch (error) {
    console.error('Subscription error:', error)
    alert('Something went wrong. Please try again later.')
  } finally {
    isSubscribing.value = false
  }
}
</script>
