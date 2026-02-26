import { HorizontalNav } from '@/components/layout'

interface AppLayoutProps {
  children: React.ReactNode
  company?: { name: string; logo?: string }
  user?: { name: string; email: string; avatar?: string }
}

export function AppLayout({
  children,
  company = { name: 'Entreprise Demo SARL' },
  user = { name: 'Admin', email: 'admin@demo.ma' }
}: AppLayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <HorizontalNav company={company} user={user} />
      <main className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {children}
      </main>
    </div>
  )
}
