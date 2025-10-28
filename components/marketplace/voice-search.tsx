"use client"

import type React from "react"

import { Mic, Search, X } from "lucide-react"
import { useState, useRef } from "react"

interface VoiceSearchProps {
  onSearch: (query: string) => void
}

export default function VoiceSearch({ onSearch }: VoiceSearchProps) {
  const [isListening, setIsListening] = useState(false)
  const [searchInput, setSearchInput] = useState("")
  const recognitionRef = useRef<any>(null)

  const startVoiceSearch = () => {
    if (!("webkitSpeechRecognition" in window) && !("SpeechRecognition" in window)) {
      alert("Voice search is not supported in your browser. Please use Chrome, Edge, or Safari.")
      return
    }

    const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition
    recognitionRef.current = new SpeechRecognition()
    recognitionRef.current.continuous = false
    recognitionRef.current.interimResults = false
    recognitionRef.current.lang = "en-US"

    recognitionRef.current.onstart = () => {
      setIsListening(true)
    }

    recognitionRef.current.onresult = (event: any) => {
      const transcript = Array.from(event.results)
        .map((result: any) => result[0].transcript)
        .join("")

      setSearchInput(transcript)
      onSearch(transcript)
    }

    recognitionRef.current.onerror = (event: any) => {
      console.error("Speech recognition error:", event.error)
      setIsListening(false)
    }

    recognitionRef.current.onend = () => {
      setIsListening(false)
    }

    recognitionRef.current.start()
  }

  const stopVoiceSearch = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop()
      setIsListening(false)
    }
  }

  const handleTextSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setSearchInput(value)
    onSearch(value)
  }

  const clearSearch = () => {
    setSearchInput("")
    onSearch("")
  }

  return (
    <section className="section-padding bg-primary/5 border-b border-neutral">
      <div className="container-max">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-foreground mb-6 text-center">Search for Products</h2>

          <div className="flex gap-3">
            {/* Text Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-dark" />
              <input
                type="text"
                placeholder="Search for organic produce, handmade items, recycled goods..."
                value={searchInput}
                onChange={handleTextSearch}
                className="w-full pl-12 pr-10 py-3 bg-background border border-neutral rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
              {searchInput && (
                <button
                  onClick={clearSearch}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-dark hover:text-foreground"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Voice Search Button */}
            <button
              onClick={isListening ? stopVoiceSearch : startVoiceSearch}
              className={`px-6 py-3 rounded-lg font-semibold flex items-center gap-2 transition-all ${
                isListening
                  ? "bg-red-500 text-white hover:bg-red-600 animate-pulse"
                  : "bg-primary text-white hover:bg-primary-light"
              }`}
            >
              <Mic className="w-5 h-5" />
              <span className="hidden sm:inline">{isListening ? "Listening..." : "Voice"}</span>
            </button>
          </div>

          <p className="text-sm text-neutral-dark mt-3 text-center">
            Tip: Use voice search to find products by speaking in your preferred language
          </p>
        </div>
      </div>
    </section>
  )
}
