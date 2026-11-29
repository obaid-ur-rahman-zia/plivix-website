



"use client";
import React, { useEffect, useRef, useState } from "react";
import { galleryVideos } from "./galleryVideo";
import dynamic from "next/dynamic";
import "./videoGallery.css";
import gsap from "gsap";

const ReactPlayer = dynamic(() => import("react-player"), { ssr: false });

const VideoGallery = () => {
  const galleryRef = useRef();
  const modalRef = useRef(null);

  const [items, setItems] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [cursor, setCursor] = useState("grab");
  const scaleRef = useRef(1); // zoom scale
  const drag = useRef({
    active: false,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastY: 0,
  });

  // Generate gallery items
  useEffect(() => {
    const rows = [
      { id: 1, count: 4 },
      { id: 2, count: 3 },
      { id: 3, count: 4 },
    ];
    const newItems = rows.map((row) =>
      Array.from({ length: row.count }, (_, index) => {
        const itemId = `${row.id}-${index}`;
        const video = galleryVideos.find((v) => v.id === itemId);
        return { id: itemId, rowId: row.id, video };
      })
    );
    setItems(newItems);
  }, []);

  // Drag & Zoom logic
  useEffect(() => {
    const gallery = galleryRef.current;
    if (!gallery) return;

    gallery.style.touchAction = "none"; // Prevent native scroll

    const applyTransform = () => {
      gallery.style.transform = `translate(calc(-50% + ${drag.current.lastX}px), calc(-50% + ${drag.current.lastY}px)) scale(${scaleRef.current})`;
    };

    const onStart = (x, y) => {
      drag.current.active = true;
      setCursor("grabbing");
      drag.current.startX = x;
      drag.current.startY = y;
    };

    const onMove = (x, y, e) => {
      if (!drag.current.active) return;
      if (e) e.preventDefault();
      const dx = x - drag.current.startX + drag.current.lastX;
      const dy = y - drag.current.startY + drag.current.lastY;
      gallery.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(${scaleRef.current})`;
    };

    const onEnd = (x, y) => {
      if (!drag.current.active) return;
      drag.current.active = false;
      setCursor("grab");
      drag.current.lastX += x - drag.current.startX;
      drag.current.lastY += y - drag.current.startY;
    };

    // Mouse
    const onMouseDown = (e) => onStart(e.clientX, e.clientY);
    const onMouseMove = (e) => onMove(e.clientX, e.clientY);
    const onMouseUp = (e) => onEnd(e.clientX, e.clientY);

    gallery.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);

    // Touch
    const onTouchStart = (e) => {
      if (e.touches.length === 2) {
        // Pinch zoom start
        e.preventDefault();
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        gallery.dataset.startDist = Math.hypot(dx, dy);
      } else {
        const t = e.touches[0];
        onStart(t.clientX, t.clientY);
      }
    };

    const onTouchMove = (e) => {
      if (e.touches.length === 2) {
        // Pinch zoom
        e.preventDefault();
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        const dist = Math.hypot(dx, dy);
        const startDist = parseFloat(gallery.dataset.startDist || dist);
        const scaleChange = dist / startDist;
        scaleRef.current = Math.min(Math.max(scaleRef.current * scaleChange, 0.5), 3);
        gallery.dataset.startDist = dist;
        applyTransform();
      } else {
        const t = e.touches[0];
        onMove(t.clientX, t.clientY, e);
      }
    };

    const onTouchEnd = (e) => {
      if (e.touches.length === 0) {
        const t = e.changedTouches[0];
        onEnd(t.clientX, t.clientY);
      }
    };

    gallery.addEventListener("touchstart", onTouchStart, { passive: false });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd);

    // Wheel zoom
    const onWheel = (e) => {
      e.preventDefault();
      const delta = e.deltaY < 0 ? 0.1 : -0.1;
      scaleRef.current = Math.min(Math.max(scaleRef.current + delta, 0.5), 3);
      applyTransform();
    };
    gallery.addEventListener("wheel", onWheel, { passive: false });

    return () => {
      gallery.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);

      gallery.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);

      gallery.removeEventListener("wheel", onWheel);
    };
  }, []);

  // Modal animation
  useEffect(() => {
    if (modalOpen && modalRef.current) {
      gsap.fromTo(
        modalRef.current,
        { opacity: 0, clipPath: "inset(0 0 100% 0)" },
        { opacity: 1, clipPath: "inset(0 0 0% 0)", duration: 0.6, ease: "power2.out" }
      );
    }
  }, [modalOpen]);

  return (
    <div className="gallery-container relative">
      <div
        className="video-gallery"
        ref={galleryRef}
        style={{
          cursor,
          transform: "translate(-50%, -50%) scale(1)",
        }}
      >
        {items.map((row, rowIndex) => (
          <div key={`row-${rowIndex}`} className="gallery-row">
            {row.map((item) => (
              <div
                className="gallery-item"
                key={item.id}
                onClick={() => {
                  setSelectedVideo(item.video);
                  setModalOpen(true);
                }}
              >
                <div className="preview-img">
                  <img
                    className="gallery-img"
                    src={item.video.previewImg}
                    alt={item.video.videoName}
                  />
                </div>
                <p id="videoName">{item.video.videoName}</p>
                <div className="gallery-video-wrapper">
                  {item.video && (
                    <ReactPlayer
                      url={item.video.videoUrl}
                      controls={false}
                      loop
                      playing
                      muted
                      width="100%"
                      height="100%"
                    />
                  )}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Modal */}
      {modalOpen && selectedVideo && (
        <div
          className="video-modal-overlay"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="video-modal !p-3 md:!w-[80vw]"
            ref={modalRef}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setModalOpen(false)}
            >
              ×
            </button>
            <div className="modal-video gap-4 flex-col md:flex-row !h-fit">
              <div className="md:w-[70%]">
                <ReactPlayer
                  url={selectedVideo.videoUrl}
                  controls
                  playing
                  width="100%"
                  height="100%"
                  className="!rounded-[20px]"
                />
              </div>
              <div className="w-full md:w-fit">
                <div className="modal-description">
                  <h2 className="!font-primary md:text-2xl">
                    {selectedVideo.videoName}
                  </h2>
                  <p>{selectedVideo.description || ""}</p>
                </div>
                <a href="/contact" className="modal-contact-btn">
                  Contact Us
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VideoGallery;
