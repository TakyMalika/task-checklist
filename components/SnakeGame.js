import { useEffect, useRef, useState } from 'react'

const GRID_SIZE = 20
const INITIAL_SNAKE = [
  { x: 10, y: 10 },
  { x: 9, y: 10 },
  { x: 8, y: 10 }
]

function createFood(snake) {
  let nextFood

  do {
    nextFood = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE)
    }
  } while (snake.some(segment => segment.x === nextFood.x && segment.y === nextFood.y))

  return nextFood
}

export default function SnakeGame() {
  const [snake, setSnake] = useState(INITIAL_SNAKE)
  const [food, setFood] = useState(() => createFood(INITIAL_SNAKE))
  const [direction, setDirection] = useState({ x: 1, y: 0 })
  const [score, setScore] = useState(0)
  const [gameOver, setGameOver] = useState(false)
  const [isRunning, setIsRunning] = useState(true)

  const directionRef = useRef(direction)
  const pendingDirectionRef = useRef(null)

  useEffect(() => {
    directionRef.current = direction
  }, [direction])

  useEffect(() => {
    if (!isRunning || gameOver) return undefined

    const interval = window.setInterval(() => {
      const nextDirection = pendingDirectionRef.current || directionRef.current
      pendingDirectionRef.current = null

      setSnake(prevSnake => {
        const head = prevSnake[0]
        const nextHead = {
          x: head.x + nextDirection.x,
          y: head.y + nextDirection.y
        }

        const hitWall =
          nextHead.x < 0 ||
          nextHead.x >= GRID_SIZE ||
          nextHead.y < 0 ||
          nextHead.y >= GRID_SIZE

        const hitSelf = prevSnake.some(
          segment => segment.x === nextHead.x && segment.y === nextHead.y
        )

        if (hitWall || hitSelf) {
          setGameOver(true)
          setIsRunning(false)
          return prevSnake
        }

        let nextSnake = [nextHead, ...prevSnake]

        if (nextHead.x === food.x && nextHead.y === food.y) {
          const newFood = createFood(nextSnake)
          setFood(newFood)
          setScore(prevScore => prevScore + 10)
        } else {
          nextSnake.pop()
        }

        setDirection(nextDirection)
        directionRef.current = nextDirection
        return nextSnake
      })
    }, 120)

    return () => window.clearInterval(interval)
  }, [food.x, food.y, gameOver, isRunning])

  function resetGame() {
    setSnake(INITIAL_SNAKE)
    setFood(createFood(INITIAL_SNAKE))
    setDirection({ x: 1, y: 0 })
    directionRef.current = { x: 1, y: 0 }
    pendingDirectionRef.current = null
    setScore(0)
    setGameOver(false)
    setIsRunning(true)
  }

  function togglePause() {
    if (!gameOver) {
      setIsRunning(prev => !prev)
    }
  }

  function handleKeyDown(event) {
    const keyMap = {
      arrowup: { x: 0, y: -1 },
      arrowdown: { x: 0, y: 1 },
      arrowleft: { x: -1, y: 0 },
      arrowright: { x: 1, y: 0 },
      w: { x: 0, y: -1 },
      s: { x: 0, y: 1 },
      a: { x: -1, y: 0 },
      d: { x: 1, y: 0 }
    }

    const nextDirection = keyMap[event.key.toLowerCase()]

    if (!nextDirection) return

    event.preventDefault()

    const currentDirection = directionRef.current
    const isOpposite =
      nextDirection.x === -currentDirection.x && nextDirection.y === -currentDirection.y

    if (!isOpposite) {
      pendingDirectionRef.current = nextDirection
    }
  }

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <div className="w-full max-w-xl bg-white p-6 rounded-xl shadow-md">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-2xl font-semibold">Snake Game</h2>
          <p className="text-sm text-gray-500">Use arrow keys or WASD to play.</p>
        </div>
        <div className="text-right text-sm text-gray-600">
          <div className="font-medium">Score: {score}</div>
          <div>{gameOver ? 'Game over' : isRunning ? 'Playing' : 'Paused'}</div>
        </div>
      </div>

      <div
        className="rounded-lg border border-gray-200 p-3 bg-gray-50"
        onKeyDown={handleKeyDown}
        tabIndex={0}
        role="application"
      >
        <div
          className="grid rounded-md overflow-hidden border border-gray-300"
          style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))` }}
        >
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, index) => {
            const x = index % GRID_SIZE
            const y = Math.floor(index / GRID_SIZE)
            const isSnakeBody = snake.some(segment => segment.x === x && segment.y === y)
            const isHead = snake[0]?.x === x && snake[0]?.y === y
            const isFood = food.x === x && food.y === y

            return (
              <div
                key={`${x}-${y}`}
                className={`h-4 w-4 sm:h-5 sm:w-5 ${
                  isHead
                    ? 'bg-green-700'
                    : isSnakeBody
                      ? 'bg-green-500'
                      : isFood
                        ? 'bg-red-500'
                        : 'bg-gray-100'
                }`}
              />
            )
          })}
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mt-4">
        <button
          onClick={togglePause}
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          {isRunning ? 'Pause' : 'Start'}
        </button>
        <button
          onClick={resetGame}
          className="px-4 py-2 bg-gray-200 text-gray-800 rounded"
        >
          Reset
        </button>
      </div>

      <p className="text-sm text-gray-500 mt-3">
        Click the board first, then use your keyboard to guide the snake to the food.
      </p>
    </div>
  )
}
