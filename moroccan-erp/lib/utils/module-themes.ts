import { ModuleName } from '@/types/table'

/**
 * Module Theme Configuration
 * 
 * Requirements:
 * - 6.1: Implement identical interaction patterns across all modules
 * - 6.2: Use module-specific color themes while maintaining consistent structure
 * - 6.6: Use consistent spacing, typography, and icon sizes across all tables
 * 
 * Each module has a unique color theme while maintaining consistent structure
 */

export interface ModuleTheme {
  /** Primary color name (e.g., 'blue', 'purple') */
  primary: string
  /** Accent color for buttons and highlights (e.g., 'blue-600') */
  accent: string
  /** Light background color (e.g., 'blue-50') */
  bg: string
  /** Hover state color (e.g., 'blue-100') */
  hover: string
  /** Border color (e.g., 'blue-200') */
  border: string
  /** Text color for accented elements (e.g., 'blue-700') */
  text: string
}

/**
 * Module theme definitions
 * Maps each module to its specific color palette
 */
export const moduleThemes: Record<ModuleName, ModuleTheme> = {
  inventory: {
    primary: 'blue',
    accent: 'blue-600',
    bg: 'blue-50',
    hover: 'blue-100',
    border: 'blue-200',
    text: 'blue-700',
  },
  customers: {
    primary: 'purple',
    accent: 'purple-600',
    bg: 'purple-50',
    hover: 'purple-100',
    border: 'purple-200',
    text: 'purple-700',
  },
  invoices: {
    primary: 'green',
    accent: 'green-600',
    bg: 'green-50',
    hover: 'green-100',
    border: 'green-200',
    text: 'green-700',
  },
  purchases: {
    primary: 'orange',
    accent: 'orange-600',
    bg: 'orange-50',
    hover: 'orange-100',
    border: 'orange-200',
    text: 'orange-700',
  },
  hr: {
    primary: 'pink',
    accent: 'pink-600',
    bg: 'pink-50',
    hover: 'pink-100',
    border: 'pink-200',
    text: 'pink-700',
  },
  accounting: {
    primary: 'indigo',
    accent: 'indigo-600',
    bg: 'indigo-50',
    hover: 'indigo-100',
    border: 'indigo-200',
    text: 'indigo-700',
  },
  sales: {
    primary: 'teal',
    accent: 'teal-600',
    bg: 'teal-50',
    hover: 'teal-100',
    border: 'teal-200',
    text: 'teal-700',
  },
  settings: {
    primary: 'gray',
    accent: 'gray-600',
    bg: 'gray-50',
    hover: 'gray-100',
    border: 'gray-200',
    text: 'gray-700',
  },
}

/**
 * Get theme configuration for a specific module
 * 
 * @param module - The module name
 * @returns The theme configuration for the module
 */
export function getModuleTheme(module: ModuleName): ModuleTheme {
  return moduleThemes[module]
}

/**
 * Generate Tailwind CSS classes for module-specific theming
 * 
 * @param module - The module name
 * @returns Object with pre-built class strings for common use cases
 */
export function getModuleThemeClasses(module: ModuleName) {
  const theme = getModuleTheme(module)

  return {
    // Button classes
    primaryButton: `bg-${theme.accent} hover:bg-${theme.text} text-white`,
    secondaryButton: `bg-${theme.bg} hover:bg-${theme.hover} text-${theme.text} border border-${theme.border}`,
    
    // Badge/Status classes
    badge: `bg-${theme.bg} text-${theme.text}`,
    
    // Background classes
    lightBg: `bg-${theme.bg}`,
    hoverBg: `hover:bg-${theme.hover}`,
    
    // Border classes
    border: `border-${theme.border}`,
    
    // Text classes
    text: `text-${theme.text}`,
    accentText: `text-${theme.accent}`,
    
    // Icon container classes
    iconContainer: `bg-${theme.bg} text-${theme.accent}`,
    
    // Focus ring classes
    focusRing: `focus:ring-${theme.accent} focus:border-${theme.accent}`,
  }
}

/**
 * Get inline styles for module theming (for dynamic styling)
 * Useful when Tailwind's JIT compiler can't detect dynamic class names
 * 
 * @param module - The module name
 * @returns Object with CSS color values
 */
export function getModuleThemeStyles(module: ModuleName) {
  // Map Tailwind color names to actual hex values
  const colorMap: Record<string, Record<string, string>> = {
    blue: {
      '50': '#eff6ff',
      '100': '#dbeafe',
      '200': '#bfdbfe',
      '600': '#2563eb',
      '700': '#1d4ed8',
    },
    purple: {
      '50': '#faf5ff',
      '100': '#f3e8ff',
      '200': '#e9d5ff',
      '600': '#9333ea',
      '700': '#7e22ce',
    },
    green: {
      '50': '#f0fdf4',
      '100': '#dcfce7',
      '200': '#bbf7d0',
      '600': '#16a34a',
      '700': '#15803d',
    },
    orange: {
      '50': '#fff7ed',
      '100': '#ffedd5',
      '200': '#fed7aa',
      '600': '#ea580c',
      '700': '#c2410c',
    },
    pink: {
      '50': '#fdf2f8',
      '100': '#fce7f3',
      '200': '#fbcfe8',
      '600': '#db2777',
      '700': '#be185d',
    },
    indigo: {
      '50': '#eef2ff',
      '100': '#e0e7ff',
      '200': '#c7d2fe',
      '600': '#4f46e5',
      '700': '#4338ca',
    },
    teal: {
      '50': '#f0fdfa',
      '100': '#ccfbf1',
      '200': '#99f6e4',
      '600': '#0d9488',
      '700': '#0f766e',
    },
    gray: {
      '50': '#f9fafb',
      '100': '#f3f4f6',
      '200': '#e5e7eb',
      '600': '#4b5563',
      '700': '#374151',
    },
  }

  const theme = getModuleTheme(module)
  const colors = colorMap[theme.primary]

  return {
    accent: colors['600'],
    bg: colors['50'],
    hover: colors['100'],
    border: colors['200'],
    text: colors['700'],
  }
}
