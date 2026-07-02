import React from 'react'
import { Outlet, Link, useLocation } from 'react-router-dom'
import { Logo } from '@/components/ui/Logo'
import { cn } from '@/utils/cn'

export function PublicLayout() {
  const location = useLocation()
  const isAuthPage = location.pathname === '/login' || location.pathname === '/register'

  return (
    <div className="min-h-screen bg-gradient-to-br from-ced-50 via-white to-emerald-50">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/">
              <Logo size="md" />
            </Link>
            <div className={cn("flex items-center gap-4", isAuthPage && "hidden md:flex")}>
              <Link
                to="/system-notice"
                className="text-sm font-medium text-gray-600 hover:text-ced-700 transition-colors"
              >
                Sign In
              </Link>
              <Link
                to="/system-notice"
                className="text-sm font-medium bg-ced-600 text-white px-4 py-2 rounded-lg hover:bg-ced-700 transition-colors"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Content */}
      <main className="pt-16">
        <Outlet />
      </main>
    </div>
  )
}

