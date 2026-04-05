import { TelemetryData } from '../hooks/useTelemetry';
import { Gauge, ArrowUpRight, ArrowDownRight, Compass, Rocket } from 'lucide-react';

interface Props {
  data: TelemetryData;
}

export function DashboardMetrics({ data }: Props) {
  const formatNumber = (num: number) => num.toLocaleString('en-US', { maximumFractionDigits: 0 });

  const metrics = [
    { label: 'Velocity', value: formatNumber(data.velocity), unit: 'km/h', icon: <Rocket className="w-5 h-5 text-blue-400" /> },
    { label: 'Altitude', value: formatNumber(data.altitude), unit: 'km', icon: <ArrowUpRight className="w-5 h-5 text-emerald-400" /> },
    { label: 'Earth Distance', value: formatNumber(data.earthDistance), unit: 'km', icon: <Compass className="w-5 h-5 text-cyan-400" /> },
    { label: 'Moon Distance', value: formatNumber(data.moonDistance), unit: 'km', icon: <ArrowDownRight className="w-5 h-5 text-purple-400" /> },
    { label: 'G-Force', value: data.gForce.toFixed(2), unit: 'G', icon: <Gauge className="w-5 h-5 text-orange-400" /> },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 w-full">
      {metrics.map((m, i) => (
        <div key={i} className="bg-zinc-900/40 p-5 rounded-xl border border-zinc-800 flex flex-col items-center justify-center text-center group hover:bg-zinc-800/50 transition-colors">
          <div className="w-10 h-10 rounded-full bg-zinc-950 flex items-center justify-center border border-zinc-800 mb-3 group-hover:border-zinc-700 transition-colors">
            {m.icon}
          </div>
          <p className="text-zinc-500 text-xs uppercase tracking-widest font-semibold mb-1">{m.label}</p>
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-mono text-zinc-100">{m.value}</span>
            <span className="text-zinc-500 text-xs">{m.unit}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
