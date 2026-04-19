import React from 'react';
import { Gamepad2, MousePointer2, Cake } from 'lucide-react';

const Home = ({ onSelectGame }) => {
  const games = [
    { id: 'tetris', title: 'Gift Tetris', icon: <Gamepad2 size={40} />, color: 'var(--primary)' },
    { id: 'balloons', title: 'Pop Balloons', icon: <MousePointer2 size={40} />, color: 'var(--secondary)' },
    { id: 'cake', title: 'Cut the Cake', icon: <Cake size={40} />, color: 'var(--accent)' }
  ];

  return (
    <div className="animate-fade-in" style={{
      textAlign: 'center',
      width: '100%',
      maxWidth: '800px',
      padding: '20px'
    }}>
      <h1 style={{ fontSize: '3rem', marginBottom: '40px', color: 'var(--text)' }}>
        Choose a Mini-Game!
      </h1>
      
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '30px',
        flexWrap: 'wrap'
      }}>
        {games.map(game => (
          <div 
            key={game.id}
            className="glass-panel"
            onClick={() => onSelectGame(game.id)}
            style={{
              padding: '40px 30px',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '15px',
              width: '220px',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-10px)';
              e.currentTarget.style.boxShadow = `0 15px 30px rgba(0,0,0,0.4), 0 0 15px ${game.color}50`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 8px 32px 0 rgba(0, 0, 0, 0.37)';
            }}
          >
            <div style={{ color: game.color }} className="animate-float">
              {game.icon}
            </div>
            <h2 style={{ fontSize: '1.5rem', fontFamily: 'Outfit, sans-serif' }}>{game.title}</h2>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
