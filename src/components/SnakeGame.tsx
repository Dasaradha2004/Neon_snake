import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }, { x: 10, y: 11 }, { x: 10, y: 12 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const BASE_SPEED = 150;

type Point = { x: number; y: number };

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [isPaused, setIsPaused] = useState(true);
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const gridRef = useRef<HTMLDivElement>(null);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // Check if food spawned on snake
      if (!currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    setIsGameOver(false);
    setIsPaused(false);
    setFood(generateFood(INITIAL_SNAKE));
  };

  const moveSnake = useCallback(() => {
    if (isPaused || isGameOver) return;

    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = {
        x: head.x + direction.x,
        y: head.y + direction.y,
      };

      // Check wall collision
      if (
        newHead.x < 0 ||
        newHead.x >= GRID_SIZE ||
        newHead.y < 0 ||
        newHead.y >= GRID_SIZE
      ) {
        setIsGameOver(true);
        return prevSnake;
      }

      // Check self collision
      if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setIsGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check food collision
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => s + 10);
        setFood(generateFood(newSnake));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, isPaused, isGameOver, generateFood]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          if (direction.y === 0) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
          if (direction.y === 0) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
          if (direction.x === 0) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
          if (direction.x === 0) setDirection({ x: 1, y: 0 });
          break;
        case ' ':
          setIsPaused(prev => !prev);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    const interval = setInterval(moveSnake, Math.max(80, BASE_SPEED - (score / 10) * 2));
    return () => clearInterval(interval);
  }, [moveSnake, score]);

  useEffect(() => {
    if (score > highScore) {
      setHighScore(score);
    }
  }, [score, highScore]);

  return (
    <div className="flex flex-col items-center gap-6 p-4">
      <div className="flex justify-between w-full max-w-[400px] font-mono text-xs uppercase tracking-[0.2em]">
        <div className="flex flex-col">
          <span className="text-zinc-500">Score</span>
          <span className="text-cyan-400 text-2xl font-bold">{score.toString().padStart(4, '0')}</span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-zinc-500">High Score</span>
          <span className="text-fuchsia-400 text-2xl font-bold">{highScore.toString().padStart(4, '0')}</span>
        </div>
      </div>

      <div 
        className="relative bg-zinc-900 border-2 border-zinc-800 rounded-xl overflow-hidden shadow-[0_0_30px_rgba(34,211,238,0.1)]"
        style={{ width: '400px', height: '400px' }}
      >
        {/* Grid Background */}
        <div className="absolute inset-0 grid grid-cols-20 grid-rows-20 opacity-20 pointer-events-none">
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => (
            <div key={i} className="border-[0.5px] border-zinc-700" />
          ))}
        </div>

        {/* Snake segments */}
        {snake.map((segment, i) => (
          <motion.div
            key={`${i}-${segment.x}-${segment.y}`}
            className={`absolute rounded-sm ${i === 0 ? 'bg-cyan-400 shadow-[0_0_10px_theme(colors.cyan.400)]' : 'bg-cyan-600'}`}
            initial={false}
            animate={{
              left: `${(segment.x / GRID_SIZE) * 100}%`,
              top: `${(segment.y / GRID_SIZE) * 100}%`,
              width: `${100 / GRID_SIZE}%`,
              height: `${100 / GRID_SIZE}%`,
            }}
            transition={{ type: 'spring', stiffness: 500, damping: 40 }}
          />
        ))}

        {/* Food */}
        <motion.div
          className="absolute bg-fuchsia-500 rounded-full shadow-[0_0_15px_theme(colors.fuchsia-500)]"
          initial={{ scale: 0 }}
          animate={{
            scale: [0.8, 1.2, 0.8],
            left: `${(food.x / GRID_SIZE) * 100}%`,
            top: `${(food.y / GRID_SIZE) * 100}%`,
            width: `${100 / GRID_SIZE}%`,
            height: `${100 / GRID_SIZE}%`,
          }}
          transition={{ 
            scale: { repeat: Infinity, duration: 1.5 },
            left: { duration: 0.1 },
            top: { duration: 0.1 }
          }}
        />

        {/* Overlays */}
        <AnimatePresence>
          {(isPaused || isGameOver) && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-10 bg-zinc-950/80 backdrop-blur-sm flex flex-col items-center justify-center gap-4 text-center p-8"
            >
              {isGameOver ? (
                <>
                  <h2 className="text-4xl font-black text-fuchsia-500 tracking-tighter uppercase">Game Over</h2>
                  <p className="text-zinc-400 font-mono text-sm uppercase">Final Score: {score}</p>
                  <button 
                    onClick={resetGame}
                    className="mt-4 px-6 py-3 bg-fuchsia-500 text-white rounded-full font-bold uppercase tracking-widest hover:bg-fuchsia-400 transition-colors flex items-center gap-2 shadow-[0_0_20px_theme(colors.fuchsia-500)]"
                  >
                    <RotateCcw size={20} />
                    Try Again
                  </button>
                </>
              ) : (
                <>
                  <h2 className="text-4xl font-black text-cyan-400 tracking-tighter uppercase italic">Paused</h2>
                  <p className="text-zinc-400 font-mono text-xs uppercase tracking-widest">Press Space to Resume</p>
                  <button 
                    onClick={() => setIsPaused(false)}
                    className="mt-4 w-16 h-16 bg-cyan-400 text-zinc-950 rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-[0_0_20px_theme(colors.cyan-400)]"
                  >
                    <Play fill="currentColor" size={32} />
                  </button>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex gap-4 text-[10px] text-zinc-500 font-mono uppercase tracking-widest">
        <span className="flex items-center gap-1"><kbd className="px-1.5 py-0.5 bg-zinc-800 rounded text-zinc-300">Arrows</kbd> Move</span>
        <span className="flex items-center gap-1"><kbd className="px-1.5 py-0.5 bg-zinc-800 rounded text-zinc-300">Space</kbd> Pause</span>
      </div>
    </div>
  );
}
