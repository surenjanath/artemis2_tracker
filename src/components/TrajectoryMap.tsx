import { motion } from 'framer-motion';

interface TrajectoryMapProps {
  progressPercent: number; // 0 to 100
}

export function TrajectoryMap({ progressPercent }: TrajectoryMapProps) {
  // Calculate position along path based on progressPercent (0 to 1)
  const normProgress = Math.max(0, Math.min(progressPercent / 100, 1));
  
  return (
    <div className="relative w-full aspect-video bg-black/50 border border-zinc-800 rounded-xl overflow-hidden shadow-[0_0_30px_rgba(0,100,255,0.1)]">
      {/* Stars background */}
      <div className="absolute inset-0 opacity-40">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-white rounded-full"
            style={{
              width: Math.random() * 2 + 'px',
              height: Math.random() * 2 + 'px',
              top: Math.random() * 100 + '%',
              left: Math.random() * 100 + '%',
              opacity: Math.random() * 0.8 + 0.2,
            }}
          />
        ))}
      </div>
      
      {/* SVG Container */}
      <svg viewBox="0 0 1000 400" className="w-full h-full relative z-10">
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3.5" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        
        {/* The Trajectory Path */}
        <path
          d="M 150 200 C 350 50, 600 50, 800 200 C 900 280, 900 120, 800 200 C 600 350, 350 350, 150 200"
          fill="none"
          stroke="rgba(0, 150, 255, 0.3)"
          strokeWidth="3"
          strokeDasharray="10 10"
        />
        
        {/* Progress Path */}
        <motion.path
          d="M 150 200 C 350 50, 600 50, 800 200 C 900 280, 900 120, 800 200 C 600 350, 350 350, 150 200"
          fill="none"
          stroke="url(#gradient)"
          strokeWidth="4"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: normProgress }}
          transition={{ duration: 0.5 }}
          style={{ filter: "url(#glow)" }}
        />

        <linearGradient id="gradient" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#0ea5e9" />
          <stop offset="100%" stopColor="#3b82f6" />
        </linearGradient>
        
        {/* Earth */}
        <g transform="translate(150, 200)">
          <circle r="35" fill="#1e3a8a" stroke="#60a5fa" strokeWidth="2" filter="url(#glow)"/>
          <text x="0" y="55" fill="#94a3b8" fontSize="14" textAnchor="middle" className="font-mono tracking-widest">EARTH</text>
        </g>
        
        {/* Moon */}
        <g transform="translate(850, 200)">
          <circle r="15" fill="#475569" stroke="#94a3b8" strokeWidth="1.5" />
          <text x="0" y="35" fill="#94a3b8" fontSize="14" textAnchor="middle" className="font-mono tracking-widest">MOON</text>
        </g>
      </svg>
      
      {/* Label overlays */}
      <div className="absolute top-4 left-4 z-20">
        <h3 className="text-zinc-200 text-sm font-semibold tracking-wider flex items-center gap-2 uppercase">
          <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
          Live Orbital Position
        </h3>
        <p className="text-zinc-500 text-xs mt-1">Free-Return Trajectory Visualization</p>
      </div>
    </div>
  );
}
