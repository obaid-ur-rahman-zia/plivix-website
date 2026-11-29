'use client'
import { useEffect } from 'react'
import { useLoading } from './LoadingContext'

const LoadingMonitor = () => {
  const { setLoadingProgress, setIsFullyLoaded } = useLoading();

  useEffect(() => {
    let progress = 0
    let checks = 0
    const totalChecks = 4

    const updateProgress = () => {
      checks++
      progress = (checks / totalChecks) * 100
      setLoadingProgress(progress)
      
      if (checks === totalChecks) {
        setIsFullyLoaded(true)
        console.log('✅ Site fully loaded!')
      }
    }

    // Check DOM ready
    if (document.readyState === 'complete') {
      updateProgress()
    } else {
      window.addEventListener('load', updateProgress)
    }

    // Check images
    const images = document.querySelectorAll('img')
    if (images.length === 0) {
      updateProgress()
    } else {
      let loadedImages = 0
      images.forEach(img => {
        if (img.complete) {
          loadedImages++
        } else {
          img.addEventListener('load', () => {
            loadedImages++
            if (loadedImages === images.length) updateProgress()
          })
          img.addEventListener('error', () => {
            loadedImages++
            if (loadedImages === images.length) updateProgress()
          })
        }
      })
    }

    // Check videos
    const videos = document.querySelectorAll('video')
    if (videos.length === 0) {
      updateProgress()
    } else {
      let loadedVideos = 0
      videos.forEach(video => {
        if (video.readyState >= 2) {
          loadedVideos++
        } else {
          video.addEventListener('loadeddata', () => {
            loadedVideos++
            if (loadedVideos === videos.length) updateProgress()
          })
          video.addEventListener('error', () => {
            loadedVideos++
            if (loadedVideos === videos.length) updateProgress()
          })
        }
      })
    }

    // Check scripts (timeout)
    setTimeout(updateProgress, 500)

  }, [setLoadingProgress, setIsFullyLoaded])

  // Return null - no visual component
  return null
}

export default LoadingMonitor 