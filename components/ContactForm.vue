<template>
  <div class="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-md border border-gray-200 dark:border-gray-700">
    <h3 class="text-2xl font-bold text-gray-900 dark:text-white mb-6">Send a Message</h3>
    
    <form @submit.prevent="submitForm" class="space-y-6">
      <!-- Name -->
      <div>
        <label for="name" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Full Name *
        </label>
        <input
          id="name"
          v-model="form.name"
          type="text"
          required
          class="w-full px-4 py-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 dark:text-white transition-colors"
          :class="{ 'border-red-500': errors.name }"
          placeholder="Your full name"
        >
        <p v-if="errors.name" class="mt-1 text-sm text-red-600 dark:text-red-400">{{ errors.name }}</p>
      </div>

      <!-- Email -->
      <div>
        <label for="email" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Email Address *
        </label>
        <input
          id="email"
          v-model="form.email"
          type="email"
          required
          class="w-full px-4 py-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 dark:text-white transition-colors"
          :class="{ 'border-red-500': errors.email }"
          placeholder="your@email.com"
        >
        <p v-if="errors.email" class="mt-1 text-sm text-red-600 dark:text-red-400">{{ errors.email }}</p>
      </div>

      <!-- Company -->
      <div>
        <label for="company" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Company (Optional)
        </label>
        <input
          id="company"
          v-model="form.company"
          type="text"
          class="w-full px-4 py-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 dark:text-white transition-colors"
          placeholder="Your company or organization"
        >
      </div>

      <!-- Service Interest -->
      <div>
        <label for="service" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Service Interest *
        </label>
        <select
          id="service"
          v-model="form.service"
          required
          class="w-full px-4 py-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 dark:text-white transition-colors"
          :class="{ 'border-red-500': errors.service }"
        >
          <option value="">Select a service...</option>
          <option value="ai-consulting">AI Workflow Consulting</option>
          <option value="devrel">Developer Relations Strategy</option>
          <option value="community">Community Building</option>
          <option value="speaking">Speaking Engagement</option>
          <option value="content">Content Creation & Training</option>
          <option value="other">Other / Custom Project</option>
        </select>
        <p v-if="errors.service" class="mt-1 text-sm text-red-600 dark:text-red-400">{{ errors.service }}</p>
      </div>

      <!-- Project Budget -->
      <div>
        <label for="budget" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Project Budget (Optional)
        </label>
        <select
          id="budget"
          v-model="form.budget"
          class="w-full px-4 py-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 dark:text-white transition-colors"
        >
          <option value="">Select budget range...</option>
          <option value="under-5k">Under €5,000</option>
          <option value="5k-15k">€5,000 - €15,000</option>
          <option value="15k-30k">€15,000 - €30,000</option>
          <option value="30k-plus">€30,000+</option>
          <option value="ongoing">Ongoing / Retainer</option>
          <option value="discuss">Let's discuss</option>
        </select>
      </div>

      <!-- Message -->
      <div>
        <label for="message" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Project Description *
        </label>
        <textarea
          id="message"
          v-model="form.message"
          rows="6"
          required
          class="w-full px-4 py-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 dark:text-white transition-colors resize-none"
          :class="{ 'border-red-500': errors.message }"
          placeholder="Tell me about your project, timeline, goals, and any specific requirements..."
        ></textarea>
        <p v-if="errors.message" class="mt-1 text-sm text-red-600 dark:text-red-400">{{ errors.message }}</p>
        <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">{{ form.message.length }}/1000 characters</p>
      </div>

      <!-- Timeline -->
      <div>
        <label for="timeline" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Project Timeline
        </label>
        <select
          id="timeline"
          v-model="form.timeline"
          class="w-full px-4 py-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 dark:text-white transition-colors"
        >
          <option value="">Select timeline...</option>
          <option value="asap">ASAP</option>
          <option value="1-month">Within 1 month</option>
          <option value="1-3-months">1-3 months</option>
          <option value="3-6-months">3-6 months</option>
          <option value="flexible">Flexible</option>
        </select>
      </div>

      <!-- Submit Button -->
      <div class="pt-4">
        <button
          type="submit"
          :disabled="isSubmitting"
          class="w-full flex items-center justify-center px-8 py-4 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 disabled:cursor-not-allowed text-white text-lg font-semibold rounded-xl transition-colors focus-ring"
        >
          <UIcon 
            v-if="isSubmitting" 
            name="i-heroicons-arrow-path-20-solid" 
            class="w-5 h-5 mr-2 animate-spin" 
          />
          <UIcon 
            v-else 
            name="i-heroicons-paper-airplane-20-solid" 
            class="w-5 h-5 mr-2" 
          />
          {{ isSubmitting ? 'Sending...' : 'Send Message' }}
        </button>
      </div>

      <!-- Success Message -->
      <div v-if="submitted" class="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
        <div class="flex">
          <UIcon name="i-heroicons-check-circle-20-solid" class="w-5 h-5 text-green-500 mt-0.5 mr-3 flex-shrink-0" />
          <div>
            <h4 class="text-green-800 dark:text-green-300 font-medium">Message sent successfully!</h4>
            <p class="text-green-700 dark:text-green-400 text-sm mt-1">
              Thank you for reaching out. I'll get back to you within 24 hours.
            </p>
          </div>
        </div>
      </div>

      <!-- Error Message -->
      <div v-if="submitError" class="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
        <div class="flex">
          <UIcon name="i-heroicons-exclamation-circle-20-solid" class="w-5 h-5 text-red-500 mt-0.5 mr-3 flex-shrink-0" />
          <div>
            <h4 class="text-red-800 dark:text-red-300 font-medium">Error sending message</h4>
            <p class="text-red-700 dark:text-red-400 text-sm mt-1">{{ submitError }}</p>
          </div>
        </div>
      </div>
    </form>
  </div>
