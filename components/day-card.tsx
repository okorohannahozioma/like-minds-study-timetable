'use client'

import { Card } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { Clock, BookOpen } from 'lucide-react'

interface Session {
  time: string
  course: string
  activity: string
}

interface DayCardProps {
  day: {
    day: string
    dayType: string
    sessions: Session[]
  }
  dayIndex: number
  completions: Record<number, boolean>
  onToggleCompletion: (sessionIndex: number) => void
}

const getDayTypeColor = (dayType: string) => {
  switch (dayType) {
    case 'Study Day':
      return 'bg-blue-900 text-blue-300'
    case 'Test Day':
      return 'bg-orange-900 text-orange-300'
    case 'Personal Study Day':
      return 'bg-green-900 text-green-300'
    default:
      return 'bg-slate-700 text-slate-300'
  }
}

export default function DayCard({
  day,
  dayIndex,
  completions,
  onToggleCompletion,
}: DayCardProps) {
  const completedSessions = Object.values(completions).filter(Boolean).length
  const totalSessions = day.sessions.length

  return (
    <Card className="border-0 shadow-md overflow-hidden hover:shadow-lg transition-shadow bg-slate-800 border-slate-700">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 text-white p-4">
        <h3 className="text-xl font-bold mb-2">{day.day}</h3>
        <div className="flex items-center justify-between">
          <Badge className={`${getDayTypeColor(day.dayType)} border-0`}>
            {day.dayType}
          </Badge>
          <span className="text-sm font-medium">
            {completedSessions}/{totalSessions} completed
          </span>
        </div>
      </div>

      {/* Sessions */}
      <div className="p-4 space-y-3">
        {day.sessions.map((session, sessionIndex) => (
          <div key={sessionIndex} className="flex gap-3 p-3 rounded-lg bg-slate-700 hover:bg-slate-600 transition-colors">
            <Checkbox
              checked={completions[sessionIndex] || false}
              onCheckedChange={() => onToggleCompletion(sessionIndex)}
              className="mt-1 h-5 w-5 accent-indigo-500"
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <Clock className="w-4 h-4 text-indigo-400" />
                <span className="font-semibold text-white text-sm">{session.time}</span>
              </div>
              <p className="text-sm font-medium text-slate-200 mb-1">{session.course}</p>
              <div className="flex items-start gap-2">
                <BookOpen className="w-3 h-3 text-slate-400 mt-1 flex-shrink-0" />
                <p className="text-xs text-slate-400">{session.activity}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Footer Progress */}
      <div className="px-4 pb-4">
        <div className="w-full bg-slate-700 rounded-full h-2">
          <div
            className="bg-indigo-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${(completedSessions / totalSessions) * 100}%` }}
          />
        </div>
      </div>
    </Card>
  )
}
