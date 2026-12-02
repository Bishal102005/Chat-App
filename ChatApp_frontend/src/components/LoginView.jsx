import { useState } from 'react';
import ChatlyLogo from './ChatlyLogo';

const LoginView = ({ onLogin }) => {
  const [inputName, setInputName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputName.trim()) {
      onLogin(inputName.trim());
    }
  };

  return (
    <div className="login-page">
      <div className="login-left">
        <div className="login-brand-row">
          <ChatlyLogo size={34} />
          <span className="login-brand-name">Chatly</span>
        </div>

        <div className="login-heading-block">
          <h1>
            Welcome <span className="brand-gradient-text">Chatly</span>
          </h1>
          <div className="login-subtitle-row">
            <span className="login-accent-bar" aria-hidden="true" />
            <p>Sign in with a nickname to start chatting</p>
          </div>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <div className="login-field">
            <label htmlFor="nickname-input">Nickname</label>
            <div className="login-input-wrap">
              <svg
                className="login-input-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
              <input
                id="nickname-input"
                type="text"
                placeholder="Enter your nickname"
                value={inputName}
                onChange={(e) => setInputName(e.target.value)}
                autoFocus
                required
              />
            </div>
          </div>

          <button type="submit" className="login-submit-btn">
            <span>Enter Lobby</span>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </button>
        </form>

        <div className="login-features">
          <span className="login-feature-chip">⚡ Real-time</span>
          <span className="login-feature-chip">🔒 Private 1-on-1</span>
          <span className="login-feature-chip">🎙️ Voice &amp; Emoji</span>
        </div>
      </div>

      <div className="login-right" aria-hidden="true">
        <div className="login-visual-glow glow-top" />
        <div className="login-visual-glow glow-bottom" />

        <svg
          className="login-illustration"
          viewBox="0 0 420 360"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="ill-brand" x1="60" y1="40" x2="360" y2="300" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FF5841" />
              <stop offset="100%" stopColor="#C53678" />
            </linearGradient>
            <linearGradient id="ill-screen" x1="100" y1="55" x2="330" y2="275" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#261B2E" />
              <stop offset="100%" stopColor="#16101C" />
            </linearGradient>
            <linearGradient id="ill-leaf" x1="80" y1="50" x2="145" y2="140" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FF7A59" />
              <stop offset="100%" stopColor="#C53678" />
            </linearGradient>
          </defs>

          {/* Decorative botanical shapes behind window */}
          <path d="M98 138C74 115 68 78 86 58C108 74 116 108 104 138Z" fill="url(#ill-leaf)" opacity="0.5" />
          <path d="M122 126C110 96 122 62 146 52C158 76 150 108 128 126Z" fill="url(#ill-leaf)" opacity="0.72" />

          {/* Main Tilted Isometric Chat Board */}
          <rect x="92" y="64" width="248" height="196" rx="22" fill="url(#ill-screen)" stroke="rgba(255,255,255,0.14)" strokeWidth="1.5" />

          {/* Window Top Bar */}
          <rect x="92" y="64" width="248" height="34" rx="22" fill="rgba(255,255,255,0.04)" />
          <circle cx="116" cy="81" r="4.5" fill="#FF5841" />
          <circle cx="131" cy="81" r="4.5" fill="#C53678" />
          <circle cx="146" cy="81" r="4.5" fill="rgba(255,255,255,0.28)" />
          <rect x="242" y="75" width="76" height="12" rx="6" fill="rgba(255,255,255,0.08)" />

          {/* Chat Message Rows Inside Screen */}
          {/* Incoming bubble */}
          <circle cx="122" cy="126" r="13" fill="#2F2338" stroke="#C53678" strokeWidth="1.8" />
          <circle cx="122" cy="123" r="4" fill="#F6EFF4" opacity="0.85" />
          <path d="M114 134C116 130 128 130 130 134" stroke="#F6EFF4" strokeWidth="2" strokeLinecap="round" opacity="0.85" />
          <rect x="144" y="112" width="128" height="30" rx="12" fill="#2A2033" stroke="rgba(255,255,255,0.1)" />
          <rect x="156" y="121" width="78" height="5" rx="2.5" fill="rgba(255,255,255,0.7)" />
          <rect x="156" y="130" width="50" height="4" rx="2" fill="rgba(255,255,255,0.35)" />

          {/* Outgoing gradient bubble */}
          <rect x="166" y="156" width="142" height="34" rx="13" fill="url(#ill-brand)" />
          <rect x="180" y="166" width="92" height="5" rx="2.5" fill="#FFFFFF" />
          <rect x="180" y="175" width="60" height="4" rx="2" fill="rgba(255,255,255,0.75)" />

          {/* Voice Note Card */}
          <rect x="144" y="204" width="136" height="30" rx="12" fill="#2A2033" stroke="rgba(255,88,65,0.35)" />
          <circle cx="162" cy="219" r="8" fill="url(#ill-brand)" />
          <path d="M160 215.5L165.5 219L160 222.5V215.5Z" fill="#FFFFFF" />
          <rect x="178" y="216" width="4" height="6" rx="2" fill="#FF5841" />
          <rect x="185" y="212" width="4" height="14" rx="2" fill="#FF7A59" />
          <rect x="192" y="214" width="4" height="10" rx="2" fill="#E1465D" />
          <rect x="199" y="210" width="4" height="18" rx="2" fill="#C53678" />
          <rect x="206" y="215" width="4" height="8" rx="2" fill="#FF5841" />
          <rect x="213" y="213" width="4" height="12" rx="2" fill="#C53678" />
          <rect x="220" y="216" width="4" height="6" rx="2" fill="rgba(255,255,255,0.4)" />

          {/* Floating Speech Bubble Card Top-Right */}
          <g>
            <rect x="290" y="34" width="96" height="62" rx="18" fill="url(#ill-brand)" />
            <path d="M306 95L298 108L318 96Z" fill="#C53678" />
            <circle cx="320" cy="65" r="5" fill="#FFFFFF" />
            <circle cx="338" cy="65" r="5" fill="#FFFFFF" opacity="0.88" />
            <circle cx="356" cy="65" r="5" fill="#FFFFFF" opacity="0.72" />
          </g>

          {/* Floating Online Shield / Verified Card Bottom-Left */}
          <g>
            <rect x="34" y="176" width="94" height="86" rx="20" fill="#1E1626" stroke="rgba(255,255,255,0.16)" strokeWidth="1.5" />
            <circle cx="81" cy="208" r="18" fill="rgba(255,88,65,0.18)" stroke="#FF5841" strokeWidth="1.8" />
            <path d="M73 208L78.5 213.5L89.5 202.5" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="55" y="236" width="52" height="6" rx="3" fill="rgba(255,255,255,0.75)" />
            <rect x="64" y="246" width="34" height="4" rx="2" fill="rgba(255,255,255,0.35)" />
          </g>

          {/* Floating Bottom-Right Desk / User Card */}
          <g>
            <rect x="266" y="250" width="122" height="72" rx="20" fill="#1E1626" stroke="rgba(197,54,120,0.4)" strokeWidth="1.5" />
            <circle cx="296" cy="286" r="15" fill="url(#ill-brand)" />
            <circle cx="296" cy="282" r="4.5" fill="#FFFFFF" />
            <path d="M287 295C289 290 303 290 305 295" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
            <rect x="320" y="275" width="50" height="6" rx="3" fill="#FFFFFF" />
            <rect x="320" y="286" width="38" height="5" rx="2.5" fill="rgba(255,255,255,0.45)" />
            <circle cx="368" cy="264" r="5" fill="#10B981" />
          </g>

          {/* Ambient Sparkles */}
          <circle cx="56" cy="134" r="3.5" fill="#FF5841" opacity="0.7" />
          <circle cx="378" cy="148" r="4" fill="#C53678" opacity="0.75" />
          <circle cx="192" cy="316" r="3" fill="#FF7A59" opacity="0.65" />
        </svg>

        <div className="login-visual-caption">
          <span className="login-pill">
            <span className="login-pill-dot" />
            <span>Live • Instant Rooms &amp; Private Chat</span>
          </span>
        </div>
      </div>
    </div>
  );
};

export default LoginView;
