import { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

interface TelemetryChartsProps {
  velocity: number;
  altitude: number;
}

interface DataPoint {
  time: string;
  velocity: number;
  altitude: number;
}

export function TelemetryCharts({ velocity, altitude }: TelemetryChartsProps) {
  const [data, setData] = useState<DataPoint[]>([]);

  useEffect(() => {
    // Generate a new data point
    const now = new Date();
    const point: DataPoint = {
      time: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      velocity,
      altitude,
    };
    
    // Maintain a window of 30 points (approx 30 seconds if updated every second)
    setData(prev => {
      const newData = [...prev, point];
      if (newData.length > 30) return newData.slice(-30);
      return newData;
    });
  }, [velocity, altitude]);

  if (data.length === 0) return null;

  return (
    <div className="flex flex-col gap-4">
      {/* Velocity Chart */}
      <div className="h-40 bg-zinc-900/50 p-4 rounded-xl border border-zinc-800">
        <h4 className="text-zinc-400 text-xs font-mono uppercase mb-2">Velocity (km/h) Trend</h4>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorVel" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="time" hide />
            <YAxis domain={['auto', 'auto']} hide />
            <Tooltip
              contentStyle={{ backgroundColor: '#18181b', border: '1px solid #27272a' }}
              labelStyle={{ color: '#a1a1aa' }}
              itemStyle={{ color: '#60a5fa' }}
            />
            <Area
              type="monotone"
              dataKey="velocity"
              stroke="#3b82f6"
              fillOpacity={1}
              fill="url(#colorVel)"
              isAnimationActive={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      
      {/* Altitude Chart */}
      <div className="h-40 bg-zinc-900/50 p-4 rounded-xl border border-zinc-800">
        <h4 className="text-zinc-400 text-xs font-mono uppercase mb-2">Altitude (km) Trend</h4>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorAlt" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="time" hide />
            <YAxis domain={['auto', 'auto']} hide />
            <Tooltip
              contentStyle={{ backgroundColor: '#18181b', border: '1px solid #27272a' }}
              labelStyle={{ color: '#a1a1aa' }}
              itemStyle={{ color: '#34d399' }}
            />
            <Area
              type="monotone"
              dataKey="altitude"
              stroke="#10b981"
              fillOpacity={1}
              fill="url(#colorAlt)"
              isAnimationActive={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
