import { Link } from '@tanstack/react-router'
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '#/components/ui/sidebar'
import { m } from '#/paraglide/messages'

export function MenuEncrypt() {
  return (
    <SidebarGroup>
      <SidebarGroupLabel>{m.menu_encrypt()}</SidebarGroupLabel>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton
            render={
              <Link to="/{-$locale}/encrypt/hash">{m.menu_encrypt_hash()}</Link>
            }
          />
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarGroup>
  )
}
