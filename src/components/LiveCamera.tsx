import { useState, useEffect } from 'react';
import { Camera, Signal, RefreshCw } from 'lucide-react';

const CAMERAS = [
  { name: 'CAM-1 (Service Module)', url: 'https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?q=80&w=1000&auto=format&fit=crop' }, // Earth
  { name: 'CAM-2 (Solar Array Wing)', url: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=1000&auto=format&fit=crop' }, // Space view
  { name: 'CAM-3 (Orion Forward)', url: 'https://images.unsplash.com/photo-1541873676-a18131494184?q=80&w=1000&auto=format&fit=crop' }, // Moon view
];

export function LiveCamera() {
  const [activeCam, setActiveCam] = useState(0);
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    // Auto cycle cameras every 30 seconds
    const interval = setInterval(() => {
      cycleCamera();
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  const cycleCamera = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setActiveCam((prev) => (prev + 1) % CAMERAS.length);
      setIsRefreshing(false);
    }, 1500); // 1.5s simulated static/switch time
  };

  return (
    <div className="bg-zinc-900/40 border border-zinc-800 rounded-xl overflow-hidden flex flex-col h-full">
      <div className="p-4 border-b border-zinc-800 flex items-center justify-between bg-zinc-950/50">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-2 py-1 bg-red-500/10 rounded border border-red-500/20">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <span className="text-red-500 text-xs font-mono uppercase tracking-wider">Live</span>
          </div>
          <h2 className="text-zinc-300 text-sm font-semibold tracking-wider flex items-center gap-2">
            <Camera className="w-4 h-4" />
            External Feeds
          </h2>
        </div>
        <button
          onClick={cycleCamera}
          className="p-1.5 hover:bg-zinc-800 rounded-md transition-colors"
          title="Cycle Camera"
        >
          <RefreshCw className={`w-4 h-4 text-zinc-500 ${isRefreshing ? 'animate-spin text-blue-400' : ''}`} />
        </button>
      </div>

      <div className="relative flex-1 bg-black min-h-[250px] flex items-center justify-center overflow-hidden group">
        {isRefreshing ? (
          <div className="flex flex-col items-center justify-center text-zinc-600 gap-3 w-full h-full noise-bg">
            <Signal className="w-8 h-8 animate-pulse" />
            <span className="text-xs font-mono uppercase tracking-widest">Acquiring Signal...</span>
          </div>
        ) : (
          <>
            <img
              src={CAMERAS[activeCam].url}
              alt={CAMERAS[activeCam].name}
              className="absolute inset-0 w-full h-full object-cover opacity-90 transition-opacity duration-1000"
            />
            {/* TV static overlay effect */}
            <div className="absolute inset-0 pointer-events-none mix-blend-overlay opacity-20 bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E')]" />
            {/* Scanlines */}
            <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%] opacity-20" />
            
            {/* OSD (On Screen Display) */}
            <div className="absolute inset-4 flex flex-col justify-between pointer-events-none">
              <div className="flex justify-between items-start">
                <span className="text-white/70 font-mono text-xs drop-shadow-md bg-black/40 px-2 py-1 rounded">
                  {CAMERAS[activeCam].name}
                </span>
                <span className="text-white/70 font-mono text-xs drop-shadow-md bg-black/40 px-2 py-1 rounded flex items-center gap-2">
                  <Signal className="w-3 h-3 text-green-400" /> REC
                </span>
              </div>
              <div className="flex justify-between items-end">
                <div className="text-white/50 font-mono text-[10px] space-y-1 bg-black/40 p-2 rounded">
                  <p>SYS: NOMINAL</p>
                  <p>TEMP: -120°C</p>
                  <p>EXP: AUTO</p>
                </div>
                <div className="w-32 h-2 border-x-2 border-b-2 border-white/30" />
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
