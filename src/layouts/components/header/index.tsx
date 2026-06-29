import { LocaleSwitcher } from '#/components/common/LocaleSwitcher'
import { ThemeSwitcher } from '#/components/common/ThemeSwitcher'
import { SidebarTrigger } from '#/components/ui/sidebar'

function Header() {
  return (
    <header className="sticky top-0 left-0 flex-bc h-header w-full bg-background px-4">
      <div>
        <SidebarTrigger size="icon-lg" />
      </div>
      <div>
        <ThemeSwitcher />
        <LocaleSwitcher />
      </div>
    </header>
  )
}

export default Header
