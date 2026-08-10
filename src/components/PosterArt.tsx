import type { Edition } from "@/lib/types";

interface PosterArtProps {
  edition: Edition;
  className?: string;
}

export function PosterArt({ edition, className = "" }: PosterArtProps) {
  switch (edition.slug) {
    case "coastal-fog":
      return <CoastalFogPoster className={className} colors={edition} />;
    case "night-bloom":
      return <NightBloomPoster className={className} colors={edition} />;
    case "signal-fire":
      return <SignalFirePoster className={className} colors={edition} />;
    default:
      return null;
  }
}

function CoastalFogPoster({
  className,
  colors,
}: {
  className?: string;
  colors: Edition;
}) {
  return (
    <svg
      viewBox="0 0 400 520"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      aria-label={`${colors.title} poster artwork`}
    >
      <rect width="400" height="520" fill={colors.heroColor} />
      <rect x="20" y="20" width="360" height="480" fill="#F2EBE0" />

      {/* Sky gradient bands */}
      <rect x="20" y="20" width="360" height="120" fill="#B8C9D9" opacity="0.6" />
      <rect x="20" y="100" width="360" height="80" fill="#8BA4B8" opacity="0.5" />
      <rect x="20" y="160" width="360" height="100" fill="#6B8CA3" opacity="0.4" />

      {/* Fog layers */}
      <ellipse cx="200" cy="220" rx="200" ry="40" fill="#E8E0D4" opacity="0.9" />
      <ellipse cx="180" cy="250" rx="180" ry="35" fill="#D4CCC0" opacity="0.7" />
      <ellipse cx="220" cy="280" rx="190" ry="30" fill="#C8C0B4" opacity="0.6" />

      {/* Cliffs */}
      <path
        d="M20 320 L80 280 L120 300 L160 260 L200 290 L240 250 L280 270 L320 240 L360 280 L380 300 L380 500 L20 500 Z"
        fill={colors.heroColor}
      />
      <path
        d="M20 380 L60 360 L100 370 L140 350 L180 365 L220 345 L260 355 L300 340 L340 360 L380 350 L380 500 L20 500 Z"
        fill="#2C4A5E"
        opacity="0.5"
      />

      {/* Water */}
      <rect x="20" y="420" width="360" height="80" fill="#3D5A73" opacity="0.3" />

      {/* Type specimen elements */}
      <text
        x="40"
        y="60"
        fontFamily="serif"
        fontSize="11"
        fill="#1C1814"
        letterSpacing="4"
      >
        ELLIS PRESS
      </text>
      <text
        x="40"
        y="470"
        fontFamily="serif"
        fontSize="28"
        fill="#1C1814"
        fontWeight="bold"
      >
        COASTAL
      </text>
      <text
        x="40"
        y="498"
        fontFamily="serif"
        fontSize="28"
        fill="#1C1814"
        fontWeight="bold"
      >
        FOG
      </text>
      <text x="300" y="498" fontFamily="monospace" fontSize="10" fill="#B8492B">
        № 1/25
      </text>

      {/* Registration mark */}
      <circle cx="370" cy="40" r="6" stroke="#B8492B" strokeWidth="1" fill="none" />
    </svg>
  );
}

function NightBloomPoster({
  className,
  colors,
}: {
  className?: string;
  colors: Edition;
}) {
  return (
    <svg
      viewBox="0 0 400 520"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      aria-label={`${colors.title} poster artwork`}
    >
      <rect width="400" height="520" fill="#1A1218" />
      <rect x="20" y="20" width="360" height="480" fill="#1A1218" />

      {/* Stars */}
      {[
        [60, 50], [120, 80], [300, 60], [340, 100], [80, 120], [250, 90],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="1.5" fill={colors.accentColor} opacity="0.6" />
      ))}

      {/* Flower petals */}
      {[0, 72, 144, 216, 288].map((angle) => (
        <ellipse
          key={angle}
          cx="200"
          cy="280"
          rx="35"
          ry="90"
          fill={colors.heroColor}
          opacity="0.85"
          transform={`rotate(${angle} 200 280)`}
        />
      ))}

      {/* Flower center */}
      <circle cx="200" cy="280" r="30" fill={colors.accentColor} />
      <circle cx="200" cy="280" r="18" fill="#2A1520" />

      {/* Stem */}
      <path
        d="M200 310 Q195 380 190 450 Q185 480 200 490"
        stroke="#3D5A3D"
        strokeWidth="4"
        fill="none"
      />

      {/* Leaves */}
      <ellipse cx="170" cy="400" rx="25" ry="12" fill="#3D5A3D" transform="rotate(-30 170 400)" />
      <ellipse cx="230" cy="420" rx="25" ry="12" fill="#3D5A3D" transform="rotate(30 230 420)" />

      <text
        x="40"
        y="60"
        fontFamily="serif"
        fontSize="11"
        fill={colors.accentColor}
        letterSpacing="4"
      >
        ELLIS PRESS
      </text>
      <text
        x="40"
        y="470"
        fontFamily="serif"
        fontSize="24"
        fill="#F2EBE0"
        fontStyle="italic"
      >
        Night Bloom
      </text>
      <text x="300" y="498" fontFamily="monospace" fontSize="10" fill={colors.accentColor}>
        № 1/15
      </text>
    </svg>
  );
}

function SignalFirePoster({
  className,
  colors,
}: {
  className?: string;
  colors: Edition;
}) {
  return (
    <svg
      viewBox="0 0 400 520"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      aria-label={`${colors.title} poster artwork`}
    >
      <rect width="400" height="520" fill="#F2EBE0" />
      <rect x="20" y="20" width="360" height="480" fill="#F2EBE0" />

      {/* Geometric warning pattern */}
      <polygon
        points="200,80 320,380 80,380"
        fill="none"
        stroke={colors.heroColor}
        strokeWidth="3"
      />
      <polygon
        points="200,120 280,360 120,360"
        fill={colors.heroColor}
        opacity="0.15"
      />
      <polygon
        points="200,160 240,340 160,340"
        fill={colors.heroColor}
        opacity="0.4"
      />

      {/* Flame bars */}
      {[0, 1, 2, 3, 4].map((i) => (
        <rect
          key={i}
          x={100 + i * 50}
          y={400 - i * 15}
          width="30"
          height={60 + i * 20}
          fill={colors.heroColor}
          opacity={0.3 + i * 0.15}
        />
      ))}

      {/* Exclamation */}
      <rect x="190" y="200" width="20" height="100" fill={colors.accentColor} />
      <rect x="190" y="320" width="20" height="20" fill={colors.accentColor} />

      <text
        x="40"
        y="60"
        fontFamily="monospace"
        fontSize="11"
        fill={colors.accentColor}
        letterSpacing="4"
      >
        WARNING №7
      </text>
      <text
        x="40"
        y="470"
        fontFamily="monospace"
        fontSize="32"
        fill={colors.heroColor}
        fontWeight="bold"
        letterSpacing="-1"
      >
        SIGNAL
      </text>
      <text
        x="40"
        y="498"
        fontFamily="monospace"
        fontSize="32"
        fill={colors.heroColor}
        fontWeight="bold"
        letterSpacing="-1"
      >
        FIRE
      </text>
      <text x="300" y="498" fontFamily="monospace" fontSize="10" fill="#B8492B">
        № 1/30
      </text>
    </svg>
  );
}
