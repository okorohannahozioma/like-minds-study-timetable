'use client'

import { useState, useEffect } from 'react'
import { Card } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import DayCard from './day-card'

interface StudyTimetableProps {
  selectedStudent: string
}

export const timetableData = [
  {
    day: 'Sunday',
    dayType: 'Study Day',
    sessions: [
      { time: '8:00 - 10:00', course: 'GST 111 Communication in English', activity: 'Deep reading and summaries' },
      { time: '10:30 - 12:30', course: 'ECO 101 Principles of Economics', activity: 'Study concepts and examples' },
      { time: '2:00 - 3:30', course: 'SOC 101 Introduction to Sociology', activity: 'Review theories and definitions' },
      { time: '8:00 - 11:00', course: 'GST, ECO, SOC', activity: 'Night revision and summary notes' },
    ],
  },
  {
    day: 'Monday',
    dayType: 'Test Day',
    sessions: [
      { time: '1:00 - 2:00', course: 'GST, ECO, SOC', activity: 'Simulated exam with past questions' },
      { time: '2:00 - 3:00', course: 'GST, ECO, SOC', activity: 'Mark answers together' },
      { time: '3:00 - 4:00', course: 'GST, ECO, SOC', activity: 'Explanations and corrections' },
      { time: '8:00 - 11:00', course: 'Weak areas', activity: 'Light revision after discussion' },
    ],
  },
  {
    day: 'Tuesday',
    dayType: 'Study Day',
    sessions: [
      { time: '8:00 - 10:00', course: 'LIS 111 Introduction to Library and Information Science', activity: 'Deep reading and notes' },
      { time: '10:30 - 12:30', course: 'LIS 114 Introduction to Digital Libraries', activity: 'Study concepts and examples' },
      { time: '2:00 - 3:30', course: 'LIS 112 Basic Skills for Library and Information Work', activity: 'Review notes' },
      { time: '8:00 - 11:00', course: 'LIS courses', activity: 'Night revision' },
    ],
  },
  {
    day: 'Wednesday',
    dayType: 'Test Day',
    sessions: [
      { time: '1:00 - 2:00', course: 'LIS 111, LIS 114, LIS 112', activity: 'Simulated exam practice' },
      { time: '2:00 - 3:00', course: 'LIS courses', activity: 'Mark answers together' },
      { time: '3:00 - 4:00', course: 'LIS courses', activity: 'Discuss explanations' },
      { time: '8:00 - 11:00', course: 'Difficult LIS topics', activity: 'Night revision' },
    ],
  },
  {
    day: 'Thursday',
    dayType: 'Study Day',
    sessions: [
      { time: '8:00 - 10:00', course: 'UPH LIS 102 Information in Library and Society', activity: 'Deep reading' },
      { time: '10:30 - 12:30', course: 'GST revision', activity: 'Review notes and practice answers' },
      { time: '2:00 - 3:30', course: 'ECO revision', activity: 'Focus on difficult areas' },
      { time: '8:00 - 11:00', course: 'Same courses', activity: 'Night revision' },
    ],
  },
  {
    day: 'Friday',
    dayType: 'Test Day',
    sessions: [
      { time: '1:00 - 2:00', course: 'UPH LIS 102, GST, ECO', activity: 'Past question simulation' },
      { time: '2:00 - 3:00', course: 'UPH LIS 102, GST, ECO', activity: 'Mark answers together' },
      { time: '3:00 - 4:00', course: 'UPH LIS 102, GST, ECO', activity: 'Discussion and explanations' },
      { time: '8:00 - 11:00', course: 'Weak topics', activity: 'Light revision' },
    ],
  },
  {
    day: 'Saturday',
    dayType: 'Personal Study Day',
    sessions: [
      { time: '8:00 - 10:00', course: 'SOC revision', activity: 'Review definitions and theories' },
      { time: '10:30 - 12:30', course: 'LIS courses revision', activity: 'Go over summaries' },
      { time: '2:00 - 3:30', course: 'Any weak course', activity: 'Personal revision' },
      { time: '8:00 - 11:00', course: 'Any course', activity: 'Light reading and recap' },
    ],
  },
]

export default function StudyTimetable({ selectedStudent }: StudyTimetableProps) {
  const [completions, setCompletions] = useState<Record<string, Record<number, boolean>>>({})

  // Load completions from localStorage
  useEffect(() => {
    const stored = localStorage.getItem(`completions-${selectedStudent}`)
    if (stored) {
      setCompletions(JSON.parse(stored))
    }
  }, [selectedStudent])

  const toggleCompletion = (dayIndex: number, sessionIndex: number) => {
    const key = `${dayIndex}-${sessionIndex}`
    const currentDay = completions[dayIndex] || {}
    const updated = { ...currentDay, [sessionIndex]: !currentDay[sessionIndex] }
    const newCompletions = { ...completions, [dayIndex]: updated }
    setCompletions(newCompletions)
    localStorage.setItem(`completions-${selectedStudent}`, JSON.stringify(newCompletions))
  }

  const calculateProgress = () => {
    let completed = 0
    let total = 0
    Object.values(completions).forEach((day) => {
      Object.values(day).forEach((done) => {
        if (done) completed++
      })
    })
    timetableData.forEach((day) => {
      total += day.sessions.length
    })
    return total === 0 ? 0 : Math.round((completed / total) * 100)
  }

  const progress = calculateProgress()

  return (
    <div className="space-y-6">
      {/* Progress Overview */}
      <Card className="p-6 border-0 shadow-md bg-slate-800 border-slate-700">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-white">{selectedStudent}'s Weekly Progress</h2>
          <Badge variant="secondary" className="text-lg px-4 py-2 bg-indigo-600 text-white">
            {progress}%
          </Badge>
        </div>
        <div className="w-full bg-slate-700 rounded-full h-3">
          <div
            className="bg-indigo-500 h-3 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </Card>

      {/* Days Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {timetableData.map((day, dayIndex) => (
          <DayCard
            key={dayIndex}
            day={day}
            dayIndex={dayIndex}
            completions={completions[dayIndex] || {}}
            onToggleCompletion={(sessionIndex) => toggleCompletion(dayIndex, sessionIndex)}
          />
        ))}
      </div>
    </div>
  )
}
