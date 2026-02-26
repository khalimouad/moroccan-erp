import { AppLayout } from '@/components/layout'

export default function AppRootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <AppLayout>{children}</AppLayout>
}
