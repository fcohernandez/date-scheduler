import { useEffect, useState } from 'react'
import confetti from 'canvas-confetti'
import DatePicker from './DatePicker'
import './BookingStepper.css'

const CONFETTI_COLORS = ['#61dafb', '#38bdf8', '#89c2d9', '#a9d6e5', '#ffffff']

const WHATSAPP_NUMBER = '56941846800'

const TIME_SLOTS = ['09:00', '10:00', '11:00', '12:00', '15:00', '16:00', '17:00', '18:00']

const STEP_LABELS = ['Inicio', 'Fecha', 'Hora', 'Panoramas', 'Confirmar']

type Plan = {
  id: string
  label: string
  emoji: string
}

const PLANS: Plan[] = [
  { id: 'playa', label: 'Playa', emoji: '🏖️' },
  { id: 'one-piece', label: 'Ver One Piece', emoji: '🏴‍☠️' },
  { id: 'regalonear', label: 'Regalonear', emoji: '🥰' },
  { id: 'besitos', label: 'Besitos', emoji: '💋' },
  { id: 'pelicula', label: 'Película', emoji: '🎬' },
  { id: 'cena', label: 'Completitos', emoji: '🌭' },
  { id: 'bailar', label: 'Bailar', emoji: '💃' },
  { id: 'atardecer', label: 'Atardecer', emoji: '🌅' },
  { id: 'beber', label: 'Beber', emoji: '🍹' },
  { id: 'caminata', label: 'Caminata', emoji: '🌲' },
  { id: 'teatro', label: 'Teatro', emoji: '🎭' },
  { id: 'departamento', label: 'Departamento', emoji: '🏠' },
]

type FormData = {
  date: string
  time: string
  plans: string[]
}

const INITIAL_DATA: FormData = {
  date: '',
  time: '',
  plans: [],
}

const DROPLETS = Array.from({ length: 12 }, (_, i) => {
  const angle = (i / 12) * Math.PI * 2
  const distance = 42 + ((i * 17) % 22)
  return {
    dx: Math.round(Math.cos(angle) * distance),
    dy: Math.round(Math.sin(angle) * distance * 0.7 + 18),
    delay: (i % 4) * 0.06,
  }
})

const todayISO = new Date().toISOString().split('T')[0]

