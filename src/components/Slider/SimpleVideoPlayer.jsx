'use client'
import { useState } from 'react'

const SimpleVideoPlayer = ({ src, ...props }) => {
  const [useIframe, setUseIframe] = useState(false)

  // Convert Google Drive URL to embed format
  const getEmbedUrl = (url) => {
    if (url.includes('drive.google.com')) {
      return url.replace('/view?usp=drive_link', '/preview')
    }
    return url
  }

  // Handle video error - fallback to iframe
  const handleVideoError = () => {
    if (src.includes('drive.google.com')) {
      setUseIframe(true)
    }
  }

  if (useIframe || src.includes('drive.google.com')) {
    return (
      <iframe
        src={getEmbedUrl(src)}
        width="100%"
        height="100%"
        frameBorder="0"
        allowFullScreen
        style={{ border: 'none' }}
        title="Video Player"
      />
    )
  }

  return (
    <video
      src={src}
      autoPlay
      muted
      loop
      playsInline
      onError={handleVideoError}
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'cover'
      }}
      {...props}
    />
  )
}

export default SimpleVideoPlayer 