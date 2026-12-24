import React from 'react';
import { Compass } from 'lucide-react';

export default function RouteMapVisual({ trip, onSelectStop }) {
  if (!trip || !trip.stops || trip.stops.length === 0) return null;

  const stops = trip.stops;
  const width = 800;
  const height = 280;

  const points = stops.map((stop, idx) => {
    const stepX = (width - 160) / Math.max(1, stops.length - 1);
    const x = 80 + idx * stepX;
    const y = idx % 2 === 0 ? 85 : 185;
    return { ...stop, x, y };
  });

  let pathD = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const current = points[i];
    const next = points[i + 1];
    const controlX1 = current.x + (next.x - current.x) / 2;
    const controlY1 = current.y - 45;
    const controlX2 = current.x + (next.x - current.x) / 2;
    const controlY2 = next.y + 45;
    pathD += ` C ${controlX1} ${controlY1}, ${controlX2} ${controlY2}, ${next.x} ${next.y}`;
  }

  // Get last point position for drawing trailing plane doodle icon
  const lastPoint = points[points.length - 1];

  return (
    <div className="journal-card p-6 md:p-8 relative overflow-hidden bg-white shadow-crisp">
      
      {/* Hand-Drawn Journal Doodle Accents */}
      <div className="absolute top-4 right-6 opacity-30 pointer-events-none">
        {/* Hand-Drawn 5-Point Star */}
        <svg width="40" height="40" viewBox="0 0 24 24" fill="#FFC857">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      </div>

      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b-2 border-[#2B2118]/10 pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="badge-yellow flex items-center gap-1">
              <Compass className="w-3.5 h-3.5 text-[#2B2118]" /> FLIGHT-PATH DOODLE MAP
            </span>
            <span className="text-xs font-mono font-bold text-[#2B2118]/70">
              {stops.length} CITIES • {trip.routeCodes ? trip.routeCodes.join(' ✈ ') : ''}
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading text-[#2B2118]">
            {trip.name}
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-4 py-2 bg-[#3D9A8B] text-white rounded-xl font-mono text-xs font-bold uppercase">
            EST. BUDGET: <span className="text-[#FFC857]">{trip.currency}{trip.totalBudget.toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* Signature Element: Hand-Drawn Dashed Flight-Path Doodle with Small Plane Icon */}
      <div className="relative w-full h-[260px] sm:h-[280px] flex items-center justify-center my-2">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-full overflow-visible"
          preserveAspectRatio="xMidYMid meet"
        >
          {/* Dashed Flight Trail */}
          <path
            d={pathD}
            fill="none"
            stroke="#FF6B4A"
            strokeWidth="3.5"
            strokeDasharray="8 6"
            strokeLinecap="round"
          />

          {/* Small Hand-Drawn Plane Icon at Path End */}
          <g transform={`translate(${lastPoint.x + 12}, ${lastPoint.y - 12}) rotate(-15)`}>
            <path
              d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"
              fill="#FF6B4A"
            />
          </g>

          {/* City Stop Pin Nodes */}
          {points.map((point, idx) => (
            <g
              key={point.id || idx}
              transform={`translate(${point.x}, ${point.y})`}
              className="cursor-pointer group"
              onClick={() => onSelectStop && onSelectStop(point)}
            >
              {/* Pin Base Circle */}
              <circle
                r="12"
                fill="#FF6B4A"
                className="transition-transform group-hover:scale-125"
              />

              {/* Inner Dot */}
              <circle r="4" fill="#FFFFFF" />

              {/* Airport Code Badge Tag */}
              <g transform="translate(0, -26)">
                <rect
                  x="-28"
                  y="-14"
                  width="56"
                  height="22"
                  rx="11"
                  fill="#FFF8F0"
                  stroke="#FF6B4A"
                  strokeWidth="2"
                />
                <text
                  x="0"
                  y="2"
                  textAnchor="middle"
                  fill="#2B2118"
                  fontSize="11"
                  fontWeight="bold"
                  fontFamily="Space Mono"
                >
                  {point.code || `STOP ${idx + 1}`}
                </text>
              </g>

              {/* City Name Below */}
              <g transform="translate(0, 26)">
                <text
                  x="0"
                  y="0"
                  textAnchor="middle"
                  fill="#2B2118"
                  fontSize="15"
                  fontWeight="bold"
                  fontFamily="Fredoka"
                >
                  {point.cityName}
                </text>
                <text
                  x="0"
                  y="14"
                  textAnchor="middle"
                  fill="#2B2118"
                  fillOpacity="0.7"
                  fontSize="10"
                  fontFamily="DM Sans"
                  fontWeight="600"
                >
                  {point.nights} Nights
                </text>
              </g>
            </g>
          ))}
        </svg>
      </div>

      <div className="flex items-center justify-between text-xs font-mono font-bold text-[#2B2118]/70 border-t border-[#2B2118]/10 pt-3 mt-2">
        <span>DEPARTURE: {trip.startDate}</span>
        <span className="text-[#FF6B4A] font-bold">✈ DASHED FLIGHT-PATH DOODLE TRAIL</span>
        <span>RETURN: {trip.endDate}</span>
      </div>
    </div>
  );
}
