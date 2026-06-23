import React, { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import { cn } from '@/utils/cn'
import { Logo } from '@/components/ui/Logo'
import {
  LayoutDashboard,
  BookOpen,
  Users,
  GraduationCap,
  ClipboardCheck,
  BarChart3,
  Settings,
  LogOut,
  Menu,
  X,
  ChevronDown,
  User,
  Bell,
} from 'lucide-react'

interface NavItem {
  label: string
  path: string
  icon: React.ElementType
  roles: string[]
}

const navItems: NavItem[] = [
  { label: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard, roles: ['ADMIN'] },
  { label: 'Course Catalog', path: '/admin/courses', icon: BookOpen, roles: ['ADMIN'] },
  { label: 'Batches', path: '/admin/batches', icon: Users, roles: ['ADMIN'] },
  { label: 'Offerings', path: '/admin/offerings', icon: GraduationCap, roles: ['ADMIN'] },
  { label: 'Students', path: '/admin/students', icon: Users, roles: ['ADMIN'] },
  { label: 'Facilitators', path: '/admin/facilitators', icon: User, roles: ['ADMIN'] },
  { label: 'Attendance', path: '/admin/attendance', icon: ClipboardCheck, roles: ['ADMIN'] },
  { label: 'Scores', path: '/admin/scores', icon: BarChart3, roles: ['ADMIN'] },
  { label: 'Analytics', path: '/admin/analytics', icon: BarChart3, roles: ['ADMIN'] },

  { label: 'Dashboard', path: '/facilitator/dashboard', icon: LayoutDashboard, roles: ['FACILITATOR'] },
  { label: 'My Offerings', path: '/facilitator/offerings', icon: GraduationCap, roles: ['FACILITATOR'] },
  { label: 'Attendance', path: '/facilitator/attendance', icon: ClipboardCheck, roles: ['FACILITATOR'] },
  { label: 'Scores', path: '/facilitator/scores', icon: BarChart3, roles: ['FACILITATOR'] },

  { label: 'Dashboard', path: '/student/dashboard', icon: LayoutDashboard, roles: ['STUDENT'] },
  { label: 'Browse Courses', path: '/student/courses', icon: BookOpen, roles: ['STUDENT'] },
  { label: 'My Batch', path: '/student/batch', icon: Users, roles: ['STUDENT'] },
  { label: 'Attendance', path: '/student/attendance', icon: ClipboardCheck, roles: ['STUDENT'] },
  { label: 'Scores', path: '/student/scores', icon: BarChart3, roles: ['STUDENT'] },
]

export function Navbar() {
  const { user, logout, hasRole } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)

  const filteredNavItems = navItems.filter((item) => hasRole(item.roles[0]))

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  return (
    <>
      {/* Top Bar */}
      <header className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-gray-100 z-40 flex items-center px-4 lg:px-6">
        <div className="flex items-center gap-3 lg:hidden">
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Logo */}
        <Link to="/" className="ml-2 lg:ml-0">
          <Logo size="md" textClassName="hidden sm:block" />
        </Link>

        <div className="flex-1" />

        {/* Right side actions */}
        <div className="flex items-center gap-2">
          <button className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors">
            <Bell className="w-5 h-5 text-gray-500" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full" />
          </button>

          <div className="relative">
            <button
              onClick={() => setProfileOpen(!profileOpen)}
              className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div className="w-8 h-8 bg-ced-100 rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-ced-700" />
              </div>
              <div className="hidden md:block text-left">
                <p className="text-sm font-medium text-gray-900 leading-tight">{user?.name}</p>
                <p className="text-xs text-gray-500">{user?.role}</p>
              </div>
              <ChevronDown className="w-4 h-4 text-gray-400 hidden md:block" />
            </button>

            {profileOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setProfileOpen(false)} />
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-gray-100 py-1 z-50 animate-fade-in">
                  <div className="px-4 py-3 border-b border-gray-100">
                    <p className="text-sm font-medium text-gray-900">{user?.name}</p>
                    <p className="text-xs text-gray-500">{user?.email || user?.matricNumber}</p>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-rose-600 hover:bg-rose-50 transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    Sign Out
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Sidebar - Desktop */}
      <aside className="fixed left-0 top-16 bottom-0 w-64 bg-white border-r border-gray-100 hidden lg:flex flex-col z-30">
        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-0.5">
          {filteredNavItems.map((item) => {
            const isActive = location.pathname === item.path
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200',
                  isActive
                    ? 'bg-ced-50 text-ced-700'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                )}
              >
                <item.icon className={cn('w-5 h-5', isActive ? 'text-ced-600' : 'text-gray-400')} />
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="p-4 border-t border-gray-100">
          <div className="bg-ced-50 rounded-lg p-3">
            <p className="text-xs font-medium text-ced-800">CED Platform v1.0</p>
            <p className="text-[10px] text-ced-600 mt-0.5">Centre for Entrepreneurship Development</p>
          </div>
        </div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {mobileOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/30 z-40 lg:hidden"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="fixed left-0 top-16 bottom-0 w-64 bg-white border-r border-gray-100 z-50 lg:hidden flex flex-col">
            <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-0.5">
              {filteredNavItems.map((item) => {
                const isActive = location.pathname === item.path
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200',
                      isActive
                        ? 'bg-ced-50 text-ced-700'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    )}
                  >
                    <item.icon className={cn('w-5 h-5', isActive ? 'text-ced-600' : 'text-gray-400')} />
                    {item.label}
                  </Link>
                )
              })}
            </nav>
          </aside>
        </>
      )}
    </>
  )
}
