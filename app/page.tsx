'use client'

import { useAuth } from '@/components/auth-context'
import Login from '@/components/login'
import StudyTimetable from '@/components/study-timetable'
import Leaderboard from '@/components/leaderboard'
import { Button } from '@/components/ui/button'
import { BookOpen, LogOut } from 'lucide-react'

export default function Home() {
  const { currentUser, logout, isLoading } = useAuth()

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <div className="animate-pulse">
          <div className="text-white text-center">
            <BookOpen className="w-12 h-12 mx-auto mb-4 text-indigo-400" />
            <p className="text-lg">Loading Like Minds...</p>
          </div>
        </div>
      </div>
    )
  }

  if (!currentUser) {
    return <Login />
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-indigo-400" />
            <div>
              <h1 className="text-4xl font-bold text-white">Like Minds</h1>
              <p className="text-sm text-slate-400">Study Together, Succeed Together</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm text-slate-400">Logged in as</p>
              <p className="text-lg font-semibold text-indigo-400">{currentUser}</p>
            </div>
            <Button
              onClick={logout}
              variant="ghost"
              className="text-slate-300 hover:text-white hover:bg-slate-700"
              size="sm"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Timetable - 3 columns */}
          <div className="lg:col-span-3">
            <StudyTimetable selectedStudent={currentUser} />
          </div>
          {/* Leaderboard - 1 column */}
          <div className="lg:col-span-1">
            <Leaderboard />
          </div>
        </div>
      </div>
    </main>
  )
}
