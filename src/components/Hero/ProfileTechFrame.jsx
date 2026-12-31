
import "./ProfileTechFrame.css";

const ticks = Array.from({ length: 96 }, (_, i) => {
  const angle = (i * 360) / 96;
  const major = i % 8 === 0;
  const medium = i % 4 === 0;

  return {
    angle,
    inner: 254,
    outer: major ? 278 : medium ? 267 : 260,
    width: major ? 3 : 1.5,
    opacity: major ? 0.95 : 0.45,
  };
});

const lights = Array.from({ length: 32 }, (_, i) => {
  const angle = (i * Math.PI * 2) / 32;
  const radius = i % 2 === 0 ? 245 : 225;

  return {
    x: 350 + Math.cos(angle) * radius,
    y: 350 + Math.sin(angle) * radius,
    size: i % 4 === 0 ? 4 : 2,
  };
});

export default function ProfileTechFrame() {
  return (
    <svg
      className="profile-tech-svg"
      viewBox="0 0 700 700"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="portalGradient">
          <stop stopColor="#007BFF" />
          <stop offset=".5" stopColor="#00E5FF" />
          <stop offset="1" stopColor="#007BFF" />
        </linearGradient>

        <radialGradient id="portalGlow">
          <stop stopColor="#00E5FF" stopOpacity=".25" />
          <stop offset="1" stopColor="#00E5FF" stopOpacity="0" />
        </radialGradient>

        <filter id="portalBlur">
          <feGaussianBlur stdDeviation="12" />
        </filter>

        <filter id="portalLight">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* =================================
          CENTRAL HOLOGRAPHIC GLOW
      ================================= */}

      <circle
        cx="350"
        cy="350"
        r="300"
        fill="url(#portalGlow)"
        opacity=".65"
      />

      <circle
        cx="350"
        cy="350"
        r="275"
        stroke="#00CFFF"
        strokeWidth="14"
        opacity=".18"
        filter="url(#portalBlur)"
      />

      {/* =================================
          OUTER ROTATING RINGS
      ================================= */}

      <g className="portal-outer-ring">
        <circle
          cx="350"
          cy="350"
          r="290"
          stroke="#007BFF"
          strokeWidth="2"
          strokeDasharray="90 12 25 15"
          opacity=".7"
        />

        <circle
          cx="350"
          cy="350"
          r="278"
          stroke="#00E5FF"
          strokeWidth="1.5"
          strokeDasharray="4 8"
          opacity=".8"
        />
      </g>

      <g className="portal-reverse-ring">
        <circle
          cx="350"
          cy="350"
          r="265"
          stroke="url(#portalGradient)"
          strokeWidth="4"
          strokeDasharray="120 18 35 20"
        />

        <circle
          cx="350"
          cy="350"
          r="250"
          stroke="#00CFFF"
          strokeWidth="1.5"
          strokeDasharray="35 12"
          opacity=".7"
        />
      </g>

      {/* =================================
          RADIAL DIGITAL TICKS
      ================================= */}

      <g className="portal-ticks">
        {ticks.map((tick, index) => (
          <line
            key={index}
            x1={350 + Math.cos((tick.angle * Math.PI) / 180) * tick.inner}
            y1={350 + Math.sin((tick.angle * Math.PI) / 180) * tick.inner}
            x2={350 + Math.cos((tick.angle * Math.PI) / 180) * tick.outer}
            y2={350 + Math.sin((tick.angle * Math.PI) / 180) * tick.outer}
            stroke="#00E5FF"
            strokeWidth={tick.width}
            opacity={tick.opacity}
          />
        ))}
      </g>

      {/* =================================
          INNER TECH RINGS
      ================================= */}

      <circle
        cx="350"
        cy="350"
        r="220"
        stroke="#00E5FF"
        strokeWidth="2"
        strokeDasharray="100 10 25 10"
        opacity=".8"
      />

      <circle
        cx="350"
        cy="350"
        r="207"
        stroke="#007BFF"
        strokeWidth="2"
        strokeDasharray="5 7"
        opacity=".8"
      />

      <circle
        cx="350"
        cy="350"
        r="190"
        stroke="#00E5FF"
        strokeWidth="1"
        strokeDasharray="50 10 8 10"
        opacity=".55"
      />

      {/* =================================
          INNER CIRCUIT DETAILS
      ================================= */}

      <g
        className="portal-inner-ring"
        stroke="url(#portalGradient)"
        strokeWidth="2"
        fill="none"
      >
        <path d="M350 115 V145 H375 L390 160" />
        <path d="M350 585 V555 H325 L310 540" />

        <path d="M115 350 H145 L160 325 V310" />
        <path d="M585 350 H555 L540 375 V390" />

        <path d="M183 183 L210 210 H240" />
        <path d="M517 183 L490 210 H460" />

        <path d="M183 517 L210 490 H240" />
        <path d="M517 517 L490 490 H460" />
      </g>

      {/* =================================
          CIRCUIT MODULES
      ================================= */}

      <g
        stroke="#00BFFF"
        strokeWidth="2"
        fill="none"
        opacity=".8"
      >
        <path d="M 90 250 H 145 L 165 230 H 195" />
        <path d="M 90 450 H 145 L 165 470 H 195" />

        <path d="M 610 250 H 555 L 535 230 H 505" />
        <path d="M 610 450 H 555 L 535 470 H 505" />

        <path d="M 250 90 V 145 L 230 165 V 195" />
        <path d="M 450 90 V 145 L 470 165 V 195" />

        <path d="M 250 610 V 555 L 230 535 V 505" />
        <path d="M 450 610 V 555 L 470 535 V 505" />
      </g>

      {/* =================================
          HOLOGRAPHIC LIGHT NODES
      ================================= */}

      <g filter="url(#portalLight)">
        {lights.map((light, index) => (
          <circle
            key={index}
            className="portal-light"
            cx={light.x}
            cy={light.y}
            r={light.size}
            fill={index % 3 === 0 ? "#FFFFFF" : "#00E5FF"}
            style={{ animationDelay: `${index * 0.12}s` }}
          />
        ))}
      </g>

      {/* =================================
          BRIGHT ENERGY SEGMENTS
      ================================= */}

      <g className="portal-energy" filter="url(#portalLight)">
        <path
          d="M 185 165 A 235 235 0 0 1 350 115"
          stroke="#00E5FF"
          strokeWidth="5"
          strokeLinecap="round"
        />

        <path
          d="M 515 185 A 235 235 0 0 1 585 350"
          stroke="#00E5FF"
          strokeWidth="5"
          strokeLinecap="round"
        />

        <path
          d="M 515 535 A 235 235 0 0 1 350 585"
          stroke="#00E5FF"
          strokeWidth="5"
          strokeLinecap="round"
        />

        <path
          d="M 115 350 A 235 235 0 0 1 185 185"
          stroke="#00E5FF"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </g>

      {/* =================================
          FLOATING DIGITAL LIGHTS
      ================================= */}

      <g fill="#00E5FF" filter="url(#portalLight)">
        <circle cx="80" cy="350" r="4" />
        <circle cx="620" cy="350" r="4" />
        <circle cx="350" cy="80" r="4" />
        <circle cx="350" cy="620" r="4" />

        <circle cx="150" cy="150" r="3" />
        <circle cx="550" cy="150" r="3" />
        <circle cx="150" cy="550" r="3" />
        <circle cx="550" cy="550" r="3" />
      </g>
    </svg>
  );
}
