import React, { useState } from 'react';
import { Home } from 'lucide-react';

const CakeCutting = ({ onHome }) => {
  const [slices, setSlices] = useState(Array(8).fill(true));

  const handleCut = (index) => {
    const newSlices = [...slices];
    newSlices[index] = false;
    setSlices(newSlices);

    if (newSlices.every(s => !s)) {
      setTimeout(() => {
        setSlices(Array(8).fill(true));
      }, 1000);
    }
  };

  // Generate 8 SVG paths for an octagonal/circular slice representation
  // We'll create a simple circle divided into 8 sectors
  const radius = 150;
  const cx = 150;
  const cy = 150;

  const getSectorPath = (index) => {
    const startAngle = (index * 45 - 90) * (Math.PI / 180);
    const endAngle = ((index + 1) * 45 - 90) * (Math.PI / 180);

    const x1 = cx + radius * Math.cos(startAngle);
    const y1 = cy + radius * Math.sin(startAngle);
    const x2 = cx + radius * Math.cos(endAngle);
    const y2 = cy + radius * Math.sin(endAngle);

    // M cx cy L x1 y1 A r r 0 0 1 x2 y2 Z
    return `M ${cx} ${cy} L ${x1} ${y1} A ${radius} ${radius} 0 0 1 ${x2} ${y2} Z`;
  };

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      <button className="btn-nav-home" onClick={onHome}>
        <Home size={18} /> Home
      </button>

      <h1 className="animate-fade-in" style={{ fontSize: '3rem', marginBottom: '50px' }}>Cut the Cake!</h1>

      <div style={{
        position: 'relative',
        width: '320px',
        height: '320px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}>
        
        {slices.every(s => !s) && (
          <div className="animate-fade-in" style={{
            position: 'absolute',
            color: 'var(--primary)',
            fontSize: '1.5rem',
            fontWeight: 'bold',
            textAlign: 'center'
          }}>
            Baking a new cake... 🎂
          </div>
        )}

        <svg width="300" height="300" viewBox="0 0 300 300" style={{ filter: 'drop-shadow(0px 10px 15px rgba(0,0,0,0.5))' }}>
          {/* Cake base plate */}
          <circle cx="150" cy="150" r="140" fill="#3a2e2e" />
          
          {slices.map((exists, index) => (
            exists && (
              <g key={index} style={{ cursor: 'pointer', transition: 'all 0.3s ease' }} onClick={() => handleCut(index)} className="cake-slice">
                <path 
                  d={getSectorPath(index)} 
                  fill={index % 2 === 0 ? '#ffb6b9' : '#fae3d9'} 
                  stroke="#fff" 
                  strokeWidth="3" 
                />
                <circle cx={cx + 100 * Math.cos(((index + 0.5) * 45 - 90) * (Math.PI / 180))} cy={cy + 100 * Math.sin(((index + 0.5) * 45 - 90) * (Math.PI / 180))} r="10" fill="#ff6b6b" />
              </g>
            )
          ))}
        </svg>
      </div>

      <style>{`
        .cake-slice:hover {
          transform: scale(1.05);
          transform-origin: center;
        }
      `}</style>
    </div>
  );
};

export default CakeCutting;
