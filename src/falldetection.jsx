// falldetection.jsx
import "./falldetection.css";
import RealtimeAlerts from "./realtime";
import Prism from './Prism';
import Playback from "./playback";
import FallHistory from "./fallhistory"; // ⬅️ Import Fall History section
import { FiCamera, FiInfo, FiClock, FiBarChart2, FiActivity } from 'react-icons/fi';

function Falldetection({ onBack }) {
  return (
    <div style={{ width: '100%', height: '100vh', position: 'relative', overflow: 'hidden' }}>
      {/* Background */}
      <div style={{ width: '100%', height: '100vh', position: 'fixed', top: 0, left: 0, zIndex: -1 }}>
        <Prism
          animationType="rotate"
          timeScale={0.5}
          height={3.5}
          baseWidth={5.5}
          scale={3.6}
          hueShift={0}
          colorFrequency={1}
          noise={0}
          glow={1}
        />
      </div>

      {/* Content */}
    <div className="fd-page">
      <header className="fd-header">
        <div className="fd-header-left">
          <div className="fd-logo">
            <FiActivity className="fd-logo-icon" />
          </div>
          <div>
            <h1 className="fd-title">Fall Detection System</h1>
            <p className="fd-subtitle">Real-time monitoring dashboard</p>
          </div>
        </div>

        <div className="fd-header-right">
          <button className="fd-pill fd-status">System Active</button>
          <button className="fd-pill fd-range">Last 24 Hours</button>
          {onBack && (
            <button className="fd-back" onClick={onBack}>
              Back to QuietSOS
            </button>
          )}
        </div>
      </header>

      {/* Dashboard Cards */}
      <main className="fd-main">
        <div className="fd-card">
          <div className="fd-card-header">
            <span className="fd-card-title">Active Cameras</span>
            <FiCamera className="fd-icon" />
          </div>
          <div className="fd-card-value">12</div>
          <div className="fd-card-sub">All operational</div>
          <div className="fd-card-change positive">+2 from yesterday</div>
        </div>

        <div className="fd-card">
          <div className="fd-card-header">
            <span className="fd-card-title">Total Alerts Today</span>
            <FiInfo className="fd-icon" />
          </div>
          <div className="fd-card-value">3</div>
          <div className="fd-card-sub">2 resolved</div>
          <div className="fd-card-change negative">-1 from yesterday</div>
        </div>

        <div className="fd-card">
          <div className="fd-card-header">
            <span className="fd-card-title">Response Time</span>
            <FiClock className="fd-icon" />
          </div>
          <div className="fd-card-value">45s</div>
          <div className="fd-card-sub">Average</div>
          <div className="fd-card-change positive">5s faster</div>
        </div>

        <div className="fd-card">
          <div className="fd-card-header">
            <span className="fd-card-title">Detection Accuracy</span>
            <FiBarChart2 className="fd-icon" />
          </div>
          <div className="fd-card-value">98.5%</div>
          <div className="fd-card-sub">Last 7 days</div>
          <div className="fd-card-change positive">+0.3%</div>
        </div>
      </main>

      {/* Real-time Alerts */}
      <RealtimeAlerts />

      {/* Incident Playback */}
      <Playback />

      {/* Fall History (⬇️ under Playback) */}
      <FallHistory />
    </div>
    </div>
  );
}

export default Falldetection;
