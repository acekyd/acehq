<template>
  <div :id="id" class="scroll-mt-8">
    <!-- Section Header -->
    <div class="flex items-start mb-8">
      <div :class="iconBgClass" class="flex-shrink-0 p-4 rounded-xl mr-6">
        <UIcon :name="icon" :class="iconColorClass" class="w-8 h-8" />
      </div>
      <div class="flex-1">
        <h2 class="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">
          {{ title }}
        </h2>
        <p class="text-lg text-gray-600 dark:text-gray-400">
          {{ subtitle }}
        </p>
      </div>
    </div>
    
    <!-- Service Description -->
    <div class="mb-8">
      <slot name="description" />
    </div>
    
    <!-- Service Offerings -->
    <div class="mb-8">
      <slot name="offerings" />
    </div>
    
    <!-- Process Section (if provided) -->
    <div v-if="$slots.process" class="mb-8">
      <slot name="process" />
    </div>
    
    <!-- CTA Section -->
    <div class="bg-gray-50 dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h4 class="font-semibold text-gray-900 dark:text-white mb-1">
            Interested in {{ title }}?
          </h4>
          <p class="text-sm text-gray-600 dark:text-gray-400">
            Let's discuss how this service can help your team
          </p>
        </div>
        <div class="flex gap-3">
          <NuxtLink
            to="/contact"
            :class="primaryButtonClass"
            class="inline-flex items-center px-6 py-3 text-white font-semibold rounded-lg transition-colors focus-ring"
          >
            <UIcon name="i-heroicons-chat-bubble-bottom-center-text-20-solid" class="w-4 h-4 mr-2" />
            Get Started
          </NuxtLink>
          
          <NuxtLink
            to="/contact"
            class="inline-flex items-center px-6 py-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600 font-medium rounded-lg transition-colors focus-ring"
          >
            <UIcon name="i-heroicons-calendar-days-20-solid" class="w-4 h-4 mr-2" />
            Schedule Call
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  id: {
    type: String,
    required: true
  },
  title: {
    type: String,
    required: true
  },
  subtitle: {
    type: String,
    required: true
  },
  icon: {
    type: String,
    required: true
  },
  color: {
    type: String,
    default: 'blue',
    validator: (value) => ['blue', 'purple', 'green', 'yellow', 'red', 'indigo', 'orange'].includes(value)
  }
})

// Color mappings for different themes
const colorClasses = {
  blue: {
    iconBg: 'bg-blue-100 dark:bg-blue-900/30',
    iconColor: 'text-blue-600 dark:text-blue-400',
    primaryButton: 'bg-blue-600 hover:bg-blue-700'
  },
  purple: {
    iconBg: 'bg-purple-100 dark:bg-purple-900/30',
    iconColor: 'text-purple-600 dark:text-purple-400',
    primaryButton: 'bg-purple-600 hover:bg-purple-700'
  },
  green: {
    iconBg: 'bg-green-100 dark:bg-green-900/30',
    iconColor: 'text-green-600 dark:text-green-400',
    primaryButton: 'bg-green-600 hover:bg-green-700'
  },
  yellow: {
    iconBg: 'bg-yellow-100 dark:bg-yellow-900/30',
    iconColor: 'text-yellow-600 dark:text-yellow-400',
    primaryButton: 'bg-yellow-600 hover:bg-yellow-700'
  },
  red: {
    iconBg: 'bg-red-100 dark:bg-red-900/30',
    iconColor: 'text-red-600 dark:text-red-400',
    primaryButton: 'bg-red-600 hover:bg-red-700'
  },
  indigo: {
    iconBg: 'bg-indigo-100 dark:bg-indigo-900/30',
    iconColor: 'text-indigo-600 dark:text-indigo-400',
    primaryButton: 'bg-indigo-600 hover:bg-indigo-700'
  },
  orange: {
    iconBg: 'bg-orange-100 dark:bg-orange-900/30',
    iconColor: 'text-orange-600 dark:text-orange-400',
    primaryButton: 'bg-orange-600 hover:bg-orange-700'
  }
}

// Computed properties for styling
const iconBgClass = computed(() => colorClasses[props.color]?.iconBg || colorClasses.blue.iconBg)
const iconColorClass = computed(() => colorClasses[props.color]?.iconColor || colorClasses.blue.iconColor)
const primaryButtonClass = computed(() => colorClasses[props.color]?.primaryButton || colorClasses.blue.primaryButton)
</script>
