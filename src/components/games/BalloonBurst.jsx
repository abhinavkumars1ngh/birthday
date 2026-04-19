import React, { useState, useEffect, useCallback } from 'react';
import { Home } from 'lucide-react';

const BalloonBurst = ({ onHome }) => {
  const [balloons, setBalloons] = useState([]);
  const [score, setScore] = useState(0);

  const colors = ['#ff6b6b', '#4ecdc4', '#ffe66d', '#ff9f43', '#f368e0'];

  const spawnBalloon = useCallback(() => {
    const id = Date.now() + Math.random();
    const x = Math.random() * 80 + 10; // 10% to 90% view width
    const color = colors[Math.floor(Math.random() * colors.length)];
    const duration = Math.random() * 3 + 3; // 3s to 6s

    setBalloons(prev => [...prev, { id, x, color, duration }]);

    // Remove balloon if it hasn't been burst after duration + 1s to clean up DOM
    setTimeout(() => {
      setBalloons(prev => prev.filter(b => b.id !== id));
    }, (duration + 1) * 1000);
  }, []);

  useEffect(() => {
    const interval = setInterval(spawnBalloon, 800);
    return () => clearInterval(interval);
  }, [spawnBalloon]);

  const popBalloon = (id, e) => {
    e.stopPropagation();
    setBalloons(prev => prev.filter(b => b.id !== id));
    setScore(s => s + 1);
    
    // Maybe play a pop sound here or show particle effect
  };

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden' }}>
      <button className="btn-nav-home" onClick={onHome} style={{ zIndex: 1000 }}>
        <Home size={18} /> Home
      </button>

      <div style={{
        position: 'absolute',
        top: '20px',
        right: '20px',
        fontSize: '2rem',
        fontWeight: 'bold',
        color: 'var(--text)',
        textShadow: '0 2px 4px rgba(0,0,0,0.5)',
        zIndex: 100
      }}>
        Score: {score}
      </div>

      <h1 className="animate-fade-in" style={{ 
        position: 'absolute', 
        top: '40%', 
        width: '100%', 
        textAlign: 'center', 
        fontSize: '4rem', 
        opacity: 0.2, 
        pointerEvents: 'none' 
      }}>
        Pop the Balloons!
      </h1>

      {balloons.map(balloon => (
        <div
          key={balloon.id}
          onClick={(e) => popBalloon(balloon.id, e)}
          style={{
            position: 'absolute',
            left: `${balloon.x}%`,
            bottom: '-100px',
            width: '60px',
            height: '80px',
            backgroundColor: balloon.color,
            borderRadius: '50% 50% 50% 50% / 40% 40% 60% 60%',
            boxShadow: `inset -5px -5px 15px rgba(0,0,0,0.2), 0 5px 15px rgba(0,0,0,0.3)`,
            cursor: 'crosshair',
            animation: `floatUp ${balloon.duration}s linear forwards`,
            display: 'flex',
            justifyContent: 'center'
          }}
        >
          {/* Balloon string */}
          <div style={{
            position: 'absolute',
            bottom: '-30px',
            width: '2px',
            height: '30px',
            backgroundColor: 'rgba(255,255,255,0.5)',
          }} />
          <div style={{
            position: 'absolute',
            bottom: '-5px',
            width: '10px',
            height: '10px',
            backgroundColor: balloon.color,
            clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)'
          }} />
        </div>
      ))}

      <style>{`
        @keyframes floatUp {
          0% { transform: translateY(0) scale(1); }
          10% { transform: translateY(-10vh) scale(1.05) rotate(2deg); }
          50% { transform: translateY(-50vh) scale(1) rotate(-2deg); }
          100% { transform: translateY(-110vh) scale(1.1) rotate(1deg); }
        }
      `}</style>
    </div>
  );
};

export default BalloonBurst;
