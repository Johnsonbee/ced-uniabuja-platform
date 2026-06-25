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
  section: string
}

const navItems: NavItem[] = [
  // ADMIN
  { label: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard, roles: ['ADMIN'], section: 'Overview' },
  { label: 'Course Catalog', path: '/admin/courses', icon: BookOpen, roles: ['ADMIN'], section: 'Catalog' },
  { label: 'Batches', path: '/admin/batches', icon: Users, roles: ['ADMIN'], section: 'Catalog' },
  { label: 'Offerings', path: '/admin/offerings', icon: GraduationCap, roles: ['ADMIN'], section: 'Catalog' },
  { label: 'Students', path: '/admin/students', icon: Users, roles: ['ADMIN'], section: 'Users' },
  { label: 'Facilitators', path: '/admin/facilitators', icon: User, roles: ['ADMIN'], section: 'Users' },
  { label: 'Attendance', path: '/admin/attendance', icon: ClipboardCheck, roles: ['ADMIN'], section: 'Academics' },
  { label: 'Scores', path: '/admin/scores', icon: BarChart3, roles: ['ADMIN'], section: 'Academics' },
  { label: 'Analytics', path: '/admin/analytics', icon: BarChart3, roles: ['ADMIN'], section: 'System' },

  // FACILITATOR
  { label: 'Dashboard', path: '/facilitator/dashboard', icon: LayoutDashboard, roles: ['FACILITATOR'], section: 'Overview' },
  { label: 'My Offerings', path: '/facilitator/offerings', icon: GraduationCap, roles: ['FACILITATOR'], section: 'Teaching' },
  { label: 'Attendance', path: '/facilitator/attendance', icon: ClipboardCheck, roles: ['FACILITATOR'], section: 'Tracking' },
  { label: 'Scores', path: '/facilitator/scores', icon: BarChart3, roles: ['FACILITATOR'], section: 'Tracking' },

  // STUDENT
  { label: 'Dashboard', path: '/student/dashboard', icon: LayoutDashboard, roles: ['STUDENT'], section: 'Overview' },
  { label: 'Browse Courses', path: '/student/courses', icon: BookOpen, roles: ['STUDENT'], section: 'My Learning' },
  { label: 'My Batch', path: '/student/batch', icon: Users, roles: ['STUDENT'], section: 'My Learning' },
  { label: 'Attendance', path: '/student/attendance', icon: ClipboardCheck, roles: ['STUDENT'], section: 'Academics' },
  { label: 'Scores', path: '/student/scores', icon: BarChart3, roles: ['STUDENT'], section: 'Academics' },
]

