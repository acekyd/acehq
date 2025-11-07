<template>
  <div>
    <!-- Hero Section -->
    <section class="relative py-20 bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-blue-900">
      <div class="absolute inset-0 grid-pattern opacity-20"></div>
      
      <div class="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6 text-balance">
          Let's Build Something <span class="gradient-text">Amazing Together</span>
        </h1>
        <p class="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 text-balance">
          Ready to transform your developer experience with AI workflows, DevRel strategy, or community building?
        </p>
        
        <!-- Quick Contact Options -->
        <div class="flex flex-wrap justify-center gap-4 mb-8">
          <a
            href="mailto:hello@acehq.xyz"
            class="inline-flex items-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors focus-ring"
          >
            <Icon name="heroicons:envelope-20-solid" class="w-4 h-4 mr-2" />
            hello@acehq.xyz
          </a>
          
          <a
            href="https://linkedin.com/in/adewaleabati"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center px-6 py-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 font-medium rounded-lg transition-colors focus-ring"
          >
            <Icon name="simple-icons:linkedin" class="w-4 h-4 mr-2" />
            LinkedIn
          </a>
        </div>
      </div>
    </section>

    <!-- Contact Methods -->
    <section class="py-20 bg-white dark:bg-gray-800">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <!-- Contact Form -->
          <ContactForm />
          
          <!-- Contact Information -->
          <div class="space-y-8">
            <!-- Consultation Booking -->
            <div class="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-8 rounded-xl">
              <div class="flex items-center mb-4">
                <div class="bg-white/20 p-3 rounded-lg mr-4">
                  <Icon name="heroicons:calendar-days-20-solid" class="w-6 h-6" />
                </div>
                <h3 class="text-xl font-bold">Book a Discovery Call</h3>
              </div>
              
              <p class="mb-6 text-blue-100">
                Schedule a free 30-minute consultation to discuss your project needs, explore solutions, and get initial recommendations.
              </p>
              
              <div class="space-y-3 mb-6 text-sm text-blue-100">
                <div class="flex items-center">
                  <Icon name="heroicons:check-circle-20-solid" class="w-4 h-4 mr-3 flex-shrink-0" />
                  Free 30-minute consultation
                </div>
                <div class="flex items-center">
                  <Icon name="heroicons:check-circle-20-solid" class="w-4 h-4 mr-3 flex-shrink-0" />
                  Project scope and timeline discussion
                </div>
                <div class="flex items-center">
                  <Icon name="heroicons:check-circle-20-solid" class="w-4 h-4 mr-3 flex-shrink-0" />
                  Initial strategy recommendations
                </div>
                <div class="flex items-center">
                  <Icon name="heroicons:check-circle-20-solid" class="w-4 h-4 mr-3 flex-shrink-0" />
                  Available across time zones
                </div>
              </div>
              
              <!-- TODO: Replace with actual Calendly URL -->
              <a
                href="https://calendly.com/adewale-acehq"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center px-6 py-3 bg-white text-blue-600 hover:bg-gray-100 font-semibold rounded-lg transition-colors focus-ring"
              >
                <Icon name="heroicons:calendar-days-20-solid" class="w-4 h-4 mr-2" />
                Schedule Call
              </a>
            </div>
            
            <!-- Direct Contact -->
            <div class="bg-gray-50 dark:bg-gray-900 p-8 rounded-xl border border-gray-200 dark:border-gray-700">
              <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
                <Icon name="heroicons:chat-bubble-bottom-center-text-20-solid" class="w-5 h-5 mr-2" />
                Direct Contact
              </h3>
              
              <div class="space-y-4">
                <div class="flex items-center">
                  <div class="bg-blue-100 dark:bg-blue-900/30 p-2 rounded-lg mr-4">
                    <Icon name="heroicons:envelope-20-solid" class="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <p class="text-sm text-gray-500 dark:text-gray-400">Email</p>
                    <a href="mailto:hello@acehq.xyz" class="text-blue-600 dark:text-blue-400 hover:underline">
                      hello@acehq.xyz
                    </a>
                  </div>
                </div>
                
                <div class="flex items-center">
                  <div class="bg-green-100 dark:bg-green-900/30 p-2 rounded-lg mr-4">
                    <Icon name="heroicons:map-pin-20-solid" class="w-5 h-5 text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <p class="text-sm text-gray-500 dark:text-gray-400">Location</p>
                    <p class="text-gray-900 dark:text-white">Amsterdam, Netherlands</p>
                  </div>
                </div>
                
                <div class="flex items-center">
                  <div class="bg-purple-100 dark:bg-purple-900/30 p-2 rounded-lg mr-4">
                    <Icon name="heroicons:clock-20-solid" class="w-5 h-5 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div>
                    <p class="text-sm text-gray-500 dark:text-gray-400">Availability</p>
                    <p class="text-gray-900 dark:text-white">Working globally across time zones</p>
                  </div>
                </div>
              </div>
            </div>
            
            <!-- Social Links -->
            <div class="bg-gray-50 dark:bg-gray-900 p-8 rounded-xl border border-gray-200 dark:border-gray-700">
              <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
                <Icon name="heroicons:users-20-solid" class="w-5 h-5 mr-2" />
                Connect & Follow
              </h3>
              
              <div class="grid grid-cols-2 gap-4">
                <a
                  href="https://twitter.com/acekyd"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="flex items-center p-3 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors group"
                >
                  <Icon name="simple-icons:x" class="w-5 h-5 text-gray-600 dark:text-gray-400 group-hover:text-black dark:group-hover:text-white mr-3" />
                  <span class="text-sm text-gray-600 dark:text-gray-400 group-hover:text-black dark:group-hover:text-white">Twitter/X</span>
                </a>
                
                <a
                  href="https://linkedin.com/in/adewaleabati"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="flex items-center p-3 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors group"
                >
                  <Icon name="simple-icons:linkedin" class="w-5 h-5 text-gray-600 dark:text-gray-400 group-hover:text-blue-600 mr-3" />
                  <span class="text-sm text-gray-600 dark:text-gray-400 group-hover:text-blue-600">LinkedIn</span>
                </a>
                
                <a
                  href="https://github.com/acekyd"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="flex items-center p-3 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors group"
                >
                  <Icon name="simple-icons:github" class="w-5 h-5 text-gray-600 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white mr-3" />
                  <span class="text-sm text-gray-600 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white">GitHub</span>
                </a>
                
                <a
                  href="https://youtube.com/@aceKYDtv"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="flex items-center p-3 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors group"
                >
                  <Icon name="simple-icons:youtube" class="w-5 h-5 text-gray-600 dark:text-gray-400 group-hover:text-red-600 mr-3" />
                  <span class="text-sm text-gray-600 dark:text-gray-400 group-hover:text-red-600">YouTube</span>
                </a>
                
                <a
                  href="https://twitch.tv/acekydtv"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="flex items-center p-3 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors group"
                >
                  <Icon name="simple-icons:twitch" class="w-5 h-5 text-gray-600 dark:text-gray-400 group-hover:text-purple-600 mr-3" />
                  <span class="text-sm text-gray-600 dark:text-gray-400 group-hover:text-purple-600">Twitch</span>
                </a>
                
                <a
                  href="https://discord.gg/acehq"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="flex items-center p-3 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors group"
                >
                  <Icon name="simple-icons:discord" class="w-5 h-5 text-gray-600 dark:text-gray-400 group-hover:text-indigo-600 mr-3" />
                  <span class="text-sm text-gray-600 dark:text-gray-400 group-hover:text-indigo-600">Discord</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Response Time & Process -->
    <section class="py-20 bg-gray-50 dark:bg-gray-900">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            What to Expect
          </h2>
          <p class="text-xl text-gray-600 dark:text-gray-400">
            Professional, transparent communication every step of the way
          </p>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <!-- Response Time -->
          <div class="text-center">
            <div class="bg-blue-100 dark:bg-blue-900/30 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="heroicons:clock-20-solid" class="w-8 h-8 text-blue-600 dark:text-blue-400" />
            </div>
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">Quick Response</h3>
            <p class="text-gray-600 dark:text-gray-400 text-sm">
              Initial response within 24 hours, often sooner. I value your time and respond promptly to all inquiries.
            </p>
          </div>
          
          <!-- Discovery Process -->
          <div class="text-center">
            <div class="bg-purple-100 dark:bg-purple-900/30 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="heroicons:chat-bubble-bottom-center-text-20-solid" class="w-8 h-8 text-purple-600 dark:text-purple-400" />
            </div>
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">Discovery Call</h3>
            <p class="text-gray-600 dark:text-gray-400 text-sm">
              Free consultation to understand your needs, discuss solutions, and determine if we're a good fit.
            </p>
          </div>
          
          <!-- Proposal -->
          <div class="text-center">
            <div class="bg-green-100 dark:bg-green-900/30 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="heroicons:document-text-20-solid" class="w-8 h-8 text-green-600 dark:text-green-400" />
            </div>
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">Detailed Proposal</h3>
            <p class="text-gray-600 dark:text-gray-400 text-sm">
              Comprehensive project breakdown with timeline, deliverables, and transparent pricing structure.
            </p>
          </div>
        </div>
        
        <!-- Trust Indicators -->
        <div class="mt-16 bg-white dark:bg-gray-800 p-8 rounded-xl shadow-md border border-gray-200 dark:border-gray-700">
          <div class="text-center mb-8">
            <h3 class="text-2xl font-bold text-gray-900 dark:text-white mb-2">Why Work with AceHQ?</h3>
            <p class="text-gray-600 dark:text-gray-400">Real-world expertise you can trust</p>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div class="text-center">
              <div class="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-2">Staff DevRel</div>
              <p class="text-sm text-gray-600 dark:text-gray-400">at Block (Square)</p>
            </div>
            
            <div class="text-center">
              <div class="text-2xl font-bold text-purple-600 dark:text-purple-400 mb-2">AI Specialist</div>
              <p class="text-sm text-gray-600 dark:text-gray-400">MCP & Agent Expert</p>
            </div>
            
            <div class="text-center">
              <div class="text-2xl font-bold text-green-600 dark:text-green-400 mb-2">Global Reach</div>
              <p class="text-sm text-gray-600 dark:text-gray-400">Amsterdam-based, worldwide</p>
            </div>
            
            <div class="text-center">
              <div class="text-2xl font-bold text-orange-600 dark:text-orange-400 mb-2">Proven Track Record</div>
              <p class="text-sm text-gray-600 dark:text-gray-400">Conference speaker & builder</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
// SEO and meta configuration
useSeoMeta({
  title: 'Contact AceHQ - AI Workflow Consulting & Developer Relations Services',
  description: 'Get in touch with Adewale Abati for AI workflow consulting, developer relations strategy, and community building services. Based in Amsterdam, working globally.',
  ogTitle: 'Contact AceHQ - Let\'s Build Something Amazing',
  ogDescription: 'Ready to transform your developer experience? Schedule a consultation for AI workflows, DevRel strategy, or community building.',
  ogImage: '/images/contact-og.jpg', // TODO: Create contact-specific OG image
})

// Structured data for contact
useSchemaOrg([
  {
    '@type': 'ContactPage',
    name: 'Contact AceHQ',
    description: 'Contact information and consultation booking for AceHQ professional services',
    url: 'https://acehq.xyz/contact',
    mainEntity: {
      '@type': 'Organization',
      name: 'AceHQ',
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '',
        email: 'hello@acehq.xyz',
        contactType: 'Customer Service',
        availableLanguage: 'English'
      },
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Amsterdam',
        addressCountry: 'Netherlands'
      }
    }
  }
])
</script>
