'use client'

import { useState, useRef, useEffect } from 'react'
import { Mic, ImageIcon, Sparkles, Loader2 } from 'lucide-react'

export default function TaskInput({
  onBreakdown,
  isLoading,
}: {
  onBreakdown: (result: { goal: string; tasks: any[] }) => void
  isLoading: boolean
}) {
  const [goal, setGoal] = useState('')
  const [isRecording, setIsRecording] = useState(false)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [inputMode, setInputMode] = useState<'text' | 'voice' | 'image'>('text')
  const recognitionRef = useRef<any>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
      if (SpeechRecognition) {
        recognitionRef.current = new SpeechRecognition()
        recognitionRef.current.continuous = false
        recognitionRef.current.interimResults = false
        recognitionRef.current.lang = 'en-US'

        recognitionRef.current.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript
          setGoal(transcript)
          setIsRecording(false)
        }

        recognitionRef.current.onerror = () => {
          setIsRecording(false)
        }

        recognitionRef.current.onend = () => {
          setIsRecording(false)
        }
      }
    }
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!goal.trim() || isLoading) return

    onBreakdown({ goal: goal.trim(), tasks: [] })
  }

  const toggleRecording = () => {
    if (!recognitionRef.current) {
      alert('Voice input is not supported in this browser. Try Chrome or Edge.')
      return
    }

    if (isRecording) {
      recognitionRef.current?.stop()
      setIsRecording(false)
    } else {
      setInputMode('voice')
      setImagePreview(null)
      recognitionRef.current?.start()
      setIsRecording(true)
    }
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = () => {
      setImagePreview(reader.result as string)
      setInputMode('image')
    }
    reader.readAsDataURL(file)
  }

  const handleImageSubmit = async () => {
    if (!imagePreview) return

    onBreakdown({ goal: 'Analyzing image...', tasks: [] })

    try {
      const base64 = imagePreview.split(',')[1]
      const blob = await (await fetch(`data:image/jpeg;base64,${base64}`)).blob()
      const form = new FormData()
      form.append('image', blob, 'image.jpg')

      const res = await fetch('/api/ai/image', {
        method: 'POST',
        body: form,
      })

      const result = await res.json()
      if (result.tasks) onBreakdown(result)
    } catch {
      // fallback
    }
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto">
      <div className="relative">
        <div className="flex items-center gap-2 bg-white rounded-2xl border border-gray-200 shadow-sm focus-within:border-gray-400 focus-within:shadow-md transition-all">
          {inputMode === 'voice' && isRecording && (
            <div className="pl-4 flex items-center gap-2">
              <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
              <span className="text-sm text-red-600 font-medium">Listening...</span>
            </div>
          )}

          <input
            type="text"
            value={goal}
            onChange={(e) => {
              setGoal(e.target.value)
              setInputMode('text')
            }}
            placeholder="What do you want to accomplish?"
            className="flex-1 px-4 py-4 bg-transparent outline-none text-lg text-gray-900 placeholder:text-gray-400"
            disabled={isLoading}
          />

          <button
            type="button"
            onClick={toggleRecording}
            className={`p-3 mx-1 rounded-xl transition-all ${
              isRecording
                ? 'bg-red-100 text-red-600'
                : 'hover:bg-gray-100 text-gray-400 hover:text-gray-600'
            }`}
            title="Voice input"
          >
            <Mic size={20} />
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="p-3 mx-1 rounded-xl hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-all"
            title="Upload image"
          >
            <ImageIcon size={20} />
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="hidden"
          />

          <button
            type="submit"
            disabled={!goal.trim() || isLoading}
            className="m-1 px-4 py-2 bg-gray-900 text-white rounded-xl font-medium hover:bg-gray-800 disabled:opacity-30 disabled:cursor-not-allowed transition-all flex items-center gap-2"
          >
            {isLoading ? (
              <Loader2 size={18} className="animate-spin" />
            ) : (
              <Sparkles size={18} />
            )}
            <span className="hidden sm:inline">Break down</span>
          </button>
        </div>

        {imagePreview && (
          <div className="mt-3 relative inline-block">
            <img
              src={imagePreview}
              alt="Uploaded"
              className="max-h-40 rounded-xl border border-gray-200"
            />
            <button
              type="button"
              onClick={() => {
                setImagePreview(null)
                setInputMode('text')
              }}
              className="absolute -top-2 -right-2 bg-gray-900 text-white rounded-full p-1"
            >
              ×
            </button>
            {inputMode === 'image' && (
              <button
                type="button"
                onClick={handleImageSubmit}
                disabled={isLoading}
                className="mt-2 w-full py-2 bg-gray-900 text-white rounded-xl font-medium hover:bg-gray-800 disabled:opacity-30"
              >
                {isLoading ? 'Analyzing...' : 'Break down from image'}
              </button>
            )}
          </div>
        )}
      </div>

      <div className="mt-4 flex flex-wrap gap-2 justify-center">
        {['Plan a trip to Japan', 'Launch a SaaS product', 'Learn machine learning', 'Organize a birthday party'].map(
          (prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => {
                setGoal(prompt)
                setInputMode('text')
              }}
              className="px-3 py-1.5 text-sm text-gray-500 bg-gray-50 rounded-full hover:bg-gray-100 transition-colors"
            >
              {prompt}
            </button>
          )
        )}
      </div>
    </form>
  )
}
