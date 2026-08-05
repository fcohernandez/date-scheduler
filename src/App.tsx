import BookingStepper from './components/BookingStepper'
import { FishIcon, MantaIcon } from './components/SeaLife'
import './App.css'

const BUBBLES = Array.from({ length: 16 }, (_, i) => ({
  left: Math.round((i * 37 + 5) % 100),
  size: 6 + ((i * 13) % 18),
  duration: 10 + ((i * 7) % 14),
  delay: (i * 1.7) % 12,
}))

type Creature = {
  kind: 'fish' | 'manta'
  top: number
  size: number
  duration: number
  delay: number
  dir: 'ltr' | 'rtl'
  opacity: number
}

const CREATURES: Creature[] = [
  { kind: 'fish', top: 14, size: 42, duration: 21, delay: 0, dir: 'ltr', opacity: 0.5 },
  { kind: 'fish', top: 28, size: 26, duration: 30, delay: 5, dir: 'rtl', opacity: 0.32 },
  { kind: 'manta', top: 40, size: 130, duration: 36, delay: 2, dir: 'rtl', opacity: 0.4 },
  { kind: 'fish', top: 58, size: 34, duration: 24, delay: 10, dir: 'ltr', opacity: 0.45 },
  { kind: 'fish', top: 72, size: 22, duration: 19, delay: 7, dir: 'rtl', opacity: 0.5 },
  { kind: 'manta', top: 20, size: 90, duration: 42, delay: 15, dir: 'ltr', opacity: 0.28 },
  { kind: 'fish', top: 84, size: 30, duration: 26, delay: 12, dir: 'ltr', opacity: 0.4 },
]

function App() {
  return (
    <div className="ocean-page">
      <div className="creatures" aria-hidden="true">
        {CREATURES.map((c, i) => (
          <div
            key={i}
            className={`sea-creature swim-${c.dir}`}
            style={{
              top: `${c.top}%`,
              width: c.size,
              color: `rgba(4, 26, 48, ${c.opacity})`,
              animationDuration: `${c.duration}s`,
              animationDelay: `${c.delay}s`,
            }}
          >
            <div
              className={`sea-creature__bob bob-${c.dir}`}
              style={{
                animationDuration: `${3.5 + (c.size % 4)}s`,
                animationDelay: `${c.delay / 2}s`,
              }}
            >
              {c.kind === 'fish' ? <FishIcon /> : <MantaIcon />}
            </div>
          </div>
        ))}
      </div>

      <div className="bubbles" aria-hidden="true">
        {BUBBLES.map((b, i) => (
          <span
            key={i}
            className="bubble"
            style={{
              left: `${b.left}%`,
              width: b.size,
              height: b.size,
              animationDuration: `${b.duration}s`,
              animationDelay: `${b.delay}s`,
            }}
          />
        ))}
      </div>

      <div className="wave-wrap" aria-hidden="true">
        <div className="wave wave--back" />
        <div className="wave wave--mid" />
        <div className="wave wave--front" />
      </div>

      <BookingStepper />
    </div>
  )
}

export default App