export function Navbar() {
  const { user, logout, hasRole } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)

  const filteredNavItems = navItems.filter((item) => hasRole(item.roles[0]))

  const handleLogout = async () => {
    const confirm = window.confirm('Are you sure you want to sign out?')
    if (!confirm) return
    await logout()
    navigate('/login')
  }

  const getDashboardHomePath = () => {
    if (user?.role === 'ADMIN') return '/admin/dashboard'
    if (user?.role === 'FACILITATOR') return '/facilitator/dashboard'
    return '/student/dashboard'
  }

  // Group nav items by section
  interface SectionGroup {
    name: string
    items: NavItem[]
  }

  const sectionGroups: SectionGroup[] = []
  filteredNavItems.forEach((item) => {
    let group = sectionGroups.find((g) => g.name === item.section)
    if (!group) {
      group = { name: item.section, items: [] }
      sectionGroups.push(group)
    }
    group.items.push(item)
  })

  const getRoleDisplayName = (role?: string) => {
    if (role === 'ADMIN') return 'Administrator'
    if (role === 'FACILITATOR') return 'Facilitator'
    return 'Student'
  }

  return (
    <>
      {/* Top Bar */}
      <header className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-gray-100 z-50 flex items-center px-4 lg:px-6">
        <div className="flex items-center gap-3 lg:hidden">
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Logo */}
        <Link to={getDashboardHomePath()} className="ml-2 lg:ml-0">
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
        {/* User Profile Card inside desktop sidebar */}
        <div className="px-4 py-5 border-b border-gray-100 flex items-center gap-3">
          <div className="w-12 h-12 bg-ced-100 rounded-full flex items-center justify-center border border-ced-200 flex-shrink-0">
            <User className="w-6 h-6 text-ced-700" />
          </div>
          <div className="min-w-0">
            <h3 className="text-sm font-bold text-gray-900 truncate">{user?.name}</h3>
            <span className="text-[10px] uppercase tracking-wider font-semibold text-ced-700 bg-ced-50 px-2 py-0.5 rounded border border-ced-100 inline-block mt-0.5">
              {getRoleDisplayName(user?.role)}
            </span>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-6">
          {sectionGroups.map((group) => (
            <div key={group.name} className="space-y-1">
              <h4 className="px-3 text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">
                {group.name}
              </h4>
              {group.items.map((item) => {
                const isActive = location.pathname === item.path
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={cn(
                      'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200',
                      isActive
                        ? 'bg-ced-50 text-ced-700 font-semibold shadow-sm'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    )}
                  >
                    <item.icon className={cn('w-4 h-4', isActive ? 'text-ced-600' : 'text-gray-400')} />
                    {item.label}
                  </Link>
                )
              })}
            </div>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-100 space-y-2">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
          <div className="bg-ced-50 rounded-lg p-3">
            <p className="text-xs font-medium text-ced-800">CED Platform v1.0</p>
            <p className="text-[10px] text-ced-600 mt-0.5">Centre for Entrepreneurship Development</p>
          </div>
        </div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {mobileOpen && (
        <>
          <style>{`
            @keyframes drawerSlideIn {
              from { transform: translateX(-100%); }
              to { transform: translateX(0); }
            }
            .animate-drawer-slide-in {
              transform: translateX(-100%);
              animation: drawerSlideIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
            }
          `}</style>
          <div
            className="fixed top-16 inset-x-0 bottom-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="fixed left-0 top-0 bottom-0 w-2/3 bg-white border-r border-gray-100 shadow-2xl z-50 lg:hidden flex flex-col animate-drawer-slide-in" style={{ isolation: 'isolate' }}>
            {/* Drawer Header with Logo and Close Button */}
            <div className="h-16 border-b border-gray-100 flex items-center justify-between px-4 flex-shrink-0">
              <Link to={getDashboardHomePath()} onClick={() => setMobileOpen(false)}>
                <Logo size="md" />
              </Link>
              <button
                onClick={() => setMobileOpen(false)}
                className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors text-gray-500"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* User Profile Card inside mobile sidebar drawer */}
            <div className="px-4 py-5 border-b border-gray-100 flex items-center gap-3">
              <div className="w-12 h-12 bg-ced-100 rounded-full flex items-center justify-center border border-ced-200 flex-shrink-0">
                <User className="w-6 h-6 text-ced-700" />
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-bold text-gray-900 truncate">{user?.name}</h3>
                <span className="text-[10px] uppercase tracking-wider font-semibold text-ced-700 bg-ced-50 px-2 py-0.5 rounded border border-ced-100 inline-block mt-0.5">
                  {getRoleDisplayName(user?.role)}
                </span>
              </div>
            </div>

            <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-6">
              {sectionGroups.map((group) => (
                <div key={group.name} className="space-y-1">
                  <h4 className="px-3 text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">
                    {group.name}
                  </h4>
                  {group.items.map((item) => {
                    const isActive = location.pathname === item.path
                    return (
                      <Link
                        key={item.path}
                        to={item.path}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200',
                          isActive
                            ? 'bg-ced-50 text-ced-700 font-semibold shadow-sm'
                            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                        )}
                      >
                        <item.icon className={cn('w-4 h-4', isActive ? 'text-ced-600' : 'text-gray-400')} />
                        {item.label}
                      </Link>
                    )
                  })}
                </div>
              ))}
            </nav>

            <div className="p-4 border-t border-gray-100 space-y-2">
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </button>
              <div className="bg-ced-50 rounded-lg p-3">
                <p className="text-xs font-medium text-ced-800">CED Platform v1.0</p>
                <p className="text-[10px] text-ced-600 mt-0.5">Centre for Entrepreneurship Development</p>
              </div>
            </div>
          </aside>
        </>
      )}
    </>
  )
}
