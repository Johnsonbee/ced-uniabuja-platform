import React from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import {
  GraduationCap,
  Users,
  Award,
  TrendingUp,
  BookOpen,
  Calendar,
  CheckCircle,
  ArrowRight,
} from 'lucide-react'

export function HomePage() {
  const features = [
    {
      icon: BookOpen,
      title: '25 Vocational Courses',
      description: 'Explore a diverse catalog of skills from web development to fashion design.',
    },
    {
      icon: Users,
      title: 'Structured Batches',
      description: 'Organized training cycles with clear start and end dates.',
    },
    {
      icon: Calendar,
      title: 'Easy Registration',
      description: 'Simple enrollment process for students into active training programs.',
    },
    {
      icon: Award,
      title: 'Score Management',
      description: 'Track practical, theory, and test scores with automatic total calculation.',
    },
    {
      icon: CheckCircle,
      title: 'Attendance Tracking',
      description: 'Digital attendance with session codes for accurate record keeping.',
    },
    {
      icon: TrendingUp,
      title: 'Analytics & Reports',
      description: 'Comprehensive dashboards for admins to monitor program performance.',
    },
  ]

  const stats = [
    { value: '25+', label: 'Vocational Skills' },
    { value: '1000+', label: 'Students Trained' },
    { value: '50+', label: 'Expert Facilitators' },
    { value: '95%', label: 'Completion Rate' },
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-16 lg:pt-32 lg:pb-24">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-up">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-ced-50 text-ced-700 text-sm font-medium mb-6">
                <span className="w-2 h-2 rounded-full bg-ced-500 animate-pulse" />
                Now Open for 2026 Cohort
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Build Your Future with{' '}
                <span className="text-ced-600">Entrepreneurship Skills</span>
              </h1>
              <p className="text-lg text-gray-600 mt-6 max-w-lg">
                Join the Centre for Entrepreneurship Development at UniAbuja. 
                Master vocational skills that open doors to self-reliance and success.
              </p>
              <div className="flex flex-wrap gap-4 mt-8">
                <Link to="/system-notice">
                  <Button size="lg" rightIcon={<ArrowRight className="w-4 h-4" />}>
                    Get Started
                  </Button>
                </Link>
                <Link to="/system-notice">
                  <Button variant="outline" size="lg">
                    Sign In
                  </Button>
                </Link>
              </div>
            </div>
            <div className="hidden lg:block relative">
              <div className="absolute inset-0 bg-ced-100 rounded-3xl transform rotate-3" />
              <div className="relative bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: 'Web Development', color: 'bg-ced-50 text-ced-700' },
                    { label: 'Graphic Design', color: 'bg-emerald-50 text-emerald-700' },
                    { label: 'Data Analytics', color: 'bg-purple-50 text-purple-700' },
                    { label: 'Fashion Design', color: 'bg-amber-50 text-amber-700' },
                    { label: 'Bag Making', color: 'bg-rose-50 text-rose-700' },
                    { label: 'Photography', color: 'bg-cyan-50 text-cyan-700' },
                  ].map((item, i) => (
                    <div
                      key={i}
                      className={`${item.color} rounded-xl p-4 text-center font-medium text-sm`}
                    >
                      {item.label}
                    </div>
                  ))}
                </div>
                <div className="mt-4 p-4 bg-gray-50 rounded-xl">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium text-gray-700">CED Cohort 2026</span>
                    <span className="text-xs text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">Open</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-ced-500 h-2 rounded-full" style={{ width: '65%' }} />
                  </div>
                  <div className="flex justify-between mt-2 text-xs text-gray-500">
                    <span>156 enrolled</span>
                    <span>Capacity: 240</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <p className="text-3xl lg:text-4xl font-bold text-ced-600">{stat.value}</p>
                <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">Everything You Need</h2>
            <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
              A complete platform designed to manage vocational training from enrollment to certification.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <div
                key={i}
                className="group p-6 bg-white rounded-2xl border border-gray-100 hover:border-ced-200 hover:shadow-lg transition-all duration-300"
              >
                <div className="w-12 h-12 bg-ced-50 rounded-xl flex items-center justify-center mb-4 group-hover:bg-ced-100 transition-colors">
                  <feature.icon className="w-6 h-6 text-ced-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-500">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="bg-ced-900 rounded-3xl p-8 lg:p-16 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0aDR2NGgtNHptLTYgNmg0djRoLTR6bS02LTZoNHY0aC00em0tNiA2aDR2NGgtNHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-50" />
            <div className="relative">
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
                Ready to Start Your Journey?
              </h2>
              <p className="text-ced-200 max-w-xl mx-auto mb-8">
                Join thousands of students who have transformed their careers through CED vocational training programs.
              </p>
              <Link to="/system-notice">
                <Button size="lg" className="bg-white text-ced-900 hover:bg-gray-100">
                  Register Now
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 py-12">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-ced-600 rounded-lg flex items-center justify-center">
                <GraduationCap className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900">CED UniAbuja</p>
                <p className="text-xs text-gray-500">Centre for Entrepreneurship Development</p>
              </div>
            </div>
            <p className="text-sm text-gray-400">
              © {new Date().getFullYear()} All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
