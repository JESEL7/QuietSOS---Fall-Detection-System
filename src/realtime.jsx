// realtime.jsx
import React, { useRef } from "react";
import "./realtime.css";

const RealtimeAlerts = () => {
  // Mobile IP webcam MJPEG endpoint
  const mobileStreamUrl = import.meta.env.VITE_MOBILE_STREAM_URL;
  const mobileStreamUrl2 = import.meta.env.VITE_MOBILE_STREAM_URL2;
  
  // --- added: refs for each camera media ---
  const cam1Ref = useRef(null);
  const cam2Ref = useRef(null);
  const cam3Ref = useRef(null);

  // Helper to request fullscreen on an element (cross-browser) and play if video
  const openFullscreen = (ref) => {
    const el = ref && ref.current;
    if (!el) return;
    // If video, attempt to play (handle autoplay promise rejection)
    if (el.tagName && el.tagName.toLowerCase() === "video") {
      el.play().catch(() => {});
    }
    if (el.requestFullscreen) el.requestFullscreen();
    else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
    else if (el.msRequestFullscreen) el.msRequestFullscreen();
  };

  return (
    <section className="realtime-alerts">
      <div className="container1">
        {/* Header row */}
        <div className="realtime-header">
          <h2>Real-time Alerts</h2>
          <div className="active-alerts-indicator">
            <span className="status-dot" />
            <span>1 Active Alert</span>
          </div>
        </div>

        {/* Alerts cards */}
        <div className="alerts-grid">
          {/* CARD 1 - Critical */}
          <div className="alert-card critical">
            <div className="alert-media">
              {/* Use MJPEG stream from IP Webcam app. <img> displays MJPEG reliably. */}
              <img
                className="alert-video"
                src={mobileStreamUrl}
                alt="Live mobile camera"
                ref={cam1Ref} // added ref
              />

              <div className="camera-label">
                <span className="camera-icon">📷</span>
                <span>CAM-A2-04</span>
              </div>

              <span className="status-pill status-critical">● Critical</span>
            </div>

            <div className="alert-body">
              <div className="alert-row first-row">
                
                <div className="alert-time">
                  <span className="icon">⏱</span>
                  <span className="sentence">2 minutes ago</span>
                </div>
              </div>

              <div className="alert-row">
                <span className="icon">📍</span>
                <span className="sentence">Building A - Floor 2, Room 204</span>
              </div>

              <div className="alert-footer">
                <button className="details-button">View Details</button>
                <button
                  className="icon-button"
                  aria-label="Open live feed CAM-A2-04"
                  onClick={() => openFullscreen(cam1Ref)} // added handler
                >
                  🎥
                </button>
              </div>
            </div>
          </div>

          {/* CARD 2 - Resolved */}
          <div className="alert-card resolved">
            <div className="alert-media">
              {/* Replace src with your second video */}
              <img
                className="alert-video"
                src={mobileStreamUrl2}
                alt="Live mobile camera"
                ref={cam2Ref} // added ref
              />

              <div className="camera-label">
                <span className="camera-icon">📷</span>
                <span>CAM-B1-02</span>
              </div>

              <span className="status-pill status-resolved">✓ Resolved</span>
            </div>

            <div className="alert-body">
              <div className="alert-row first-row">
                
                <div className="alert-time">
                  <span className="icon">⏱</span>
                  <span className="sentence">15 minutes ago</span>
                </div>
              </div>

              <div className="alert-row">
                <span className="icon">📍</span>
                <span className="sentence">Building B - Floor 1, Hallway</span>
              </div>

              <div className="alert-footer">
                <button className="details-button">View Details</button>
                <button
                  className="icon-button"
                  aria-label="Open live feed CAM-B1-02"
                  onClick={() => openFullscreen(cam2Ref)} // added handler
                >
                  🎥
                </button>
              </div>
            </div>
          </div>

          {/* CARD 3 - Resolved */}
          <div className="alert-card resolved">
            <div className="alert-media">
              {/* Replace src with your third video */}
              <video className="alert-video" controls ref={cam3Ref}>
                <source src="/videos/alert3.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>

              <div className="camera-label">
                <span className="camera-icon">📷</span>
                <span>CAM-A3-12</span>
              </div>

              <span className="status-pill status-resolved">✓ Resolved</span>
            </div>

            <div className="alert-body">
              <div className="alert-row first-row">
                <div className="alert-time">
                  <span className="icon">⏱</span>
                  <span className="sentence">1 hour ago</span>
                </div>
              </div>

              <div className="alert-row">
                <span className="icon">📍</span>
                <span className="sentence">Building A - Floor 3, Room 312</span>
              </div>

              <div className="alert-footer">
                <button className="details-button">View Details</button>
                <button
                  className="icon-button"
                  aria-label="Open live feed CAM-A3-12"
                  onClick={() => openFullscreen(cam3Ref)} // added handler
                >
                  🎥
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RealtimeAlerts;
