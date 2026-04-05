import { User, Activity, Heart, ShieldAlert } from 'lucide-react';

const CREW = [
  { name: 'Reid Wiseman', role: 'Commander', agency: 'NASA' },
  { name: 'Victor Glover', role: 'Pilot', agency: 'NASA' },
  { name: 'Christina Koch', role: 'Mission Specialist 1', agency: 'NASA' },
  { name: 'Jeremy Hansen', role: 'Mission Specialist 2', agency: 'CSA' },
];

export function CrewStatus() {
  return (
    <div className="bg-zinc-900/40 p-5 border border-zinc-800 rounded-xl">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-8 h-8 rounded bg-blue-500/10 flex items-center justify-center border border-blue-500/20">
          <User className="w-4 h-4 text-blue-400" />
        </div>
        <div>
          <h2 className="text-zinc-200 text-sm font-semibold tracking-wider uppercase">Crew Vitals</h2>
          <p className="text-zinc-500 text-xs">Biomedical Telemetry</p>
        </div>
      </div>

      <div className="space-y-4">
        {CREW.map((member, i) => (
          <div key={i} className="flex flex-col gap-2 p-3 bg-zinc-950/50 rounded-lg border border-zinc-800/50">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-zinc-300 text-sm font-semibold">{member.name}</h3>
                <p className="text-zinc-500 text-xs font-mono">{member.role} • {member.agency}</p>
              </div>
              <div className="flex items-center gap-1.5 bg-green-500/10 px-2 py-1 rounded border border-green-500/20">
                <Activity className="w-3 h-3 text-green-400" />
                <span className="text-green-400 text-xs font-mono uppercase">Go</span>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-2 mt-2">
              <div className="flex items-center gap-2 bg-zinc-900 p-2 rounded border border-zinc-800">
                <Heart className="w-3 h-3 text-red-400" />
                <span className="text-zinc-400 text-xs font-mono">{65 + Math.floor(Math.random() * 15)} BPM</span>
              </div>
              <div className="flex items-center gap-2 bg-zinc-900 p-2 rounded border border-zinc-800">
                <ShieldAlert className="w-3 h-3 text-yellow-400" />
                <span className="text-zinc-400 text-xs font-mono">{(98.6 + (Math.random() * 0.4)).toFixed(1)} °F</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
