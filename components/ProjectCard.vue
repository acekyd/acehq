<template>
  <div class="group card-hover bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md border border-gray-200 dark:border-gray-700">
    <!-- Header with Icon and Status -->
    <div class="flex items-start justify-between mb-4">
      <div class="flex items-center">
        <div :class="iconBgClass" class="inline-flex p-3 rounded-xl group-hover:scale-105 transition-transform">
          <UIcon :name="icon" :class="iconColorClass" class="w-6 h-6" />
        </div>
        <div class="ml-3">
          <div class="text-sm text-gray-500 dark:text-gray-400">{{ category }}</div>
          <div :class="statusClass" class="inline-block text-xs font-medium px-2 py-1 rounded-full">
            {{ status }}
          </div>
        </div>
      </div>
      
      <!-- External Link Icon -->
      <div v-if="link && !isInternal" class="opacity-0 group-hover:opacity-100 transition-opacity">
        <UIcon name="i-heroicons-arrow-top-right-on-square-20-solid" class="w-5 h-5 text-gray-400" />
      </div>
    </div>
    
    <!-- Project Title and Description -->
    <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
      {{ title }}
    </h3>
    
    <p class="text-gray-600 dark:text-gray-400 text-sm mb-4 leading-relaxed">
      {{ description }}
    </p>
    
    <!-- Tech Stack -->
    <div v-if="tech" class="mb-4">
      <div class="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Tech Stack</div>
      <div class="text-sm text-gray-700 dark:text-gray-300">{{ tech }}</div>
    </div>
    
    <!-- Tags -->
    <div v-if="tags && tags.length" class="flex flex-wrap gap-2 mb-6">
      <span
        v-for="tag in tags"
        :key="tag"
        class="inline-block text-xs px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full"
      >
        {{ tag }}
      </span>
    </div>
    
    <!-- Action Button -->
    <div class="mt-auto">
      <component
        :is="link ? (isInternal ? 'NuxtLink' : 'a') : 'div'"
        v-bind="linkProps"
        class="inline-flex items-center text-sm font-medium transition-colors"
        :class="linkClass"
      >
        <span>{{ linkText }}</span>
        <UIcon 
          :name="linkIcon" 
          class="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" 
        />
      </component>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true
  },
  status: {
    type: String,
    required: true
  },
  tech: {
    type: String,
    default: ''
  },
  link: {
    type: String,
    default: ''
  },
  tags: {
    type: Array,
    default: () => []
  },
  icon: {
    type: String,
    required: true
  },
  color: {
    type: String,
    default: 'blue',
    validator: (value) => ['blue', 'purple', 'green', 'yellow', 'red', 'indigo', 'orange'].includes(value)
  },
  isInternal: {
    type: Boolean,
    default: false
  }
})

// Color mappings for different themes
const colorClasses = {
  blue: {
    iconBg: 'bg-blue-100 dark:bg-blue-900/30',
    iconColor: 'text-blue-600 dark:text-blue-400',
    link: 'text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300'
  },
  purple: {
    iconBg: 'bg-purple-100 dark:bg-purple-900/30',
    iconColor: 'text-purple-600 dark:text-purple-400',
    link: 'text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300'
  },
  green: {
    iconBg: 'bg-green-100 dark:bg-green-900/30',
    iconColor: 'text-green-600 dark:text-green-400',
    link: 'text-green-600 dark:text-green-400 hover:text-green-700 dark:hover:text-green-300'
  },
  yellow: {
    iconBg: 'bg-yellow-100 dark:bg-yellow-900/30',
    iconColor: 'text-yellow-600 dark:text-yellow-400',
    link: 'text-yellow-600 dark:text-yellow-400 hover:text-yellow-700 dark:hover:text-yellow-300'
  },
  red: {
    iconBg: 'bg-red-100 dark:bg-red-900/30',
    iconColor: 'text-red-600 dark:text-red-400',
    link: 'text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300'
  },
  indigo: {
    iconBg: 'bg-indigo-100 dark:bg-indigo-900/30',
    iconColor: 'text-indigo-600 dark:text-indigo-400',
    link: 'text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300'
  },
  orange: {
    iconBg: 'bg-orange-100 dark:bg-orange-900/30',
    iconColor: 'text-orange-600 dark:text-orange-400',
    link: 'text-orange-600 dark:text-orange-400 hover:text-orange-700 dark:hover:text-orange-300'
  }
}

// Status color mapping
const statusColors = {
  'Live': 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400',
  'Active': 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400',
  'Ongoing': 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400',
  'Growing': 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400',
  'Beta': 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400'
}

// Computed properties
const iconBgClass = computed(() => colorClasses[props.color]?.iconBg || colorClasses.blue.iconBg)
const iconColorClass = computed(() => colorClasses[props.color]?.iconColor || colorClasses.blue.iconColor)
const linkClass = computed(() => {
  if (!props.link) return 'text-gray-500 dark:text-gray-400 cursor-default'
  return colorClasses[props.color]?.link || colorClasses.blue.link
})

const statusClass = computed(() => statusColors[props.status] || statusColors.Active)

const linkText = computed(() => {
  if (!props.link) return 'Coming Soon'
  return props.isInternal ? 'Learn More' : 'Visit Project'
})

const linkIcon = computed(() => {
  if (!props.link) return 'heroicons:clock-20-solid'
  return props.isInternal ? 'heroicons:arrow-right-20-solid' : 'heroicons:arrow-top-right-on-square-20-solid'
})

const linkProps = computed(() => {
  if (!props.link) return {}
  
  if (props.isInternal) {
    return { to: props.link }
  } else {
    return {
      href: props.link,
      target: '_blank',
      rel: 'noopener noreferrer'
    }
  }
})
</script>
