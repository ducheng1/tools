import type { PropsWithChildren } from 'react'

function Layout({ children }: PropsWithChildren) {
  return (
    <div>
      Layout
      <main>{children}</main>
    </div>
  )
}

export default Layout
