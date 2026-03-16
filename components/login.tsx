'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { useAuth } from './auth-context'
import { BookOpen } from 'lucide-react'

const STUDENTS = ['Chigozie', 'Blessing', 'Ozioma']

export default function Login() {
  const [selectedStudent, setSelectedStudent] = useState<string | null>(null)
  const { login } = useAuth()

  const handleLogin = (student: string) => {
    login(student)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-slate-800 border-slate-700 shadow-2xl">
        <div className="p-8">
          {/* Header */}
          <div className="flex items-center justify-center mb-8">
            <BookOpen className="w-8 h-8 text-indigo-400 mr-3" />
            <div>
              <h1 className="text-3xl font-bold text-white">Like Minds</h1>
              <p className="text-sm text-slate-400">Study Together, Succeed Together</p>
            </div>
          </div>

          {/* Description */}
          <p className="text-center text-slate-300 mb-8">
            Welcome! Select your name to continue.
          </p>

          {/* Student Selection */}
          <div className="space-y-3">
            {STUDENTS.map((student) => (
              <Button
                key={student}
                onClick={() => handleLogin(student)}
                className="w-full py-6 text-lg font-semibold bg-indigo-600 hover:bg-indigo-700 text-white transition-all duration-200"
              >
                {student}
              </Button>
            ))}
          </div>

          {/* Footer */}
          <p className="text-center text-slate-500 text-xs mt-8">
            Your study progress is saved, so take it seriously. 🌝
          </p>
        </div>
      </Card>
    </div>
  )
}
