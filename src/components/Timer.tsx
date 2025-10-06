import React, { useState, useEffect, useCallback } from 'react'
import { useKV } from '@github/spark/hooks'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Slider } from '@/components/ui/slider'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Play, Pause, ArrowCounterClockwise, SpeakerHigh, SpeakerX, Clock } from '@phosphor-icons/react'
import { createConfetti } from '@/lib/confetti'
import { SoundManager } from '@/lib/sound'

interface TimerState {
  totalTime: number
  remainingTime: number
  isRunning: boolean
  isCompleted: boolean
}

const PRESET_TIMES = [
  { label: '1分', minutes: 1 },
  { label: '3分', minutes: 3 },
  { label: '5分', minutes: 5 },
  { label: '10分', minutes: 10 },
  { label: '15分', minutes: 15 },
  { label: '20分', minutes: 20 }
]

const SOUND_OPTIONS = [
  { id: 'chime', name: 'チャイム' },
  { id: 'applause', name: '拍手' },
  { id: 'fanfare', name: 'ファンファーレ' },
  { id: 'ding', name: 'ベル' }
]

export function Timer() {
  const [timerState, setTimerState] = useState<TimerState>({
    totalTime: 300, // 5 minutes default
    remainingTime: 300,
    isRunning: false,
    isCompleted: false
  })
  
  const [customMinutes, setCustomMinutes] = useState(5)
  const [customSeconds, setCustomSeconds] = useState(0)
  const [volume, setVolume] = useKV<number[]>('timer-volume', [70])
  const [isMuted, setIsMuted] = useKV<boolean>('timer-muted', false)
  const [selectedSound, setSelectedSound] = useKV<string>('timer-sound', 'chime')
  const [soundManager] = useState(() => new SoundManager())

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const setPresetTime = (minutes: number) => {
    const totalSeconds = minutes * 60
    setTimerState({
      totalTime: totalSeconds,
      remainingTime: totalSeconds,
      isRunning: false,
      isCompleted: false
    })
    setCustomMinutes(minutes)
    setCustomSeconds(0)
  }

  const setCustomTime = () => {
    const totalSeconds = customMinutes * 60 + customSeconds
    if (totalSeconds > 0) {
      setTimerState({
        totalTime: totalSeconds,
        remainingTime: totalSeconds,
        isRunning: false,
        isCompleted: false
      })
    }
  }

  const startTimer = () => {
    setTimerState(prev => ({ ...prev, isRunning: true, isCompleted: false }))
  }

  const pauseTimer = () => {
    setTimerState(prev => ({ ...prev, isRunning: false }))
  }

  const resetTimer = () => {
    setTimerState(prev => ({
      ...prev,
      remainingTime: prev.totalTime,
      isRunning: false,
      isCompleted: false
    }))
  }

  const handleTimerComplete = useCallback(() => {
    setTimerState(prev => ({ ...prev, isRunning: false, isCompleted: true }))
    
    if (!isMuted && selectedSound && volume && volume.length > 0) {
      soundManager.playSound(selectedSound, volume[0] / 100)
    }
    
    createConfetti()
  }, [isMuted, selectedSound, volume, soundManager])

  useEffect(() => {
    let interval: NodeJS.Timeout
    
    if (timerState.isRunning && timerState.remainingTime > 0) {
      interval = setInterval(() => {
        setTimerState(prev => {
          if (prev.remainingTime <= 1) {
            handleTimerComplete()
            return { ...prev, remainingTime: 0 }
          }
          return { ...prev, remainingTime: prev.remainingTime - 1 }
        })
      }, 1000)
    }

    return () => clearInterval(interval)
  }, [timerState.isRunning, timerState.remainingTime, handleTimerComplete])

  const getTimerColor = () => {
    if (timerState.isCompleted) return 'text-accent'
    if (timerState.remainingTime <= 60) return 'text-destructive'
    if (timerState.remainingTime <= 300) return 'text-amber-500'
    return 'text-primary'
  }

  const getProgress = () => {
    return ((timerState.totalTime - timerState.remainingTime) / timerState.totalTime) * 100
  }

  return (
    <div className="w-full max-w-2xl mx-auto p-6 space-y-8">
      <div className="text-center space-y-2">
        <div className="flex items-center justify-center gap-2 text-muted-foreground">
          <Clock size={24} />
          <h1 className="text-2xl font-semibold">ワークショップタイマー</h1>
        </div>
        <p className="text-sm text-muted-foreground">
          集中力を高めて、楽しく時間管理
        </p>
      </div>

      <Card className="p-8 text-center space-y-6">
        <div className="space-y-4">
          <div className={`text-6xl md:text-8xl font-bold tabular-nums ${getTimerColor()}`}>
            {formatTime(timerState.remainingTime)}
          </div>
          
          <div className="w-full bg-secondary rounded-full h-2">
            <div 
              className="bg-primary h-2 rounded-full transition-all duration-1000"
              style={{ width: `${getProgress()}%` }}
            />
          </div>

          <div className="flex items-center justify-center gap-2">
            {timerState.isCompleted && (
              <Badge variant="default" className="bg-accent text-accent-foreground">
                完了！
              </Badge>
            )}
            {timerState.isRunning && (
              <Badge variant="outline">実行中</Badge>
            )}
          </div>
        </div>

        <div className="flex items-center justify-center gap-4">
          <Button
            size="lg"
            onClick={timerState.isRunning ? pauseTimer : startTimer}
            className="min-w-24"
            disabled={timerState.remainingTime === 0 && !timerState.isCompleted}
          >
            {timerState.isRunning ? (
              <>
                <Pause size={20} />
                一時停止
              </>
            ) : (
              <>
                <Play size={20} />
                スタート
              </>
            )}
          </Button>

          <Button
            variant="outline"
            size="lg"
            onClick={resetTimer}
          >
            <ArrowCounterClockwise size={20} />
            リセット
          </Button>
        </div>
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="p-6 space-y-4">
          <h3 className="font-semibold">プリセット時間</h3>
          <div className="grid grid-cols-2 gap-2">
            {PRESET_TIMES.map((preset) => (
              <Button
                key={preset.minutes}
                variant="outline"
                size="sm"
                onClick={() => setPresetTime(preset.minutes)}
                disabled={timerState.isRunning}
              >
                {preset.label}
              </Button>
            ))}
          </div>
        </Card>

        <Card className="p-6 space-y-4">
          <h3 className="font-semibold">カスタム時間</h3>
          <div className="flex items-end gap-2">
            <div className="flex-1">
              <Label htmlFor="custom-minutes">分</Label>
              <Input
                id="custom-minutes"
                type="number"
                min="0"
                max="99"
                value={customMinutes}
                onChange={(e) => setCustomMinutes(Math.max(0, parseInt(e.target.value) || 0))}
                disabled={timerState.isRunning}
              />
            </div>
            <div className="flex-1">
              <Label htmlFor="custom-seconds">秒</Label>
              <Input
                id="custom-seconds"
                type="number"
                min="0"
                max="59"
                value={customSeconds}
                onChange={(e) => setCustomSeconds(Math.max(0, Math.min(59, parseInt(e.target.value) || 0)))}
                disabled={timerState.isRunning}
              />
            </div>
            <Button
              onClick={setCustomTime}
              disabled={timerState.isRunning}
            >
              設定
            </Button>
          </div>
        </Card>
      </div>

      <Card className="p-6 space-y-6">
        <h3 className="font-semibold">音の設定</h3>
        
        <div className="space-y-4">
          <div>
            <Label>完了音の種類</Label>
            <Select value={selectedSound || 'chime'} onValueChange={(value) => setSelectedSound(value)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {SOUND_OPTIONS.map((sound) => (
                  <SelectItem key={sound.id} value={sound.id}>
                    {sound.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label>音量</Label>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMuted(!isMuted)}
              >
                {isMuted ? <SpeakerX size={16} /> : <SpeakerHigh size={16} />}
              </Button>
            </div>
            <Slider
              value={volume || [70]}
              onValueChange={(value) => setVolume(value)}
              max={100}
              step={5}
              disabled={isMuted}
            />
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              if (!isMuted && selectedSound && volume && volume.length > 0) {
                soundManager.playSound(selectedSound, volume[0] / 100)
              }
            }}
            disabled={isMuted}
          >
            音をテスト
          </Button>
        </div>
      </Card>
    </div>
  )
}