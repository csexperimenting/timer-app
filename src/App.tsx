import { useState, useEffect } from 'react'
import './App.css'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Plus, Play, Pause, RotateCcw, Trash2 } from 'lucide-react'

interface Timer {
  id: number
  title: string
  totalSeconds: number
  remainingSeconds: number
  isRunning: boolean
}

function App() {
  const [timers, setTimers] = useState<Timer[]>([])
  const [newTimerTitle, setNewTimerTitle] = useState('')
  const [newTimerMinutes, setNewTimerMinutes] = useState('')
  const [newTimerSeconds, setNewTimerSeconds] = useState('')

  useEffect(() => {
    const interval = setInterval(() => {
      setTimers(prevTimers =>
        prevTimers.map(timer => {
          if (timer.isRunning && timer.remainingSeconds > 0) {
            return { ...timer, remainingSeconds: timer.remainingSeconds - 1 }
          }
          if (timer.isRunning && timer.remainingSeconds === 0) {
            return { ...timer, isRunning: false }
          }
          return timer
        })
      )
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  const addTimer = () => {
    if (!newTimerTitle.trim()) return

    const minutes = parseInt(newTimerMinutes) || 0
    const seconds = parseInt(newTimerSeconds) || 0
    const totalSeconds = minutes * 60 + seconds

    if (totalSeconds <= 0) return

    const newTimer: Timer = {
      id: Date.now(),
      title: newTimerTitle,
      totalSeconds,
      remainingSeconds: totalSeconds,
      isRunning: false
    }

    setTimers([...timers, newTimer])
    setNewTimerTitle('')
    setNewTimerMinutes('')
    setNewTimerSeconds('')
  }

  const toggleTimer = (id: number) => {
    setTimers(timers.map(timer =>
      timer.id === id ? { ...timer, isRunning: !timer.isRunning } : timer
    ))
  }

  const resetTimer = (id: number) => {
    setTimers(timers.map(timer =>
      timer.id === id
        ? { ...timer, remainingSeconds: timer.totalSeconds, isRunning: false }
        : timer
    ))
  }

  const deleteTimer = (id: number) => {
    setTimers(timers.filter(timer => timer.id !== id))
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">Timer Manager</h1>

        <Card className="mb-8 shadow-lg">
          <CardHeader>
            <CardTitle className="text-xl">Add New Timer</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-4">
              <Input
                type="text"
                placeholder="Timer title"
                value={newTimerTitle}
                onChange={(e) => setNewTimerTitle(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addTimer()}
                className="text-lg"
              />
              <div className="flex gap-4">
                <div className="flex-1">
                  <Input
                    type="number"
                    placeholder="Minutes"
                    value={newTimerMinutes}
                    onChange={(e) => setNewTimerMinutes(e.target.value)}
                    min="0"
                    className="text-lg"
                  />
                </div>
                <div className="flex-1">
                  <Input
                    type="number"
                    placeholder="Seconds"
                    value={newTimerSeconds}
                    onChange={(e) => setNewTimerSeconds(e.target.value)}
                    min="0"
                    max="59"
                    className="text-lg"
                  />
                </div>
                <Button onClick={addTimer} className="px-6" size="lg">
                  <Plus className="mr-2" size={20} />
                  Add Timer
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {timers.map(timer => (
            <Card
              key={timer.id}
              className={`shadow-lg transition-all ${
                timer.remainingSeconds === 0
                  ? 'bg-red-50 border-red-300'
                  : timer.isRunning
                  ? 'bg-green-50 border-green-300'
                  : 'bg-white'
              }`}
            >
              <CardHeader>
                <CardTitle className="text-lg truncate">{timer.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center mb-4">
                  <div className={`text-5xl font-bold ${
                    timer.remainingSeconds === 0 ? 'text-red-600' : 'text-gray-800'
                  }`}>
                    {formatTime(timer.remainingSeconds)}
                  </div>
                  {timer.remainingSeconds === 0 && (
                    <div className="text-red-600 font-semibold mt-2 text-lg">Time's Up!</div>
                  )}
                </div>
                <div className="flex gap-2 justify-center">
                  <Button
                    onClick={() => toggleTimer(timer.id)}
                    variant={timer.isRunning ? 'secondary' : 'default'}
                    size="sm"
                    disabled={timer.remainingSeconds === 0}
                  >
                    {timer.isRunning ? (
                      <>
                        <Pause size={16} className="mr-1" />
                        Pause
                      </>
                    ) : (
                      <>
                        <Play size={16} className="mr-1" />
                        Start
                      </>
                    )}
                  </Button>
                  <Button
                    onClick={() => resetTimer(timer.id)}
                    variant="outline"
                    size="sm"
                  >
                    <RotateCcw size={16} className="mr-1" />
                    Reset
                  </Button>
                  <Button
                    onClick={() => deleteTimer(timer.id)}
                    variant="destructive"
                    size="sm"
                  >
                    <Trash2 size={16} className="mr-1" />
                    Delete
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {timers.length === 0 && (
          <div className="text-center text-gray-500 mt-12">
            <p className="text-xl">No timers yet. Add one above to get started!</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
