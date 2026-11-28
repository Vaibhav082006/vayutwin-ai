// Realistic winter smog air quality dataset for Indian urban centers
export const CITIES_DATA = [
  {
    id: 'delhi-ncr',
    name: 'Delhi NCR',
    state: 'National Capital Region',
    aqi: 382,
    category: 'Severe',
    categoryColor: '#DC2626',
    categoryBadgeBg: 'bg-red-500/15 text-red-400 border-red-500/30',
    glowColor: 'shadow-glow-red',
    accentBorder: 'border-red-500/40',
    primaryPollutant: 'PM2.5',
    pm25: 294.6, // ug/m3
    pm10: 432.1,
    temp: '14°C',
    humidity: '82%',
    windSpeed: '4 km/h (Calm)',
    prominentSource: 'Boundary-layer inversion & stubble/vehicular aerosol buildup',
    station: 'Anand Vihar / IGI Airport CPCB Monitoring Station',
    healthAlert: 'Emergency: Active health alert. Healthy individuals experience fatigue; serious aggravation of heart/lung disease.',
    hourlyTrend: [
      { time: '06:00 AM', aqi: 412, status: 'Hazardous' },
      { time: '09:00 AM', aqi: 395, status: 'Severe' },
      { time: '12:00 PM', aqi: 340, status: 'Very Poor' },
      { time: '03:00 PM', aqi: 310, status: 'Very Poor' },
      { time: '06:00 PM', aqi: 375, status: 'Severe' },
      { time: '09:00 PM', aqi: 398, status: 'Severe' }
    ],
    safeWindow: '01:30 PM – 03:30 PM (Avoid early morning before 10 AM)'
  },
  {
    id: 'bhopal',
    name: 'Bhopal',
    state: 'Madhya Pradesh',
    aqi: 248,
    category: 'Very Poor',
    categoryColor: '#EF4444',
    categoryBadgeBg: 'bg-red-500/15 text-red-400 border-red-500/30',
    glowColor: 'shadow-glow-red',
    accentBorder: 'border-red-500/40',
    primaryPollutant: 'PM2.5',
    pm25: 154.2,
    pm10: 228.0,
    temp: '17°C',
    humidity: '68%',
    windSpeed: '7 km/h',
    prominentSource: 'Valley nocturnal inversion & construction/biomass haze',
    station: 'TT Nagar / MPPCB Smart City Sensor',
    healthAlert: 'Prolonged exposure produces respiratory illness to individuals on exertion.',
    hourlyTrend: [
      { time: '06:00 AM', aqi: 285, status: 'Very Poor' },
      { time: '09:00 AM', aqi: 260, status: 'Very Poor' },
      { time: '12:00 PM', aqi: 215, status: 'Poor' },
      { time: '03:00 PM', aqi: 198, status: 'Moderate' },
      { time: '06:00 PM', aqi: 242, status: 'Very Poor' },
      { time: '09:00 PM', aqi: 268, status: 'Very Poor' }
    ],
    safeWindow: '02:00 PM – 04:30 PM'
  },
  {
    id: 'lucknow',
    name: 'Lucknow',
    state: 'Uttar Pradesh',
    aqi: 335,
    category: 'Very Poor',
    categoryColor: '#EF4444',
    categoryBadgeBg: 'bg-red-500/15 text-red-400 border-red-500/30',
    glowColor: 'shadow-glow-red',
    accentBorder: 'border-red-500/40',
    primaryPollutant: 'PM2.5',
    pm25: 245.8,
    pm10: 362.4,
    temp: '15°C',
    humidity: '79%',
    windSpeed: '5 km/h',
    prominentSource: 'Gangetic plain stagnant smog & dense fog condensation',
    station: 'Lalbagh UPPCB Continuous Monitoring',
    healthAlert: 'Respiratory distress on prolonged exposure. Significant risk for asthmatics.',
    hourlyTrend: [
      { time: '06:00 AM', aqi: 365, status: 'Severe' },
      { time: '09:00 AM', aqi: 345, status: 'Very Poor' },
      { time: '12:00 PM', aqi: 295, status: 'Poor' },
      { time: '03:00 PM', aqi: 270, status: 'Poor' },
      { time: '06:00 PM', aqi: 325, status: 'Very Poor' },
      { time: '09:00 PM', aqi: 350, status: 'Very Poor' }
    ],
    safeWindow: '01:00 PM – 03:00 PM'
  },
  {
    id: 'mumbai',
    name: 'Mumbai',
    state: 'Maharashtra',
    aqi: 174,
    category: 'Moderate',
    categoryColor: '#F59E0B',
    categoryBadgeBg: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
    glowColor: 'shadow-glow-amber',
    accentBorder: 'border-amber-500/40',
    primaryPollutant: 'PM10',
    pm25: 88.5,
    pm10: 182.0,
    temp: '26°C',
    humidity: '64%',
    windSpeed: '12 km/h (Sea breeze)',
    prominentSource: 'Coastal construction dust + coastal thermal inversion traps',
    station: 'Bandra-Kurla Complex (BKC) MPCB',
    healthAlert: 'Breathing discomfort to sensitive people with lung/heart disease and children.',
    hourlyTrend: [
      { time: '06:00 AM', aqi: 195, status: 'Moderate' },
      { time: '09:00 AM', aqi: 182, status: 'Moderate' },
      { time: '12:00 PM', aqi: 155, status: 'Moderate' },
      { time: '03:00 PM', aqi: 140, status: 'Moderate' },
      { time: '06:00 PM', aqi: 170, status: 'Moderate' },
      { time: '09:00 PM', aqi: 185, status: 'Moderate' }
    ],
    safeWindow: '11:00 AM – 04:00 PM'
  },
  {
    id: 'bengaluru',
    name: 'Bengaluru',
    state: 'Karnataka',
    aqi: 86,
    category: 'Satisfactory',
    categoryColor: '#10B981',
    categoryBadgeBg: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
    glowColor: 'shadow-glow-emerald',
    accentBorder: 'border-emerald-500/40',
    primaryPollutant: 'PM10',
    pm25: 38.2,
    pm10: 89.4,
    temp: '21°C',
    humidity: '55%',
    windSpeed: '14 km/h',
    prominentSource: 'Vehicular ring road corridors & localized road dust',
    station: 'BTM Layout KSPCB Sensor',
    healthAlert: 'Minor breathing discomfort to sensitive people. Generally acceptable for outdoor activities.',
    hourlyTrend: [
      { time: '06:00 AM', aqi: 98, status: 'Satisfactory' },
      { time: '09:00 AM', aqi: 110, status: 'Moderate' },
      { time: '12:00 PM', aqi: 82, status: 'Satisfactory' },
      { time: '03:00 PM', aqi: 75, status: 'Satisfactory' },
      { time: '06:00 PM', aqi: 94, status: 'Satisfactory' },
      { time: '09:00 PM', aqi: 88, status: 'Satisfactory' }
    ],
    safeWindow: 'Good throughout the day; avoid peak 8-10 AM commute junctions'
  },
  {
    id: 'kolkata',
    name: 'Kolkata',
    state: 'West Bengal',
    aqi: 268,
    category: 'Very Poor',
    categoryColor: '#EF4444',
    categoryBadgeBg: 'bg-red-500/15 text-red-400 border-red-500/30',
    glowColor: 'shadow-glow-red',
    accentBorder: 'border-red-500/40',
    primaryPollutant: 'PM2.5',
    pm25: 188.4,
    pm10: 275.2,
    temp: '19°C',
    humidity: '74%',
    windSpeed: '6 km/h',
    prominentSource: 'Diesel traffic & eastern riverine boundary layer trapping',
    station: 'Victoria Memorial WBPCB Station',
    healthAlert: 'May cause respiratory distress for sensitive individuals and irritation for all.',
    hourlyTrend: [
      { time: '06:00 AM', aqi: 295, status: 'Very Poor' },
      { time: '09:00 AM', aqi: 278, status: 'Very Poor' },
      { time: '12:00 PM', aqi: 230, status: 'Poor' },
      { time: '03:00 PM', aqi: 210, status: 'Poor' },
      { time: '06:00 PM', aqi: 260, status: 'Very Poor' },
      { time: '09:00 PM', aqi: 282, status: 'Very Poor' }
    ],
    safeWindow: '01:00 PM – 03:30 PM'
  },
  {
    id: 'patna',
    name: 'Patna',
    state: 'Bihar',
    aqi: 356,
    category: 'Severe',
    categoryColor: '#DC2626',
    categoryBadgeBg: 'bg-red-500/15 text-red-400 border-red-500/30',
    glowColor: 'shadow-glow-red',
    accentBorder: 'border-red-500/40',
    primaryPollutant: 'PM2.5',
    pm25: 272.0,
    pm10: 395.5,
    temp: '16°C',
    humidity: '81%',
    windSpeed: '4 km/h',
    prominentSource: 'Deep valley winter inversion & high particulate load',
    station: 'Muradpur BSPCB Live Monitoring',
    healthAlert: 'Healthy individuals may experience reduced stamina and airway irritation.',
    hourlyTrend: [
      { time: '06:00 AM', aqi: 388, status: 'Severe' },
      { time: '09:00 AM', aqi: 362, status: 'Severe' },
      { time: '12:00 PM', aqi: 310, status: 'Very Poor' },
      { time: '03:00 PM', aqi: 285, status: 'Very Poor' },
      { time: '06:00 PM', aqi: 345, status: 'Very Poor' },
      { time: '09:00 PM', aqi: 370, status: 'Severe' }
    ],
    safeWindow: '01:30 PM – 03:00 PM'
  }
];

