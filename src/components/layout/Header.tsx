import { useLocation } from 'react-router-dom'
import { navigation } from '@/config/navigation'
import { Bell, Search } from 'lucide-react'

export default function Header() {
  const location = useLocation()
  const currentPage = navigation.find((n) => n.path === location.pathname) ?? navigation[0]

  return (
    <header className="flex h-16 items-center justify-between border-b border-border-subtle bg-background-secondary/50 px-6 backdrop-blur-sm">
      <div>
        <h2 className="text-lg font-semibold tracking-tight text-text-primary">{currentPage.name}</h2>
        <p className="text-xs text-text-muted">Last updated: Jan 15, 2026 • 09:42 AM PST</p>
      </div>
      <div className="flex items-center gap-3">
        <button className="flex h-9 w-9 items-center justify-center rounded-lg text-text-muted transition-colors hover:bg-background-hover hover:text-text-primary">
          <Search className="h-4 w-4" />
        </button>
        <button className="relative flex h-9 w-9 items-center justify-center rounded-lg text-text-muted transition-colors hover:bg-background-hover hover:text-text-primary">
          <Bell className="h-4 w-4" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-accent" />
        </button>
        <div className="ml-2 flex h-8 w-8 items-center justify-center rounded-full bg-accent/20 text-xs font-semibold text-accent-light">
          AN
        </div>
      </div>
    </header>
  )
}
