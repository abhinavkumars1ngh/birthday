import React from 'react';
import { Gift, Heart } from 'lucide-react';

const BirthdayCard = ({ onProceed }) => {
  return (
    <div className="glass-panel animate-slide-up" style={{
      textAlign: 'center',
      padding: '50px 40px',
      maxWidth: '600px',
      width: '90%'
    }}>
      <div className="animate-float" style={{ marginBottom: '20px' }}>
        <Heart size={64} color="var(--primary)" fill="var(--primary)" />
      </div>

      <h1 style={{ fontSize: '3.5rem', marginBottom: '10px', color: 'var(--primary-light)' }}>
        Happy Birthday Nano!🥳
      </h1>

      <p style={{
        fontSize: '1.2rem',
        marginBottom: '30px',
        lineHeight: '1.6',
        color: 'rgba(255, 255, 255, 0.9)'
      }}>
        Wishing you a day filled with love, joy, and wonderful surprises. <br />
        To celebrate, I've prepared some special mini-games just for you🥺!
      </p>

      <button onClick={onProceed} style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '10px',
        width: '100%',
        padding: '16px 0',
        fontSize: '1.3rem'
      }}>
        <Gift size={24} />
        Open Your Gifts
      </button>
    </div>
  );
};

export default BirthdayCard;
