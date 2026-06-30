<script setup lang="ts">
import { computed } from 'vue'

type Variant = 'primary' | 'outlined' | 'contrast'
type Size = 'sm' | 'md' | 'lg'

const props = withDefaults(defineProps<{
  variant?: Variant
  size?: Size
  disabled?: boolean
  type?: 'button' | 'submit' | 'reset'
}>(), {
  variant: 'primary',
  size: 'md',
  type: 'button',
  disabled: false,
})

// base classes shared by all variants
const baseClasses =
  'inline-flex items-center justify-center rounded-md font-medium ' +
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ' +
  'transition-colors disabled:opacity-50 disabled:pointer-events-none'

// size styles
const sizeClasses: Record<Size, string> = {
  sm: 'button-sm',
  md: 'button-md',
  lg: 'button-lg',
}

// variant styles
const variantClasses: Record<Variant, string> = {
  primary:
    'bg-primary text-secondary hover:text-primary hover:bg-secondary ' +
    'focus-visible:ring-accent focus-visible:ring-offset-gray-900',
  outlined:
    'border-1 border-secondary bg-transparent text-primary hover:bg-secondary/20 ' +
    'focus-visible:ring-accent focus-visible:ring-offset-gray-900',
  contrast:
    'bg-primary text-contrast hover:text-primary hover:bg-contrast border-1 ' +
    'focus-visible:ring-accent focus-visible:ring-offset-gray-900',
}

const buttonClasses = computed(() => [
  baseClasses,
  sizeClasses[props.size],
  variantClasses[props.variant],
].join(' '))

console.log('size:', props.size, 'mapped:', sizeClasses[props.size as Size]);
console.log('buttonClasses:', buttonClasses.value);
</script>

<template>
  <button
    :type="type"
    :disabled="disabled"
    :class="buttonClasses"
  >
    <slot />
  </button>
</template>
