// playback.jsx
import "./playback.css";
import videoFile from "./assets/VID-20260116-WA0032.mp4";

function Playback() {
  return (
    <section className="playback-section">
      <div className="playback-container">
        <h2 className="playback-title">Incident Playback</h2>

        {/* Left side - Video */}
        <div className="playback-video-wrapper">
          <video className="playback-video" controls>
            <source src={videoFile} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>

        {/* Right side - Details */}
        <div className="playback-details">
          <h3>Incident Details</h3>

          <div className="detail-row">
            <span>Camera</span>
            <span className="detail-value highlight">CAM-A2-04</span>
          </div>

          <div className="detail-row">
            <span>Timestamp</span>
            <span className="detail-value">10:24:15 AM</span>
          </div>

          <div className="detail-row">
            <span>Duration</span>
            <span className="detail-value">45 seconds</span>
          </div>

          <div className="detail-row">
            <span>Status</span>
            <span className="status-badge active">Active</span>
          </div>

          <hr className="divider" />

          <div className="detail-section">
            <span className="detail-heading">Location</span>
            <p className="location-text">Building A - Floor 2, Room 204</p>
          </div>

          <hr className="divider" />

          <div className="detail-section">
            <span className="detail-heading">Detection Confidence</span>

            <div className="confidence-bar">
              <div className="confidence-fill" style={{ width: "96%" }}></div>
            </div>

            <span className="confidence-value">96%</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Playback;