function formatDate(iso: string) {
  if (!iso) return ''
  const [year, month, day] = iso.split('-').map(Number)
  const date = new Date(year, month - 1, day)
  return date.toLocaleDateString('es-ES', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

function canContinue(step: number, data: FormData) {
  switch (step) {
    case 1:
      return data.date !== ''
    case 2:
      return data.time !== ''
    case 3:
      return data.plans.length > 0
    default:
      return true
  }
}

export default function BookingStepper() {
  const [step, setStep] = useState(0)
  const [data, setData] = useState<FormData>(INITIAL_DATA)
  const [confirmed, setConfirmed] = useState(false)
  const [declined, setDeclined] = useState(false)

  const lastStep = STEP_LABELS.length - 1
  const selectedPlans = PLANS.filter((p) => data.plans.includes(p.id))

  const whatsappMessage = [
    '¡Hola Francisco! 🌊 Allison confirmó la cita:',
    `📅 ${formatDate(data.date)}`,
    `🕒 ${data.time}`,
    `✨ Panoramas: ${selectedPlans.map((p) => `${p.emoji} ${p.label}`).join(', ')}`,
    '¡Nos vemos! 💙',
  ].join('\n')
  const whatsappHref = `https://web.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(whatsappMessage)}`

  useEffect(() => {
    if (!confirmed) return

    confetti({
      particleCount: 120,
      spread: 90,
      startVelocity: 45,
      origin: { y: 0.6 },
      colors: CONFETTI_COLORS,
    })

    const timer = setTimeout(() => {
      confetti({
        particleCount: 60,
        angle: 60,
        spread: 60,
        origin: { x: 0, y: 0.7 },
        colors: CONFETTI_COLORS,
      })
      confetti({
        particleCount: 60,
        angle: 120,
        spread: 60,
        origin: { x: 1, y: 0.7 },
        colors: CONFETTI_COLORS,
      })
    }, 250)

    return () => clearTimeout(timer)
  }, [confirmed])

  function update<K extends keyof FormData>(key: K, value: FormData[K]) {
    setData((prev) => ({ ...prev, [key]: value }))
  }

  function togglePlan(id: string) {
    setData((prev) => ({
      ...prev,
      plans: prev.plans.includes(id) ? prev.plans.filter((p) => p !== id) : [...prev.plans, id],
    }))
  }

  function goNext() {
    if (!canContinue(step, data)) return
    if (step === lastStep) {
      setConfirmed(true)
      return
    }
    setStep((s) => Math.min(s + 1, lastStep))
  }

  function goBack() {
    setStep((s) => Math.max(s - 1, 0))
  }

  function resetAll() {
    setData(INITIAL_DATA)
    setStep(0)
    setConfirmed(false)
    setDeclined(false)
  }

  return (
    <div className="booking-card">
      {!confirmed && (
        <ol className="progress" aria-label="Progreso de la reserva">
          {STEP_LABELS.map((label, i) => (
            <li
              key={label}
              className={
                'progress__item' +
                (i === step ? ' is-active' : '') +
                (i < step ? ' is-done' : '')
              }
            >
              <span className="progress__dot">{i < step ? '✓' : i + 1}</span>
              <span className="progress__label">{label}</span>
            </li>
          ))}
        </ol>
      )}

      {confirmed ? (
        <div className="step step--confirmed">
          <div className="confirm-wave" aria-hidden="true">
            <div className="confirm-wave__surge confirm-wave__surge--back" />
            <div className="confirm-wave__surge confirm-wave__surge--front" />
          </div>

          <div className="confirm-content">
            <div className="success-icon-wrap" aria-hidden="true">
              <span className="ripple ripple--1" />
              <span className="ripple ripple--2" />
              <span className="ripple ripple--3" />
              {DROPLETS.map((d, i) => (
                <span
                  key={i}
                  className="droplet"
                  style={
                    {
                      '--dx': `${d.dx}px`,
                      '--dy': `${d.dy}px`,
                      animationDelay: `${d.delay}s`,
                    } as React.CSSProperties
                  }
                />
              ))}
              <div className="success-icon">✓</div>
            </div>
            <h1>¡Cita confirmada!</h1>
            <p className="step__subtitle">Envía el mensaje por WhatsApp para confirmar la cita.</p>
            <div className="summary">
              <div className="summary__row">
                <span>Fecha</span>
                <strong>{formatDate(data.date)}</strong>
              </div>
              <div className="summary__row">
                <span>Hora</span>
                <strong>{data.time}</strong>
              </div>
              <div className="summary__row">
                <span>Panoramas</span>
                <strong>{selectedPlans.map((p) => `${p.emoji} ${p.label}`).join(', ')}</strong>
              </div>
            </div>
            <div className="confirm-actions">
              <a
                className="btn btn--whatsapp"
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.39 1.26 4.81L2 22l5.42-1.36a9.87 9.87 0 0 0 4.62 1.15h.01c5.46 0 9.91-4.45 9.91-9.9 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m5.8 14.1c-.24.68-1.4 1.32-1.93 1.4-.5.08-1.12.11-1.8-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.8-4.17-4.94-4.36-.14-.19-1.18-1.57-1.18-3 0-1.42.75-2.12 1.02-2.41.27-.29.58-.36.77-.36h.55c.18 0 .42-.07.65.5.24.58.82 2 .89 2.14.07.14.12.31.02.5-.09.19-.14.31-.28.48-.14.16-.29.36-.42.48-.14.14-.28.29-.12.56.16.28.72 1.19 1.55 1.93 1.06.95 1.96 1.24 2.24 1.38.28.14.44.12.6-.07.16-.19.68-.79.87-1.06.18-.28.36-.23.6-.14.24.1 1.55.73 1.82.87.27.14.45.2.51.32.07.12.07.68-.17 1.36Z" />
                </svg>
                Enviar por WhatsApp
              </a>
              <button type="button" className="btn btn--ghost" onClick={resetAll}>
                Agendar otra cita
              </button>
            </div>
          </div>
        </div>
      ) : (
        <>
          {step === 0 && (
            <div className="step step--intro">
              <h1>Hola Allison 🌊💙, ¿quieres agendar una cita conmigo?</h1>
              <div className="intro-actions">
                <button
                  type="button"
                  className="btn btn--primary"
                  onClick={() => {
                    setDeclined(false)
                    goNext()
                  }}
                >
                  Sí
                </button>
                <button type="button" className="btn btn--ghost" onClick={() => setDeclined(true)}>
                  No
                </button>
              </div>
              {declined && (
                <p className="intro-declined">Lo siento, pero esta cita no se puede cancelar 😄</p>
              )}
            </div>
          )}

          {step === 1 && (
            <div className="step">
              <h1>Elige una fecha</h1>
              <p className="step__subtitle">¿Cuándo te gustaría agendar la cita?</p>
              <DatePicker value={data.date} min={todayISO} onChange={(iso) => update('date', iso)} />
              {data.date && <p className="field-hint">{formatDate(data.date)}</p>}
            </div>
          )}

          {step === 2 && (
            <div className="step">
              <h1>Elige un horario</h1>
              <p className="step__subtitle">Horarios disponibles para el {formatDate(data.date)}.</p>
              <div className="time-grid">
                {TIME_SLOTS.map((t) => (
                  <button
                    type="button"
                    key={t}
                    className={'time-slot' + (data.time === t ? ' is-selected' : '')}
                    onClick={() => update('time', t)}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="step">
              <h1>Elige los panoramas</h1>
              <p className="step__subtitle">Selecciona todo lo que te gustaría hacer en la cita.</p>
              <div className="plan-grid">
                {PLANS.map((p) => (
                  <button
                    type="button"
                    key={p.id}
                    className={'plan-card' + (data.plans.includes(p.id) ? ' is-selected' : '')}
                    onClick={() => togglePlan(p.id)}
                  >
                    <span className="plan-card__emoji" aria-hidden="true">
                      {p.emoji}
                    </span>
                    <span className="plan-card__label">{p.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="step">
              <h1>Confirma tu cita</h1>
              <p className="step__subtitle">Revisa que todo esté correcto.</p>
              <div className="summary">
                <div className="summary__row">
                  <span>Fecha</span>
                  <strong>{formatDate(data.date)}</strong>
                </div>
                <div className="summary__row">
                  <span>Hora</span>
                  <strong>{data.time}</strong>
                </div>
                <div className="summary__row">
                  <span>Panoramas</span>
                  <strong>{selectedPlans.map((p) => `${p.emoji} ${p.label}`).join(', ')}</strong>
                </div>
              </div>
            </div>
          )}

          {step > 0 && (
            <div className="actions">
              <button type="button" className="btn btn--ghost" onClick={goBack}>
                Atrás
              </button>
              <button
                type="button"
                className="btn btn--primary"
                disabled={!canContinue(step, data)}
                onClick={goNext}
              >
                {step === lastStep ? 'Confirmar cita' : 'Continuar'}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  )
}