</template>

<script setup>
const form = ref({
  name: '',
  email: '',
  company: '',
  service: '',
  budget: '',
  message: '',
  timeline: ''
})

const errors = ref({})
const isSubmitting = ref(false)
const submitted = ref(false)
const submitError = ref('')

// Validation
const validateForm = () => {
  errors.value = {}
  
  if (!form.value.name.trim()) {
    errors.value.name = 'Name is required'
  }
  
  if (!form.value.email.trim()) {
    errors.value.email = 'Email is required'
  } else if (!/\S+@\S+\.\S+/.test(form.value.email)) {
    errors.value.email = 'Email must be valid'
  }
  
  if (!form.value.service) {
    errors.value.service = 'Please select a service'
  }
  
  if (!form.value.message.trim()) {
    errors.value.message = 'Project description is required'
  } else if (form.value.message.length > 1000) {
    errors.value.message = 'Message must be under 1000 characters'
  }
  
  return Object.keys(errors.value).length === 0
}

// Submit form
const submitForm = async () => {
  if (!validateForm()) return
  
  isSubmitting.value = true
  submitError.value = ''
  
  try {
    // TODO: Replace with actual form submission logic
    // This could be Netlify Forms, a serverless function, or direct email service
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    // In a real implementation, you would submit to:
    // - Netlify Forms (if using Netlify)
    // - A serverless function
    // - Email service API (like EmailJS, SendGrid, etc.)
    
    console.log('Form submission:', {
      ...form.value,
      timestamp: new Date().toISOString(),
      userAgent: navigator.userAgent
    })
    
    submitted.value = true
    
    // Reset form after successful submission
    setTimeout(() => {
      form.value = {
        name: '',
        email: '',
        company: '',
        service: '',
        budget: '',
        message: '',
        timeline: ''
      }
      submitted.value = false
    }, 3000)
    
  } catch (error) {
    console.error('Form submission error:', error)
    submitError.value = 'Something went wrong. Please try again or contact me directly at hello@acehq.xyz'
  } finally {
    isSubmitting.value = false
  }
}

// Watch for message length
watch(() => form.value.message, (newValue) => {
  if (newValue.length > 1000) {
    form.value.message = newValue.substring(0, 1000)
  }
})
</script>
