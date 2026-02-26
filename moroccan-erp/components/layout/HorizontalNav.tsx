'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { navigationConfig, settingsNav, getModuleColor } from '@/lib/config/modules'
import { Building2, Settings, ChevronDown } from 'lucide-react'

interface HorizontalNavProps {
  company?: {
    name: string
    logo?: string
  }
  user?: {
    name: string
    email: string
    avatar?: string
  }
}

export function HorizontalNav({ company, user }: HorizontalNavProps) {
  const pathname = usePathname()
  const [activeModule, setActiveModule] = useState<string | null>(() => {
    const module = navigationConfig.find(item =>
      item.href !== '/dashboard' && pathname.startsWith(item.href)
    )
    return module?.href || null
  })

  // Find the current module's children for sub-nav
  const currentModule = [...navigationConfig, settingsNav].find(item => item.href === activeModule)
  const subNavItems = currentModule?.children || []

  const isActive = (href: string) => {
    if (href === '/dashboard') return pathname === '/dashboard'
    return pathname === href || pathname.startsWith(href + '/')
  }

  const handleModuleClick = (item: typeof navigationConfig[0]) => {
    if (item.children.length > 0) {
      setActiveModule(item.href)
    } else {
      setActiveModule(null)
    }
  }

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      {/* Top Navigation Bar */}
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Company */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary-500 rounded-lg flex items-center justify-center">
              <Building2 className="w-6 h-6 text-white" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-lg font-semibold text-gray-900">Moroccan ERP</h1>
              <p className="text-xs text-gray-500">{company?.name || 'Entreprise Demo SARL'}</p>
            </div>
          </div>

          {/* Main Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navigationConfig.map((item) => {
              const Icon = item.icon
              const colors = getModuleColor(item.color)
              const active = isActive(item.href)

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => handleModuleClick(item)}
                  className={cn(
                    'flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                    active
                      ? `${colors.light} ${colors.text}`
                      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                  )}
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden xl:inline">{item.name}</span>
                  {item.children.length > 0 && (
                    <ChevronDown className={cn(
                      'w-3 h-3 transition-transform',
                      activeModule === item.href && 'rotate-180'
                    )} />
                  )}
                </Link>
              )
            })}
          </nav>

          {/* Right Side */}
          <div className="flex items-center gap-4">
            <Link
              href="/settings"
              onClick={() => setActiveModule('/settings')}
              className={cn(
                'p-2 rounded-lg transition-colors',
                isActive('/settings')
                  ? 'bg-gray-100 text-gray-900'
                  : 'text-gray-400 hover:text-gray-600 hover:bg-gray-100'
              )}
            >
              <Settings className="w-5 h-5" />
            </Link>
            <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
              <div className="hidden sm:block text-right">
                <p className="text-sm font-medium text-gray-900">{user?.name || 'Admin'}</p>
                <p className="text-xs text-gray-500">{user?.email || 'admin@demo.ma'}</p>
              </div>
              <div className="w-9 h-9 bg-primary-100 rounded-full flex items-center justify-center">
                <span className="text-sm font-medium text-primary-700">
                  {user?.name?.charAt(0) || 'A'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sub Navigation Bar */}
      {subNavItems.length > 0 && currentModule && (
        <div className={cn('border-t border-gray-100', getModuleColor(currentModule.color).light)}>
          <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
            <nav className="flex items-center gap-1 py-2 overflow-x-auto">
              {subNavItems.map((child, index) => {
                const isActiveChild = pathname === child.href

                return (
                  <Link
                    key={child.href}
                    href={child.href}
                    className={cn(
                      'px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors',
                      isActiveChild
                        ? 'bg-white shadow-sm text-gray-900'
                        : 'text-gray-600 hover:bg-white/50 hover:text-gray-900'
                    )}
                  >
                    {index === 0 ? (
                      <span className="inline-flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-current opacity-50"></span>
                        {child.name}
                      </span>
                    ) : (
                      child.name
                    )}
                    {child.badge && (
                      <span className="ml-1.5 px-1.5 py-0.5 text-xs bg-primary-500 text-white rounded-full">
                        {child.badge}
                      </span>
                    )}
                  </Link>
                )
              })}
            </nav>
          </div>
        </div>
      )}

      {/* Mobile Navigation Toggle */}
      <div className="lg:hidden border-t border-gray-100">
        <div className="max-w-[1600px] mx-auto px-4 py-2 overflow-x-auto">
          <nav className="flex items-center gap-2">
            {navigationConfig.map((item) => {
              const Icon = item.icon
              const colors = getModuleColor(item.color)
              const active = isActive(item.href)

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => handleModuleClick(item)}
                  className={cn(
                    'flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors',
                    active
                      ? `${colors.light} ${colors.text}`
                      : 'bg-gray-100 text-gray-600'
                  )}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {item.name}
                </Link>
              )
            })}
          </nav>
        </div>
      </div>
    </header>
  )
}
