"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Play, Pause, Volume2, Maximize, Clock, CheckCircle } from "lucide-react"

interface VideoLesson {
  id: string
  title: string
  duration: string
  description: string
  videoUrl: string
  completed: boolean
}

interface VideoPlayerProps {
  lesson: VideoLesson
  onComplete: (lessonId: string) => void
}

export function VideoPlayer({ lesson, onComplete }: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState("0:00")

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying)
    // In a real implementation, this would control the actual video player
  }

  const handleComplete = () => {
    onComplete(lesson.id)
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <CardTitle className="text-xl">{lesson.title}</CardTitle>
            <div className="flex items-center space-x-2">
              <Badge variant="outline" className="flex items-center space-x-1">
                <Clock className="h-3 w-3" />
                <span>{lesson.duration}</span>
              </Badge>
              {lesson.completed && (
                <Badge className="flex items-center space-x-1 bg-green-100 text-green-800">
                  <CheckCircle className="h-3 w-3" />
                  <span>Tugallangan</span>
                </Badge>
              )}
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Video Player Placeholder */}
        <div className="relative aspect-video bg-black rounded-lg overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/20 to-primary/5">
            <div className="text-center space-y-4">
              <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto">
                <Play className="w-8 h-8 text-primary ml-1" />
              </div>
              <p className="text-sm text-muted-foreground">Video dars bu yerda ko'rsatiladi</p>
            </div>
          </div>

          {/* Video Controls */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
            <div className="flex items-center justify-between text-white">
              <div className="flex items-center space-x-3">
                <Button size="sm" variant="ghost" onClick={handlePlayPause} className="text-white hover:bg-white/20">
                  {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                </Button>
                <span className="text-sm">
                  {currentTime} / {lesson.duration}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <Button size="sm" variant="ghost" className="text-white hover:bg-white/20">
                  <Volume2 className="h-4 w-4" />
                </Button>
                <Button size="sm" variant="ghost" className="text-white hover:bg-white/20">
                  <Maximize className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="space-y-3">
          <h3 className="font-semibold">Dars haqida</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">{lesson.description}</p>
        </div>

        {/* Action Button */}
        {!lesson.completed && (
          <Button onClick={handleComplete} className="w-full">
            <CheckCircle className="mr-2 h-4 w-4" />
            Darsni tugallangan deb belgilash
          </Button>
        )}
      </CardContent>
    </Card>
  )
}
