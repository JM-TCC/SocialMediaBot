'use client'

import React, { useState } from 'react'
import { Image, Video, Play } from 'lucide-react'

interface MediaPreviewProps {
  file: File
}

export default function MediaPreview({ file }: MediaPreviewProps) {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false)
  const isVideo = file.type.startsWith('video/')
  const isImage = file.type.startsWith('image/')

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  return (
    <div className="relative bg-gray-100 rounded-lg overflow-hidden">
      <div className="p-4">
        <div className="flex items-center space-x-3 mb-3">
          {isImage ? (
            <Image className="h-5 w-5 text-blue-500" />
          ) : (
            <Video className="h-5 w-5 text-red-500" />
          )}
          <div>
            <p className="text-sm font-medium text-gray-900">{file.name}</p>
            <p className="text-xs text-gray-500">{formatFileSize(file.size)}</p>
          </div>
        </div>
        
        <div className="relative bg-white rounded-lg overflow-hidden">
          {isImage ? (
            <img
              src={URL.createObjectURL(file)}
              alt="Preview"
              className="w-full h-48 object-cover"
            />
          ) : (
            <div className="relative">
              <video
                src={URL.createObjectURL(file)}
                className="w-full h-48 object-cover"
                controls={isVideoPlaying}
                onPlay={() => setIsVideoPlaying(true)}
                onPause={() => setIsVideoPlaying(false)}
              />
              {!isVideoPlaying && (
                <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50">
                  <button
                    onClick={() => setIsVideoPlaying(true)}
                    className="bg-white bg-opacity-90 rounded-full p-3 hover:bg-opacity-100 transition-all"
                  >
                    <Play className="h-6 w-6 text-gray-900 ml-1" />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
} 