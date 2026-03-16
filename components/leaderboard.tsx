'use client'

import { useState, useEffect } from 'react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { timetableData } from './study-timetable'
import { Trophy, Flame, Target } from 'lucide-react'
import { supabase } from '@/lib/supabaseClient'

interface LeaderboardData {
  student: string
  todayCompleted: number
  weekCompleted: number
  totalSessions: number
  weekPercentage: number
}

const STUDENTS = ['Chigozie', 'Blessing', 'Ozioma']
const TOTAL_SESSIONS = timetableData.reduce((sum, day) => sum + day.sessions.length, 0)

export default function Leaderboard() {
  const [leaderboard, setLeaderboard] = useState<LeaderboardData[]>([])

  const fetchAndCalculateScores = async () => {
    // 1. Fetch all progress for everyone in the group
    const { data, error } = await supabase
      .from('study_progress')
      .select('*')

    if (error) {
      console.error("Error fetching leaderboard:", error)
      return
    }

    const dayIndex = new Date().getDay() // 0 = Sunday, 1 = Monday, etc.

    const studentStats = STUDENTS.map((student) => {
      // Filter data for this specific student
      const studentData = data?.filter(row => row.user_name === student) || []
      
      // Calculate total for the week
      const weekCompleted = studentData.filter(row => row.is_completed).length

      // Calculate specifically for today
      // Our task_id format is "dayIndex-sessionIndex" (e.g. "0-1")
      const todayCompleted = studentData.filter(row => 
        row.is_completed && row.task_id.startsWith(`${dayIndex}-`)
      ).length

      return {
        student,
        todayCompleted,
        weekCompleted,
        totalSessions: TOTAL_SESSIONS,
        weekPercentage: TOTAL_SESSIONS === 0 ? 0 : Math.round((weekCompleted / TOTAL_SESSIONS) * 100),
      }
    })

    // Sort by week completed (descending)
    studentStats.sort((a, b) => b.weekCompleted - a.weekCompleted)
    setLeaderboard(studentStats)
  }

  useEffect(() => {
    // Initial fetch
    fetchAndCalculateScores()

    // REAL-TIME: Listen for any changes in the study_progress table
    const channel = supabase
      .channel('leaderboard-realtime')
      .on('postgres_changes', 
        { event: '*', schema: 'public', table: 'study_progress' }, 
        () => {
          // If anyone, anywhere updates a checkbox, recalculate everything
          fetchAndCalculateScores()
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [])

  const getMedalIcon = (position: number) => {
    if (position === 0) return '🥇'
    if (position === 1) return '🥈'
    if (position === 2) return '🥉'
    return ''
  }

  return (
    <Card className="bg-slate-800 border-slate-700 shadow-lg h-fit">
      <div className="p-6">
        <div className="flex items-center gap-2 mb-6">
          <Trophy className="w-6 h-6 text-amber-400" />
          <h3 className="text-xl font-bold text-white">Group Leaderboard</h3>
        </div>

        <div className="space-y-3">
          {leaderboard.map((entry, index) => (
            <div
              key={entry.student}
              className="bg-slate-700 rounded-lg p-4 flex items-center justify-between hover:bg-slate-600 transition-colors"
            >
              <div className="flex items-center gap-3 flex-1">
                <span className="text-2xl">{getMedalIcon(index)}</span>
                <div>
                  <p className="font-semibold text-white">{entry.student}</p>
                  <p className="text-sm text-slate-400">
                    {entry.weekCompleted} / {entry.totalSessions} sessions
                  </p>
                </div>
              </div>
              <div className="text-right">
                <Badge className="bg-indigo-600 text-white">{entry.weekPercentage}%</Badge>
                {index === 0 && entry.weekCompleted > 0 && (
                  <p className="text-xs text-amber-400 mt-1 font-semibold">Leading</p>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 pt-6 border-t border-slate-600">
          <div className="flex items-center gap-2 mb-4">
            <Flame className="w-5 h-5 text-orange-400" />
            <p className="text-sm font-semibold text-slate-300">Today's Progress</p>
          </div>
          <div className="space-y-2">
            {leaderboard.map((entry) => (
              <div key={`today-${entry.student}`} className="flex items-center justify-between text-sm">
                <span className="text-slate-300">{entry.student}</span>
                <span className="font-semibold text-indigo-400">
                  {entry.todayCompleted} sessions
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-slate-600 bg-slate-900 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Target className="w-4 h-4 text-green-400" />
            <p className="text-xs font-semibold text-green-400">Exam Mode</p>
          </div>
          <p className="text-xs text-slate-400">
            Real-time syncing active. Every tick matters!
          </p>
        </div>
      </div>
    </Card>
  )
}