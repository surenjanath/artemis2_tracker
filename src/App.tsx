import { useTelemetry } from './hooks/useTelemetry';
import { DashboardMetrics } from './components/DashboardMetrics';
import { TrajectoryMap } from './components/TrajectoryMap';
import { CrewStatus } from './components/CrewStatus';
import { TelemetryCharts } from './components/TelemetryCharts';
import { LiveCamera } from './components/LiveCamera';
import { Rocket, Satellite, Activity, Globe, Wifi } from 'lucide-react';

function App() {
  // Let's assume we are halfway through the mission (120 hours) to show some cool data
  // Or maybe a random time. I'll pick 48 hours for early transit.
  const telemetry = useTelemetry(48.5);

  return (
    <div className="min-h-screen bg-zinc-950 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/10 via-zinc-950 to-zinc-950 text-zinc-100 font-sans selection:bg-blue-500/30 overflow-x-hidden">
      {/* Top Navigation Bar */}
      <header className="border-b border-zinc-800 bg-zinc-900/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center border border-blue-400/30 shadow-[0_0_15px_rgba(37,99,235,0.5)]">
              <Rocket className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
                ARTEMIS II <span className="text-zinc-500 font-normal">|</span> LIVE TRACKER
              </h1>
              <p className="text-blue-400 text-xs font-mono uppercase tracking-widest flex items-center gap-1">
                <Satellite className="w-3 h-3" />
                Orion Spacecraft Telemetry
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 bg-zinc-800/50 px-3 py-1.5 rounded-md border border-zinc-700/50">
              <Wifi className="w-4 h-4 text-emerald-400" />
              <span className="text-zinc-300 text-sm font-mono hidden sm:inline">DSN: LOCKED</span>
            </div>
            <div className="flex flex-col items-end">
              <span className="text-zinc-500 text-xs font-mono uppercase tracking-widest">Mission Time (MET)</span>
              <span className="text-xl font-mono text-white font-bold tracking-wider">{telemetry.metFormatted}</span>
            </div>
            <div className="hidden sm:flex flex-col items-end border-l border-zinc-800 pl-6">
              <span className="text-blue-500 text-xs font-mono uppercase tracking-widest">ETA SPLASHDOWN</span>
              <span className="text-xl font-mono text-blue-400 font-bold tracking-wider">{telemetry.etaSplashdown}</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        
        {/* Mission Status Strip */}
        <div className="flex items-center justify-between bg-blue-950/20 border border-blue-900/50 rounded-xl p-4">
          <div className="flex items-center gap-3">
            <Activity className="w-5 h-5 text-blue-400" />
            <div>
              <h2 className="text-zinc-200 text-sm font-semibold tracking-wider uppercase">Current Phase</h2>
              <p className="text-blue-400 text-lg font-mono">{telemetry.phase}</p>
            </div>
          </div>
          <div className="text-right">
            <h2 className="text-zinc-200 text-sm font-semibold tracking-wider uppercase">Mission Progress</h2>
            <p className="text-zinc-400 text-sm font-mono">{telemetry.progressPercent.toFixed(1)}% Complete</p>
          </div>
        </div>

        {/* Top KPI Metrics Row */}
        <DashboardMetrics data={telemetry} />

        {/* Main Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Left Column: Maps & Vis */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <div className="bg-zinc-900/40 border border-zinc-800 rounded-xl p-5 relative overflow-hidden">
              <TrajectoryMap progressPercent={telemetry.progressPercent} />
            </div>
            
            <div className="h-full min-h-[300px]">
              <LiveCamera />
            </div>
          </div>

          {/* Right Column: Crew & Data */}
          <div className="flex flex-col gap-6">
            <CrewStatus />
            
            <div className="bg-zinc-900/40 p-5 border border-zinc-800 rounded-xl flex-1 flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-zinc-200 text-sm font-semibold tracking-wider uppercase">Live Telemetry</h2>
                  <p className="text-zinc-500 text-xs">Real-time Data Streaming</p>
                </div>
                <Globe className="w-5 h-5 text-zinc-600" />
              </div>
              <TelemetryCharts velocity={telemetry.velocity} altitude={telemetry.altitude} />
            </div>
          </div>
        </div>

      </main>
      
      {/* Footer */}
      <footer className="border-t border-zinc-800 bg-zinc-950 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-zinc-500 text-xs font-mono">
            NOT AFFILIATED WITH NASA. DATA IS SIMULATED FOR EDUCATIONAL PURPOSES. <br/>
            TRACKING ARTEMIS II LUNAR FLYBY MISSION.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
