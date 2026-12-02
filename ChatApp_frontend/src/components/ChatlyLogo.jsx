import { useId } from 'react';

const ChatlyLogo = ({ size = 48, className = '' }) => {
  const uid = useId().replace(/:/g, '');
  const frontGradId = `chatly-front-${uid}`;
  const backGradId = `chatly-back-${uid}`;
  const shadowId = `chatly-shadow-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={frontGradId} x1="9" y1="14" x2="53" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF7A59" />
          <stop offset="48%" stopColor="#FF5841" />
          <stop offset="100%" stopColor="#C53678" />
        </linearGradient>
        <linearGradient id={backGradId} x1="28" y1="28" x2="56" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#C53678" />
          <stop offset="100%" stopColor="#851D4E" />
        </linearGradient>
        <filter id={shadowId} x="4" y="10" width="56" height="52" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feDropShadow dx="1.5" dy="3" stdDeviation="2.5" floodColor="#09050B" floodOpacity="0.7" />
        </filter>
      </defs>

      {/* Back Secondary Speech Bubble (Bottom-Right) */}
      <path
        d="M31 28.5C44.5 27 55.5 33 55.5 42.5C55.5 47 53 50.8 50.2 53L54.2 58.3C54.9 59.3 53.8 60.4 52.8 59.7L45.8 55.2C41.8 56.2 36 56 31 54C24.5 51.4 22.5 44.8 24.2 38L31 28.5Z"
        fill={`url(#${backGradId})`}
      />

      {/* Front Main Speech Bubble Ring */}
      <g filter={`url(#${shadowId})`}>
        <path
          d="M31 14C45.8 13.2 53 20.8 53 31C53 41.2 44.8 49 30.8 49C27 49 23.6 48.3 20.6 47.2L13.2 54.4C12 55.5 10.3 54.4 10.8 52.9L13.5 44.3C9.8 41.2 8 36.6 8 31C8 20.5 16.4 14.8 31 14Z"
          fill={`url(#${frontGradId})`}
        />
        {/* Inner Dark Hollow Cutout */}
        <path
          d="M30.8 19.7C41.6 19.1 47.2 24.4 47.2 31.2C47.2 38.1 41.1 43.3 30.5 43.3C20.2 43.3 13.9 38.4 13.9 31.2C13.9 24.1 20.1 20.3 30.8 19.7Z"
          fill="#120E15"
        />
      </g>

      {/* Happy Arched Eyes */}
      <path
        d="M21 33.4C21.7 29.3 26.8 29.1 27.6 32.9"
        stroke="#FFFFFF"
        strokeWidth="3.3"
        strokeLinecap="round"
      />
      <path
        d="M33.5 31.9C34.2 27.8 39.3 27.6 40.1 31.4"
        stroke="#FFFFFF"
        strokeWidth="3.3"
        strokeLinecap="round"
      />

      {/* Top-Right Spark Lines */}
      <line
        x1="47.8"
        y1="11.8"
        x2="49.7"
        y2="6.3"
        stroke="#FF5841"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
      <line
        x1="52.8"
        y1="15"
        x2="57.6"
        y2="11.3"
        stroke="#DA488B"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
    </svg>
  );
};

export default ChatlyLogo;