export const VULNERABILITY_OPTIONS = [
  {
    id: 'kids',
    label: 'Kids at Home',
    desc: 'Under 12 yrs (Higher breathing rate & developing alveoli)',
    icon: 'Baby',
    color: 'text-amber-400',
    border: 'hover:border-amber-400/50'
  },
  {
    id: 'elderly',
    label: 'Elderly',
    desc: '60+ yrs (Cardiovascular & arterial stiffness sensitivity)',
    icon: 'HeartPulse',
    color: 'text-rose-400',
    border: 'hover:border-rose-400/50'
  },
  {
    id: 'asthma',
    label: 'Asthma/Allergy',
    desc: 'Hypersensitive bronchial reactivity to micro-PM2.5',
    icon: 'Activity',
    color: 'text-red-400',
    border: 'hover:border-red-400/50'
  },
  {
    id: 'healthy',
    label: 'Healthy Adults',
    desc: 'General exposure monitoring & exercise threshold',
    icon: 'ShieldCheck',
    color: 'text-emerald-400',
    border: 'hover:border-emerald-400/50'
  }
];

export const COMMUTE_OPTIONS = [
  {
    id: 'car_bike',
    title: 'Car / Bike',
    desc: 'Roadside traffic exhaust & micro-particulate inhalation',
    icon: 'Car',
    badge: 'High Exposure'
  },
  {
    id: 'public_transit',
    title: 'Public Transport',
    desc: 'Metro/bus platforms with localized particulate peaks',
    icon: 'Bus',
    badge: 'Moderate-High'
  },
  {
    id: 'wfh',
    title: 'Work From Home',
    desc: 'Sealed indoor micro-climate; ventilation required',
    icon: 'Home',
    badge: 'Controllable'
  },
  {
    id: 'outdoor_exercise',
    title: 'Outdoor Exercise',
    desc: '5x higher lung ventilation volume during morning hours',
    icon: 'Footprints',
    badge: 'Critical Hazard'
  }
];
