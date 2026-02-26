import './App.css'
import { useState } from 'react'
import Prism from './Prism';
import Falldetection from './falldetection';
import About from './About';
import Login from './login';
import SignUp from './sign-up';

function App() {
  const [showDashboard, setShowDashboard] = useState(false);
  const [showAbout, setShowAbout] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showSignUp, setShowSignUp] = useState(false);

  // When "Get Started" is clicked, show the Fall Detection dashboard
  if (showDashboard) {
    return <Falldetection onBack={() => setShowDashboard(false)} />;
  }
  if (showAbout) {
    return <About onBack={() => setShowAbout(false)} />;
  }
  if (showLogin) {
    return (
      <Login
        onBack={() => setShowLogin(false)}
        onSwitchToSignUp={() => { setShowLogin(false); setShowSignUp(true); }}
      />
    );
  }
  if (showSignUp) {
    return (
      <SignUp
        onBack={() => setShowSignUp(false)}
        onSwitchToLogin={() => { setShowSignUp(false); setShowLogin(true); }}
      />
    );
  }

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

      {/* Navbar */}
      <nav style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '13px 40px',
        background: "radial-gradient(120% 180% at 30% 20%, #00000059, #00000014 40%, #ffffff05 70%), linear-gradient(135deg, #0000002e, #ffffff0a)",
        backdropFilter: "blur(28px) saturate(190%)",
        WebkitBackdropFilter: "blur(28px) saturate(190%)",
        border: "1px solid rgba(255, 255, 255, .28)",
        boxShadow:
          "0 20px 40px #00000059, inset 0 1px 1px #ffffff73, inset 0 -6px 12px #ffffff14",
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
        position: 'relative',
        zIndex: 10,
        borderRadius: '57px'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          fontSize: '24px',
          fontWeight: '600',
          color: 'white'
        }}>
          <span>QuietSOS</span>
        </div>
        <div style={{
          display: 'flex',
          gap: '15px',
          color: 'white',
          fontSize: '16px',
          fontWeight: '500'
        }}>
          <a
            href="#"
            style={{ color: 'inherit', textDecoration: 'none', cursor: 'pointer' }}
            onClick={(e) => { e.preventDefault(); setShowSignUp(true); }}
          >
            Sign-up
          </a>
          <a
            href="#"
            style={{ color: 'inherit', textDecoration: 'none', cursor: 'pointer' }}
            onClick={(e) => { e.preventDefault(); setShowLogin(true); }}
          >
            Login
          </a>
        </div>
      </nav>

      {/* Main Content */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: 'calc(100vh - 70px)',
        position: 'relative',
        zIndex: 1,
        textAlign: 'center',
        borderRadius: '57px',
        animation: 'fadeIn 1.3s ease-out'
      }}>
        {/* Badge */}
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          backgroundColor: 'rgba(255, 255, 255, 0.1)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          borderRadius: '20px',
          color: 'white',
          fontSize: '14px',
          fontWeight: '500',
          backdropFilter: 'blur(10px)'
        }}>
        </div>

        {/* Heading */}
        <h1 style={{
          fontSize: '50px',
          fontWeight: '700',
          color: 'white',
          margin: '0 0 40px 0',
          maxWidth: '900px',
          lineHeight: '1.2',
          textShadow: '0 4px 20px rgba(0, 0, 0, 0.5)'
        }}>
          Intelligent Monitoring for Silent Emergencies
        </h1>

        {/* Buttons */}
        <div style={{
          display: 'flex',
          gap: '16px',
          justifyContent: 'center'
        }}>
          <button style={{
            padding: '12px 32px',
            backgroundColor: 'white',
            color: '#000',
            border: 'none',
            borderRadius: '30px',
            fontSize: '16px',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            boxShadow: '0 4px 15px rgba(255, 255, 255, 0.2)'
          }}
          onClick={() => setShowDashboard(true)}
          onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
          onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
          >
            Get Started
          </button>
          <button style={{
            padding: '12px 32px',
            backgroundColor: 'rgba(255, 255, 255, 0.15)',
            color: 'white',
            border: '1px solid rgba(255, 255, 255, 0.3)',
            borderRadius: '30px',
            fontSize: '16px',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            backdropFilter: 'blur(10px)'
          }}
          onClick={() => setShowAbout(true)}
          onMouseEnter={(e) => {
            e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.2)';
            e.target.style.transform = 'translateY(-2px)';
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.15)';
            e.target.style.transform = 'translateY(0)';
          }}
          >
            Learn More
          </button>
        </div>
      </div>
    </div>
  )
}

export default App
