import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { Play, SkipBack, SkipForward, Pause } from "lucide-react"
import { useState, useRef } from "react"

// 秒数を「分:秒」の形式に変換する便利関数
const formatTime = (time: number) => {
  if (isNaN(time)) return "0:00"
  const minutes = Math.floor(time / 60)
  const seconds = Math.floor(time % 60)
  // 秒が1桁のときは頭に0をつける (例: 1:05)
  return `${minutes}:${seconds.toString().padStart(2, '0')}`
}

export default function App() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0) // 現在の再生位置
  const [duration, setDuration] = useState(0)       // 曲の長さ
  
  const audioRef = useRef<HTMLAudioElement>(null)

  // 再生・一時停止の切り替え
  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current?.pause()
    } else {
      audioRef.current?.play()
    }
    setIsPlaying(!isPlaying)
  }

  // 曲が再生されるたびに呼び出される（スライダーの位置を更新）
  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime)
    }
  }

  // 曲の読み込みが終わったら、全体の長さをセットする
  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration)
    }
  }

  // スライダーを動かした時に、曲の位置を変える（シーク）
  const handleSliderChange = (value: number[]) => {
    const newTime = value[0]
    setCurrentTime(newTime)
    if (audioRef.current) {
      audioRef.current.currentTime = newTime
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-100 p-4">
      <Card className="w-full max-w-sm shadow-xl">
        <CardContent className="flex flex-col items-center gap-6 p-6">
          
          {/* audioタグにイベントを追加 */}
          <audio 
            ref={audioRef} 
            src="/music.mp3" // ※ご自身のファイル名に合わせてください（wavでもmp3でもOK）
            onTimeUpdate={handleTimeUpdate}
            onLoadedMetadata={handleLoadedMetadata}
            onEnded={() => setIsPlaying(false)} // 曲が終わったら停止アイコンに戻す
          />

          {/* 変更後: 画像タグにする */}
          <div className="h-64 w-64 overflow-hidden rounded-xl shadow-md">
            <img 
              src="/cover.jpg" 
              alt="Album Cover" 
              className="h-full w-full object-cover"
            />
          </div>

          <div className="text-center">
            <h2 className="text-xl font-bold text-zinc-900">My Favorite Song</h2>
            <p className="text-sm text-zinc-500">Local WAV File</p>
          </div>

          {/* スライダーと時間表示 */}
          <div className="w-full space-y-2">
            <Slider 
              value={[currentTime]} 
              max={duration} 
              step={0.1} 
              onValueChange={handleSliderChange}
              className="w-full cursor-pointer" 
            />
            <div className="flex justify-between text-xs text-zinc-400">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <Button variant="ghost" size="icon" className="h-12 w-12">
              <SkipBack className="h-6 w-6" />
            </Button>

            <Button 
              size="icon" 
              className="h-16 w-16 rounded-full shadow-lg transition-transform active:scale-95"
              onClick={togglePlay}
            >
              {isPlaying ? (
                <Pause className="h-8 w-8" />
              ) : (
                <Play className="h-8 w-8 ml-1" />
              )}
            </Button>

            <Button variant="ghost" size="icon" className="h-12 w-12">
              <SkipForward className="h-6 w-6" />
            </Button>
          </div>

        </CardContent>
      </Card>
    </div>
  )
}