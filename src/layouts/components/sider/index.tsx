import { Sidebar, SidebarContent, SidebarHeader } from '#/components/ui/sidebar'
import { m } from '#/paraglide/messages'
import { MenuEncrypt } from './MenuEncrypt'

function Sider() {
  return (
    <Sidebar>
      <SidebarHeader className="flex-c h-header">
        <h1 className="text-xl font-bold">{m.title()}</h1>
      </SidebarHeader>
      <SidebarContent>
        <MenuEncrypt />
      </SidebarContent>
    </Sidebar>
  )
}

export default Sider
