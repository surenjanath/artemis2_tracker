import { useState, useEffect } from 'react';

// Total duration of Artemis II mission is approximately 10 days = 240 hours
const MISSION_DURATION_HOURS = 240;
const EARTH_RADIUS = 6371; // km
const EARTH_TO_MOON_DIST = 384400; // km

export interface TelemetryData {
  metHours: number;
  metFormatted: string;
  velocity: number;
  altitude: number;
  earthDistance: number;
  moonDistance: number;
  gForce: number;
  phase: string;
  progressPercent: number;
  etaSplashdown: string;
}

// A simple simulated physics model for a free-return trajectory
// Returns metrics based on hours since launch (0 to 240)
function calculateTelemetry(t: number): TelemetryData {
  const t_clamped = Math.max(0, Math.min(t, MISSION_DURATION_HOURS));
  const progressPercent = (t_clamped / MISSION_DURATION_HOURS) * 100;
  
  // Normalized time (0.0 to 1.0)
  const normT = t_clamped / MISSION_DURATION_HOURS;
  
  // Phase logic
  let phase = "Launch & Ascent";
  if (normT > 0.05 && normT < 0.45) phase = "Outbound Coast";
  if (normT >= 0.45 && normT <= 0.55) phase = "Lunar Flyby";
  if (normT > 0.55 && normT < 0.95) phase = "Return Coast";
  if (normT >= 0.95) phase = "Re-entry & Splashdown";

  // Simulate Earth Distance (km)
  // Starts at 0, goes to 390000 at midpoint, back to 0
  const earthDist = Math.sin(normT * Math.PI) * 390000;
  const earthDistance = Math.max(0, earthDist);
  
  // Altitude from Earth (distance minus radius)
  const altitude = Math.max(0, earthDistance - EARTH_RADIUS);
  
  // Simulate Moon Distance (km)
  // Distance from Earth to Moon is ~384400.
  const moonDistance = Math.abs(EARTH_TO_MOON_DIST - earthDistance);
  
  // Simulate Velocity (km/h)
  // Highest at Earth (39,000), lowest midway (2,000), increases slightly at Moon (9,000)
  let velocity = 0;
  if (normT <= 0.5) {
    // Outbound: Starts at 39000, drops quickly then stabilizes, then rises near moon
    const drop = 39000 * Math.pow(1 - (normT / 0.5), 3);
    const moonPull = 9000 * Math.pow(normT / 0.5, 4);
    velocity = drop + moonPull;
  } else {
    // Return: Leaves moon at 9000, drops, then rises to 40000 at Earth
    const retNorm = (normT - 0.5) / 0.5;
    const drop = 9000 * Math.pow(1 - retNorm, 4);
    const earthPull = 40000 * Math.pow(retNorm, 3);
    velocity = drop + earthPull;
  }
  
  // Small variance to simulate live changing data
  const noise = (Math.random() - 0.5) * 50; 
  velocity = Math.max(0, velocity + noise);
  
  // G-Force (only significant during launch and re-entry)
  let gForce = 1.0;
  if (normT < 0.02) gForce = 1.0 + Math.random() * 3.0; // Launch
  else if (normT > 0.98) gForce = 1.0 + Math.random() * 8.0; // Re-entry
  else gForce = 0.0 + (Math.random() * 0.01); // Microgravity

  // Format MET (Mission Elapsed Time)
  const days = Math.floor(t_clamped / 24);
  const hours = Math.floor(t_clamped % 24);
  const minutes = Math.floor((t_clamped * 60) % 60);
  const seconds = Math.floor((t_clamped * 3600) % 60);
  
  const metFormatted = `T+ ${String(days).padStart(2, '0')}:${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  // ETA Calculation
  const remainingHours = MISSION_DURATION_HOURS - t_clamped;
  const etaDays = Math.floor(remainingHours / 24);
  const etaH = Math.floor(remainingHours % 24);
  const etaM = Math.floor((remainingHours * 60) % 60);
  const etaS = Math.floor((remainingHours * 3600) % 60);
  const etaSplashdown = `T- ${String(etaDays).padStart(2, '0')}:${String(etaH).padStart(2, '0')}:${String(etaM).padStart(2, '0')}:${String(etaS).padStart(2, '0')}`;

  return {
    metHours: t_clamped,
    metFormatted,
    velocity,
    altitude,
    earthDistance,
    moonDistance,
    gForce,
    phase,
    progressPercent,
    etaSplashdown,
  };
}

export function useTelemetry(initialMetHours = 55.4) {
  const [, setMetHours] = useState(initialMetHours); // e.g. Day 2, Hour 7
  const [data, setData] = useState<TelemetryData>(calculateTelemetry(initialMetHours));
  
  useEffect(() => {
    // Update every second (simulating real-time data)
    // Real time progresses by 1 second per second, which is (1/3600) hours.
    const interval = setInterval(() => {
      setMetHours(prev => {
        const nextTime = prev + (1 / 3600);
        setData(calculateTelemetry(nextTime));
        return nextTime;
      });
    }, 1000);
    
    return () => clearInterval(interval);
  }, []);

  return data;
}
