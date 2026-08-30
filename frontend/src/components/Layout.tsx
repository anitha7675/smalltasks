import { ClipboardList } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

interface LayoutProps {
  children: ReactNode
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-indigo-600 text-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-3">
          <ClipboardList className="w-6 h-6" />
          <Link to="/" className="text-xl font-semibold hover:underline">
            Task Manager
          </Link>
        </div>
      </header>
      <main className="flex-1 max-w-7xl mx-auto w-full p-6">{children}</main>
    </div>
  )
}
