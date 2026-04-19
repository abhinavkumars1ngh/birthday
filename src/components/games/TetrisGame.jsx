import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Home } from 'lucide-react';

const BOARD_WIDTH = 10;
const BOARD_HEIGHT = 20;

// Tetromino shapes
const TETROMINOS = {
  I: { shape: [[1, 1, 1, 1]], color: '#00f0f0' },
  J: { shape: [[1, 0, 0], [1, 1, 1]], color: '#0000f0' },
  L: { shape: [[0, 0, 1], [1, 1, 1]], color: '#f0a000' },
  O: { shape: [[1, 1], [1, 1]], color: '#f0f000' },
  S: { shape: [[0, 1, 1], [1, 1, 0]], color: '#00f000' },
  T: { shape: [[0, 1, 0], [1, 1, 1]], color: '#a000f0' },
  Z: { shape: [[1, 1, 0], [0, 1, 1]], color: '#f00000' }
};

const randomTetromino = () => {
  const keys = Object.keys(TETROMINOS);
  const randKey = keys[Math.floor(Math.random() * keys.length)];
  return TETROMINOS[randKey];
};

const TetrisGame = ({ onHome }) => {
  const [board, setBoard] = useState(Array.from({ length: BOARD_HEIGHT }, () => Array(BOARD_WIDTH).fill(null)));
  const [currentPiece, setCurrentPiece] = useState({ piece: randomTetromino(), x: 3, y: 0 });
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);

  // Use refs for latest state in interval
  const stateRef = useRef();
  stateRef.current = { board, currentPiece, gameOver };

  const checkCollision = (pieceData, checkX, checkY, checkBoard) => {
    for (let r = 0; r < pieceData.shape.length; r++) {
      for (let c = 0; c < pieceData.shape[r].length; c++) {
        if (pieceData.shape[r][c] !== 0) {
          const newY = checkY + r;
          const newX = checkX + c;

          if (newX < 0 || newX >= BOARD_WIDTH || newY >= BOARD_HEIGHT || (newY >= 0 && checkBoard[newY][newX])) {
            return true;
          }
        }
      }
    }
    return false;
  };

  const mergePiece = (pieceToMerge, x, y, currentBoard) => {
    const newBoard = currentBoard.map(row => [...row]);
    pieceToMerge.shape.forEach((row, r) => {
      row.forEach((col, c) => {
        if (col !== 0 && y + r >= 0) {
          newBoard[y + r][x + c] = pieceToMerge.color;
        }
      });
    });
    return newBoard;
  };

  const clearLines = (currentBoard) => {
    let linesCleared = 0;
    const newBoard = currentBoard.filter(row => {
      const isFull = row.every(cell => cell !== null);
      if (isFull) linesCleared++;
      return !isFull;
    });

    while (newBoard.length < BOARD_HEIGHT) {
      newBoard.unshift(Array(BOARD_WIDTH).fill(null));
    }

    if (linesCleared > 0) {
      setScore(s => s + linesCleared * 100);
    }
    return newBoard;
  };

  const moveDown = useCallback(() => {
    const { board, currentPiece, gameOver } = stateRef.current;
    if (gameOver) return;

    if (!checkCollision(currentPiece.piece, currentPiece.x, currentPiece.y + 1, board)) {
      setCurrentPiece({ ...currentPiece, y: currentPiece.y + 1 });
    } else {
      if (currentPiece.y === 0) {
        setGameOver(true);
        return;
      }
      
      let newBoard = mergePiece(currentPiece.piece, currentPiece.x, currentPiece.y, board);
      newBoard = clearLines(newBoard);
      
      setBoard(newBoard);
      setCurrentPiece({ piece: randomTetromino(), x: 3, y: 0 });
    }
  }, []);

  const moveSides = (dir) => {
    const { board, currentPiece, gameOver } = stateRef.current;
    if (gameOver) return;
    
    if (!checkCollision(currentPiece.piece, currentPiece.x + dir, currentPiece.y, board)) {
      setCurrentPiece({ ...currentPiece, x: currentPiece.x + dir });
    }
  };

  const rotate = () => {
    const { board, currentPiece, gameOver } = stateRef.current;
    if (gameOver) return;

    const shape = currentPiece.piece.shape;
    const newShape = shape[0].map((_, i) => shape.map(row => row[i]).reverse());
    const newPiece = { ...currentPiece.piece, shape: newShape };

    if (!checkCollision(newPiece, currentPiece.x, currentPiece.y, board)) {
      setCurrentPiece({ ...currentPiece, piece: newPiece });
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      e.preventDefault(); // prevent scrolling
      if (e.key === 'ArrowLeft') moveSides(-1);
      else if (e.key === 'ArrowRight') moveSides(1);
      else if (e.key === 'ArrowDown') moveDown();
      else if (e.key === 'ArrowUp') rotate();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [moveDown]);

  useEffect(() => {
    const interval = setInterval(() => {
      moveDown();
    }, 800);
    return () => clearInterval(interval);
  }, [moveDown]);

  // Combine board and current piece for rendering
  const displayBoard = board.map(row => [...row]);
  if (!gameOver) {
    currentPiece.piece.shape.forEach((row, r) => {
      row.forEach((col, c) => {
        if (col !== 0 && currentPiece.y + r >= 0) {
          displayBoard[currentPiece.y + r][currentPiece.x + c] = currentPiece.piece.color;
        }
      });
    });
  }

  const restart = () => {
    setBoard(Array.from({ length: BOARD_HEIGHT }, () => Array(BOARD_WIDTH).fill(null)));
    setCurrentPiece({ piece: randomTetromino(), x: 3, y: 0 });
    setGameOver(false);
    setScore(0);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'center' }}>
      <button className="btn-nav-home" onClick={onHome}>
        <Home size={18} /> Home
      </button>

      <div style={{ marginBottom: '20px', fontSize: '2rem' }}>Gift Tetris - Score: {score}</div>
      
      <div style={{
        display: 'grid',
        gridTemplateRows: `repeat(${BOARD_HEIGHT}, 30px)`,
        gridTemplateColumns: `repeat(${BOARD_WIDTH}, 30px)`,
        gap: '1px',
        backgroundColor: '#111',
        border: '4px solid var(--primary)',
        boxShadow: '0 0 20px rgba(255,107,107,0.5)',
        padding: '2px'
      }}>
        {displayBoard.flatMap((row, r) => row.map((cellColor, c) => (
          <div key={`${r}-${c}`} style={{
             width: '100%', 
             height: '100%', 
             backgroundColor: cellColor || '#222',
             position: 'relative',
             borderRadius: '4px',
             // Add gift style if it's a block
             boxShadow: cellColor ? `inset 0 0 10px rgba(0,0,0,0.5)` : 'none'
          }}>
            {cellColor && (
              <>
                {/* Ribbon effect */}
                <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: '4px', backgroundColor: 'rgba(255,255,255,0.7)', transform: 'translateY(-50%)' }} />
                <div style={{ position: 'absolute', left: '50%', top: 0, bottom: 0, width: '4px', backgroundColor: 'rgba(255,255,255,0.7)', transform: 'translateX(-50%)' }} />
              </>
            )}
          </div>
        )))}
      </div>

      {gameOver && (
        <div style={{
          position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
          backgroundColor: 'rgba(0,0,0,0.8)', padding: '40px', borderRadius: '20px', textAlign: 'center',
          border: '1px solid var(--primary)', backdropFilter: 'blur(10px)'
        }}>
          <h2 style={{ fontSize: '3rem', color: 'var(--primary)', marginBottom: '20px' }}>Game Over!</h2>
          <button onClick={restart}>Play Again</button>
        </div>
      )}

      {/* Mobile Controls mapping */}
      <div style={{ display: 'flex', gap: '10px', marginTop: '30px' }}>
         <button onClick={() => moveSides(-1)}>←</button>
         <button onClick={rotate}>↻</button>
         <button onClick={moveDown}>↓</button>
         <button onClick={() => moveSides(1)}>→</button>
      </div>
    </div>
  );
};

export default TetrisGame;
