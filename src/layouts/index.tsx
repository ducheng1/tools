import type { PropsWithChildren } from 'react'
import { SidebarProvider } from '#/components/ui/sidebar'
import Header from './components/header'
import Sider from './components/sider'

function Layout({ children }: PropsWithChildren) {
  return (
    <SidebarProvider>
      <Sider />
      <div className="grow">
        <Header />
        <main className="min-h-content p-4">{children}</main>
      </div>
    </SidebarProvider>
  )
}

export default Layout
