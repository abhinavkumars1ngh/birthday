import React, { useState, useEffect } from 'react';
import BirthdayCard from './components/BirthdayCard';
import Home from './components/Home';
import TetrisGame from './components/games/TetrisGame';
import BalloonBurst from './components/games/BalloonBurst';
import CakeCutting from './components/games/CakeCutting';
import CutePopup from './components/CutePopup';
import './index.css';

function App() {
  const [currentScreen, setCurrentScreen] = useState('card'); // 'card', 'home', 'tetris', 'balloons', 'cake'
  const [gamesPlayed, setGamesPlayed] = useState(0);
  const [showPopup, setShowPopup] = useState(false);

  const navigateTo = (screen) => {
    setCurrentScreen(screen);
    // Every time we exit a game to go home, we check the counter
    if (screen === 'home' && ['tetris', 'balloons', 'cake'].includes(currentScreen)) {
      setGamesPlayed(prev => prev + 1);
    }
  };

  useEffect(() => {
    // Show popup every 3 games
    if (gamesPlayed > 0 && gamesPlayed % 3 === 0 && currentScreen === 'home') {
      setShowPopup(true);
    }
  }, [gamesPlayed, currentScreen]);

  const handlePopupClose = () => {
    setShowPopup(false);
  };

  return (
    <div className="app-container">
      {currentScreen === 'card' && <BirthdayCard onProceed={() => navigateTo('home')} />}
      {currentScreen === 'home' && <Home onSelectGame={navigateTo} />}
      
      {currentScreen === 'tetris' && <TetrisGame onHome={() => navigateTo('home')} />}
      {currentScreen === 'balloons' && <BalloonBurst onHome={() => navigateTo('home')} />}
      {currentScreen === 'cake' && <CakeCutting onHome={() => navigateTo('home')} />}

      {showPopup && <CutePopup onClose={handlePopupClose} />}
    </div>
  );
}

export default App;
