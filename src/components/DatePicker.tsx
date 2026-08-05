import { useState } from 'react'
import './DatePicker.css'

type DatePickerProps = {
  value: string
  onChange: (iso: string) => void
  min?: string
}

const WEEKDAYS = ['L', 'M', 'M', 'J', 'V', 'S', 'D']

const MONTH_NAMES = [
  'Enero',
  'Febrero',
  'Marzo',
  'Abril',
  'Mayo',
  'Junio',
  'Julio',
  'Agosto',
  'Septiembre',
  'Octubre',
  'Noviembre',
  'Diciembre',
]

function toISO(year: number, month: number, day: number) {
  const mm = String(month + 1).padStart(2, '0')
  const dd = String(day).padStart(2, '0')
  return `${year}-${mm}-${dd}`
}

function parseISO(iso: string) {
  const [y, m, d] = iso.split('-').map(Number)
  return { year: y, month: m - 1, day: d }
}

export default function DatePicker({ value, onChange, min }: DatePickerProps) {
  const today = new Date()
  const initial = value
    ? parseISO(value)
    : { year: today.getFullYear(), month: today.getMonth(), day: today.getDate() }

  const [view, setView] = useState({ year: initial.year, month: initial.month })

  function goPrevMonth() {
    setView((v) => (v.month === 0 ? { year: v.year - 1, month: 11 } : { year: v.year, month: v.month - 1 }))
  }

  function goNextMonth() {
    setView((v) => (v.month === 11 ? { year: v.year + 1, month: 0 } : { year: v.year, month: v.month + 1 }))
  }

  const firstWeekday = (new Date(view.year, view.month, 1).getDay() + 6) % 7
  const daysInMonth = new Date(view.year, view.month + 1, 0).getDate()

  const cells: (number | null)[] = [
    ...Array(firstWeekday).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ]

  function isDisabled(day: number) {
    if (!min) return false
    return toISO(view.year, view.month, day) < min
  }

  function isSelected(day: number) {
    return value === toISO(view.year, view.month, day)
  }

  function isToday(day: number) {
    return (
      view.year === today.getFullYear() && view.month === today.getMonth() && day === today.getDate()
    )
  }

  return (
    <div className="datepicker">
      <div className="datepicker__header">
        <button type="button" className="datepicker__nav" onClick={goPrevMonth} aria-label="Mes anterior">
          ‹
        </button>
        <span className="datepicker__title">
          {MONTH_NAMES[view.month]} {view.year}
        </span>
        <button type="button" className="datepicker__nav" onClick={goNextMonth} aria-label="Mes siguiente">
          ›
        </button>
      </div>

      <div className="datepicker__divider" aria-hidden="true" />

      <div className="datepicker__weekdays" aria-hidden="true">
        {WEEKDAYS.map((w, i) => (
          <span key={i}>{w}</span>
        ))}
      </div>

      <div className="datepicker__grid">
        {cells.map((day, i) =>
          day === null ? (
            <span key={i} className="datepicker__cell datepicker__cell--empty" />
          ) : (
            <button
              type="button"
              key={i}
              className={
                'datepicker__cell datepicker__day' +
                (isSelected(day) ? ' is-selected' : '') +
                (isToday(day) ? ' is-today' : '') +
                (isDisabled(day) ? ' is-disabled' : '')
              }
              disabled={isDisabled(day)}
              onClick={() => onChange(toISO(view.year, view.month, day))}
            >
              {day}
            </button>
          ),
        )}
      </div>
    </div>
  )
}
