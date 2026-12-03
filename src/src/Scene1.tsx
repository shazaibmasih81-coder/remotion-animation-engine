import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Parallax camera move
  const bgTranslateX = interpolate(frame, [0, 150], [0, -100], { extrapolateRight: "clamp" });
  const midTranslateX = interpolate(frame, [0, 150], [0, -250], { extrapolateRight: "clamp" });

  // Character entrance spring timing
  const characterEntrance = spring({ frame: frame - 15, fps, config: { damping: 12 } });
  const characterX = interpolate(characterEntrance, [0, 1], [-300, 350]);

  // Audio caption highlight timing
  const captionHighlight = frame > 45 ? "#F59E0B" : "#FFFFFF";

  return (
    <AbsoluteFill style={{ backgroundColor: "#1A1A24", overflow: "hidden" }}>
      {/* Background Layer */}
      <div style={{ position: "absolute", width: "110%", height: "100%", transform: `translateX(${bgTranslateX}px)` }}>
        <svg width="100%" height="100%" viewBox="0 0 1920 1080">
          <defs>
            <linearGradient id="skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#2C1654" />
              <stop offset="100%" stopColor="#D97706" />
            </linearGradient>
          </defs>
          <rect width="100%" height="100%" fill="url(#skyGrad)" />
          <polygon points="-100,1080 400,600 900,1080" fill="#1F1135" opacity="0.7" />
          <polygon points="600,1080 1200,500 1800,1080" fill="#1F1135" opacity="0.7" />
        </svg>
      </div>

      {/* Midground Layer */}
      <div style={{ position: "absolute", width: "120%", height: "100%", transform: `translateX(${midTranslateX}px)` }}>
        <svg width="100%" height="100%" viewBox="0 0 1920 1080">
          <rect x="200" y="450" width="120" height="630" fill="#4A3B32" />
          <rect x="150" y="400" width="220" height="50" fill="#6B5647" />
          <rect x="700" y="450" width="120" height="630" fill="#4A3B32" />
          <rect x="650" y="400" width="220" height="50" fill="#6B5647" />
          <rect x="0" y="900" width="2200" height="180" fill="#2E241E" />
        </svg>
      </div>

      {/* 2D Cutout Character */}
      <div style={{ position: "absolute", bottom: 120, left: 0, transform: `translateX(${characterX}px)` }}>
        <svg width="350" height="600" viewBox="0 0 200 400">
          <path d="M60,180 L140,180 L160,380 L40,380 Z" fill="#991B1B" />
          <rect x="80" y="100" width="40" height="80" fill="#FDE047" />
          <circle cx="100" cy="70" r="35" fill="#E5C07B" />
          <rect x="75" y="25" width="50" height="20" fill="#1E293B" />
        </svg>
      </div>

      {/* Audio Captions */}
      <div style={{ position: "absolute", bottom: 60, width: "100%", textAlign: "center" }}>
        <span style={{ fontFamily: "sans-serif", fontSize: 48, fontWeight: 800, color: "#FFFFFF", backgroundColor: "rgba(0,0,0,0.65)", padding: "12px 28px", borderRadius: "8px" }}>
          The empire faced a <span style={{ color: captionHighlight }}>new era</span>.
        </span>
      </div>
    </AbsoluteFill>
  );
};
