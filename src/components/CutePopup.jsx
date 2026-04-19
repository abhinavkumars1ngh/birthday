import React, { useState } from 'react';
import { Heart } from 'lucide-react';

const CutePopup = ({ onClose }) => {
  const [yesScale, setYesScale] = useState(1);
  const [noScale, setNoScale] = useState(1);
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const [accepted, setAccepted] = useState(false);

  const handleNoInteraction = (e) => {
    // Make 'No' smaller down to a limit
    if (noScale > 0.3) {
      setNoScale(prev => prev - 0.15);
    }
    // Make 'Yes' bigger
    setYesScale(prev => prev + 0.3);

    // Give it a random offset so it "runs away"
    const randomX = (Math.random() - 0.5) * 150;
    const randomY = (Math.random() - 0.5) * 150;
    
    setNoPosition({
      x: noPosition.x + randomX,
      y: noPosition.y + randomY
    });
  };

  const handleYes = () => {
    setAccepted(true);
    setTimeout(() => {
      onClose();
    }, 2500); // Wait for celebration to end
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0, left: 0, width: '100vw', height: '100vh',
      backgroundColor: 'rgba(0,0,0,0.6)',
      backdropFilter: 'blur(5px)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 1000
    }}>
      <div className="glass-panel animate-slide-up" style={{
        padding: '50px',
        textAlign: 'center',
        background: 'rgba(43, 46, 74, 0.95)',
        position: 'relative',
        overflow: 'hidden',
        minWidth: '400px'
      }}>
        {!accepted ? (
          <>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '20px', color: 'var(--primary-light)' }}>
              Are you enjoying the games?
            </h2>
            <p style={{ marginBottom: '40px', fontSize: '1.2rem' }}>Be honest! 🥺</p>
            
            <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', alignItems: 'center', minHeight: '100px' }}>
              <button 
                onClick={handleYes}
                style={{
                  transform: `scale(${yesScale})`,
                  backgroundColor: 'var(--primary)',
                  transition: 'transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
                }}
              >
                YES! 🥰
              </button>
              
              <button
                onMouseEnter={handleNoInteraction}
                onClick={handleNoInteraction}
                style={{
                  transform: `scale(${noScale}) translate(${noPosition.x}px, ${noPosition.y}px)`,
                  backgroundColor: '#666',
                  position: noScale < 0.8 ? 'absolute' : 'relative',
                  transition: 'transform 0.2s ease'
                }}
              >
                No 😢
              </button>
            </div>
          </>
        ) : (
          <div className="animate-fade-in">
            <h2 style={{ fontSize: '3rem', color: 'var(--primary)' }}>YAY! 🎉</h2>
            <p style={{ fontSize: '1.5rem', marginTop: '20px' }}>I knew you would love them! ❤️</p>
            <div className="animate-float" style={{ marginTop: '30px' }}>
              <Heart size={80} fill="var(--primary)" color="var(--primary)" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CutePopup;
