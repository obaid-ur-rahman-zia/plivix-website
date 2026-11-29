'use client'
import dynamic from 'next/dynamic'
import React, { useEffect, useRef, useState } from 'react'
import { sliderVideos } from './videos';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './slider.css'

// Register ScrollTrigger plugin
if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

const ReactPlayer = dynamic(() => import("react-player"), { ssr: false});

const Slider = () => {

    const sliderRef = useRef(null)
    const [isAnimating, setIsAnimating] = useState(false)
    const [isClient, setIsClient] = useState(false)
    const timelineRef = useRef(null)
    const scrollTriggerRef = useRef(null)
    const componentId = useRef(`slider-${Math.random().toString(36).substr(2, 9)}`)

    useEffect(() => {
        setIsClient(true)
    }, []);

    useEffect(() => {
        if (isClient && sliderRef.current) {
            initializeScrollTrigger()
        }
        
        // Cleanup function - only clean up this component's ScrollTrigger
        return () => {
            if (timelineRef.current) {
                timelineRef.current.kill()
            }
            if (scrollTriggerRef.current) {
                scrollTriggerRef.current.kill()
            }
        }
    }, [isClient, sliderRef]);

    const initializeScrollTrigger = () => {
        const cards = Array.from(sliderRef.current.querySelectorAll('.card1'))
        
        // Create timeline with unique identifier - only for scroll animations
        timelineRef.current = gsap.timeline({
            scrollTrigger: {
                trigger: sliderRef.current,
                start: "top center",
                end: "bottom center",
                scrub: 1,
                toggleActions: "play reverse play reverse",
                id: componentId.current,
                onRefresh: (self) => {
                    scrollTriggerRef.current = self
                }
            }
        })

        // Add animation to timeline - this only affects scroll, not click
        // Use the current order of cards, not the original order
        timelineRef.current.to(cards, {
            y: (i) => 0 + 20 * i + '%',
            z: (i) => 15 * i,
            duration: 1,
            ease: "power3.out",
            stagger: -0.1
        })
    }

    const initializeCards = () => {
        const cards = Array.from(sliderRef.current.querySelectorAll('.card1'))

        gsap.to(cards, {
            y: (i) => 0 + 20 * i + '%',
            z: (i) => 15 * i,
            duration: 1,
            ease: "power3.out",
            stagger: -0.1
        })
    }

    const handleClick = () => {
        if(isAnimating) return;

        setIsAnimating(true);

        const slider = sliderRef.current;
        const cards = Array.from(slider.querySelectorAll(".card1"));
        const lastCard = cards.pop();

        gsap.to(lastCard, {
            y: '+=150%',
            duration: '0.75',
            ease: "power1.inOut",
            onStart: () => {
                setTimeout(() => {
                    slider.prepend(lastCard)
                    initializeCards()
                    
                    // Delay ScrollTrigger reinitialization to avoid conflicts
                    setTimeout(() => {
                        // Reinitialize ScrollTrigger with the new card order
                        if (timelineRef.current) {
                            timelineRef.current.kill();
                        }
                        if (scrollTriggerRef.current) {
                            scrollTriggerRef.current.kill();
                        }
                        initializeScrollTrigger();
                    }, 500); // Wait for initializeCards animation to complete
                    
                    setTimeout(() => {
                        setIsAnimating(false)
                    }, 1000);
                }, 300);
            }
        })
    }


    return (
        <>
            <div className="container1" onClick={handleClick}>
                <div className="slider" ref={sliderRef}>
                    {sliderVideos.map(video => (
                        <div className="card1" key={video.id}>
                            <div className="card-info">
                                <div className="card-item">
                                    <p className='.p'>{video.data}</p>
                                </div>
                                <div className="card-item">
                                    <p className='.p'>{video.title}</p>
                                </div>
                                <div className="card-item">
                                    <p className='.p'>{video.category}</p>
                                </div>
                            </div>

                            <div className="video-player">
                                <ReactPlayer
                                    src={`https://vimeo.com/${video.id}`}
                                    // src={video.url}
                                    // src={`https://youtu.be/GAxXHtbGygY?si=w-0ovhTYQy3XfNsp`}
                                    controls={false}
                                    autoPlay={true}
                                    loop={true}
                                    playing
                                    muted={true}
                                    width="100%"
                                    draggable="true"
                                    height="100%"
                                />
                            </div>

                        </div>
                    ))}
                </div>
            </div>
        </>
  )
}

export default Slider