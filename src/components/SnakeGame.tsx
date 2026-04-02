import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Point, Direction } from '../types';

const GRID_SIZE = 20;
const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION: Direction = 'UP';
const GAME_SPEED = 70;

export const SnakeGame: React.FC = () => {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Direction>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);

  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);

  const generateFood = useCallback((currentSnake: Point[]): Point => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const isOnSnake = currentSnake.some(
        (segment) => segment.x === newFood.x && segment.y === newFood.y
      );
      if (!isOnSnake) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setFood({ x: 5, y: 5 });
    setScore(0);
    setIsGameOver(false);
    setIsPaused(false);
    setGameStarted(true);
  };

  const moveSnake = useCallback(() => {
    if (isGameOver || isPaused || !gameStarted) return;

    setSnake((prevSnake) => {
      const head = prevSnake[0];
      const newHead = { ...head };

      switch (direction) {
        case 'UP': newHead.y -= 1; break;
        case 'DOWN': newHead.y += 1; break;
        case 'LEFT': newHead.x -= 1; break;
        case 'RIGHT': newHead.x += 1; break;
      }

      // Check collisions
      if (
        newHead.x < 0 ||
        newHead.x >= GRID_SIZE ||
        newHead.y < 0 ||
        newHead.y >= GRID_SIZE ||
        prevSnake.some((segment) => segment.x === newHead.x && segment.y === newHead.y)
      ) {
        setIsGameOver(true);
        if (score > highScore) setHighScore(score);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check food
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore((s) => s + 10);
        setFood(generateFood(newSnake));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, isGameOver, isPaused, gameStarted, score, highScore, generateFood]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction !== 'DOWN') setDirection('UP'); break;
        case 'ArrowDown': if (direction !== 'UP') setDirection('DOWN'); break;
        case 'ArrowLeft': if (direction !== 'RIGHT') setDirection('LEFT'); break;
        case 'ArrowRight': if (direction !== 'LEFT') setDirection('RIGHT'); break;
        case ' ': setIsPaused((p) => !p); break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    if (gameStarted && !isGameOver && !isPaused) {
      gameLoopRef.current = setInterval(moveSnake, GAME_SPEED);
    } else {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    }
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [gameStarted, isGameOver, isPaused, moveSnake]);

  return (
    <div className="flex flex-col items-center gap-6 p-6 bg-black neon-border-cyan">
      <div className="flex justify-between w-full px-2 border-b-2 border-cyan-500 pb-4">
        <div className="flex flex-col">
          <span className="text-xl text-cyan-400">&gt;&gt; DATA_FRAGMENTS</span>
          <span className="text-6xl text-fuchsia-500 neon-text-fuchsia">{score}</span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-xl text-cyan-400">&gt;&gt; MAX_OVERFLOW</span>
          <div className="flex items-center gap-2">
            <span className="text-6xl text-cyan-400 neon-text-cyan">{highScore}</span>
          </div>
        </div>
      </div>

      <div 
        className="relative bg-black neon-border-fuchsia"
        style={{ 
          width: GRID_SIZE * 20, 
          height: GRID_SIZE * 20,
          display: 'grid',
          gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
          gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`
        }}
      >
        {/* Grid lines */}
        <div className="absolute inset-0 grid grid-cols-20 grid-rows-20 pointer-events-none opacity-20">
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => (
            <div key={i} className="border-[1px] border-cyan-900" />
          ))}
        </div>

        {/* Snake */}
        {snake.map((segment, i) => {
          const isHead = i === 0;
          return (
            <motion.div
              key={`${i}-${segment.x}-${segment.y}`}
              initial={false}
              animate={{
                gridColumnStart: segment.x + 1,
                gridRowStart: segment.y + 1,
              }}
              className={`
                ${isHead ? 'bg-cyan-400 z-10 neon-bg-cyan' : 'bg-cyan-700 border border-cyan-400'}
              `}
            />
          );
        })}

        {/* Food */}
        <motion.div
          animate={{ opacity: [0.2, 1, 0.2] }}
          transition={{ duration: 0.5, repeat: Infinity, ease: "steps(2)" }}
          style={{
            gridColumnStart: food.x + 1,
            gridRowStart: food.y + 1,
          }}
          className="bg-fuchsia-500 neon-bg-fuchsia"
        />

        {/* Overlays */}
        <AnimatePresence>
          {!gameStarted && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/90"
            >
              <h2 className="text-6xl font-glitch text-fuchsia-500 mb-8 glitch-text" data-text="AWAITING_INPUT">AWAITING_INPUT</h2>
              <button
                onClick={resetGame}
                className="px-8 py-4 bg-cyan-400 text-black text-3xl hover:bg-fuchsia-500 transition-colors neon-bg-cyan hover:neon-bg-fuchsia"
              >
                [ INITIALIZE ]
              </button>
            </motion.div>
          )}

          {isGameOver && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/90 screen-tear"
            >
              <h2 className="text-6xl font-glitch text-red-500 mb-4 glitch-text" data-text="CRITICAL_FAILURE">CRITICAL_FAILURE</h2>
              <p className="text-cyan-400 mb-8 text-3xl">FRAGMENTS_LOST: {score}</p>
              <button
                onClick={resetGame}
                className="px-8 py-4 bg-red-500 text-black text-3xl hover:bg-cyan-400 transition-colors"
              >
                [ REBOOT_SYSTEM ]
              </button>
            </motion.div>
          )}

          {isPaused && !isGameOver && gameStarted && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/90"
            >
              <h2 className="text-6xl font-glitch text-yellow-400 mb-8 glitch-text" data-text="SYSTEM_HALTED">SYSTEM_HALTED</h2>
              <button
                onClick={() => setIsPaused(false)}
                className="px-8 py-4 bg-yellow-400 text-black text-3xl hover:bg-cyan-400 transition-colors"
              >
                [ RESUME_PROCESS ]
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
