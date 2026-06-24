export const MACHINES = [
  {
    id: 1,
    name: 'Centrifugal Pump #1',
    type: 'pump',
    location: 'Process Line A',
    criticality: 'Critical',
    nominalVibration: 2.1,
    nominalTemp: 48,
    nominalRpm: 2950,
    healthScore: 91,
    degrading: false,
  },
  {
    id: 2,
    name: 'Induction Motor #3',
    type: 'motor',
    location: 'Assembly Line B',
    criticality: 'Critical',
    nominalVibration: 3.2,
    nominalTemp: 62,
    nominalRpm: 1480,
    healthScore: 72,
    degrading: true, // this one degrades over time
  },
  {
    id: 3,
    name: 'Air Compressor #2',
    type: 'compressor',
    location: 'Utility Room',
    criticality: 'High',
    nominalVibration: 4.8,
    nominalTemp: 71,
    nominalRpm: 960,
    healthScore: 85,
    degrading: false,
  },
  {
    id: 4,
    name: 'Conveyor Belt Drive',
    type: 'conveyor',
    location: 'Packaging Line',
    criticality: 'Medium',
    nominalVibration: 1.4,
    nominalTemp: 39,
    nominalRpm: 450,
    healthScore: 88,
    degrading: false,
  },
  {
    id: 5,
    name: 'Cooling Tower Fan',
    type: 'fan',
    location: 'Rooftop HVAC',
    criticality: 'Medium',
    nominalVibration: 2.6,
    nominalTemp: 34,
    nominalRpm: 720,
    healthScore: 94,
    degrading: false,
  },
];

export function getStatusFromHealth(score) {
  if (score >= 85) return 'HEALTHY';
  if (score >= 60) return 'WARNING';
  if (score >= 35) return 'DEGRADED';
  return 'CRITICAL';
}

export function getStatusColor(score) {
  if (score >= 85) return '#22c55e';
  if (score >= 60) return '#eab308';
  if (score >= 35) return '#f97316';
  return '#ef4444';
}
