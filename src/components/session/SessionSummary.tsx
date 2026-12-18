import { useEffect, useMemo, useRef, useState } from 'react'
import { LifeBuoy } from 'lucide-react'
import {
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  YAxis,
} from 'recharts'
import { SerenityIllustration } from '../animations/SerenityIllustration'
import { CalmCard } from '../shared/CalmCard'
import { CalmButton } from '../shared/CalmButton'
import { SupportResourcesCard } from '../shared/SupportResourcesCard'

interface MeasurementItem {
  score: number
  label?: string
}

interface SessionSummaryData {
  initialScore?: number | null
  finalScore?: number | null
  elapsedSeconds?: number
  startedAtMs?: number | null
  completedExercises?: string[]
  completedStepIds?: string[]
  stepTitlesById?: Record<string, string>
}

interface SessionSummaryProps {
  summary: SessionSummaryData | null
  measurements: MeasurementItem[]
  onStartNewAssessment: () => void
  onReturnHome: () => void
}

const SELF_CARE_IDEAS = [
  'Tomar un descanso.',
  'Beber agua.',
  'Hablar con alguien de confianza.',
  'Retomar una actividad sencilla.',
  'Buscar apoyo profesional si lo sientes necesario.',
] as const

export function SessionSummary({
  summary,
  measurements,
  onStartNewAssessment,
}: SessionSummaryProps) {
  const [helpOpen, setHelpOpen] = useState(false)
  const [fallbackElapsedSec, setFallbackElapsedSec] = useState(0)
  const helpBtnRef = useRef<HTMLButtonElement | null>(null)

  const mountTimeRef = useRef<number>(Date.now())

  useEffect(() => {
    const startMs = summary?.startedAtMs ?? mountTimeRef.current
    const updateElapsed = () => {
      const diffSec = Math.max(0, Math.floor((Date.now() - startMs) / 1000))
      setFallbackElapsedSec(diffSec)
    }
    updateElapsed()
    const id = window.setInterval(updateElapsed, 1000)
    return () => window.clearInterval(id)
  }, [summary?.startedAtMs])

  const initialVal =
    summary?.initialScore ?? (measurements[0]?.score ?? 0)
  const lastVal =
    summary?.finalScore ??
    (measurements.length > 0
      ? measurements[measurements.length - 1].score
      : initialVal)

  const hasSecondMeasurement = measurements.length >= 2
  const delta = lastVal - initialVal

  const changeText = !hasSecondMeasurement
    ? 'Sin segunda medición'
    : delta < 0
      ? `Bajó ${Math.abs(delta)} punto(s)`
      : delta > 0
        ? `Subió ${delta} punto(s)`
        : 'Sin cambios'

  const rawElapsed = Math.floor(summary?.elapsedSeconds ?? 0)
  const totalSec = rawElapsed > 0 ? rawElapsed : fallbackElapsedSec
  const mins = Math.floor(totalSec / 60)
  const secs = totalSec % 60

  const uniqueExercises = useMemo(() => {
    const direct = (summary?.completedExercises ?? []).filter(Boolean)
    if (direct.length > 0) {
      return Array.from(new Set(direct))
    }
    const fromIds = (summary?.completedStepIds ?? [])
      .map((id) => summary?.stepTitlesById?.[id] ?? id)
      .filter(Boolean)
    return Array.from(new Set(fromIds))
  }, [
    summary?.completedExercises,
    summary?.completedStepIds,
    summary?.stepTitlesById,
  ])

  const exercisesText =
    uniqueExercises.length > 0 ? uniqueExercises.join(', ') : 'ninguno'

  const chartData =
    measurements.length > 0
      ? measurements.map((m, idx) => ({
          idx: idx + 1,
          valor: m.score,
        }))
      : [{ idx: 1, valor: initialVal }]

  return (
    <div className="space-y-4 py-2">
      <SerenityIllustration />

      <div className="text-center space-y-2 px-2">
        <h1 className="font-display text-[1.85rem] sm:text-[2.1rem] font-semibold leading-[1.2] text-ink">
          Has dedicado un momento a cuidarte.
        </h1>
        <p className="text-[1rem] leading-[1.6] text-mut max-w-xl mx-auto">
          No necesitas tener todas las respuestas ahora. Reconocer lo que sientes y buscar maneras de manejarlo ya es un paso importante.
        </p>
      </div>

      <CalmCard className="space-y-4">
        <h2 className="font-display text-[1.25rem] font-semibold text-ink">
          Resumen de tu sesión
        </h2>

        <div
          className="h-36 w-full"
          role="img"
          aria-label="Evolución de tus valoraciones de ansiedad de 0 a 10"
        >
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={chartData}
              margin={{ top: 10, right: 12, bottom: 10, left: 12 }}
            >
              <YAxis domain={[0, 10]} hide />
              <ReferenceLine y={0} stroke="var(--line)" strokeDasharray="2 2" />
              <Tooltip
                formatter={(val) => [`${val}/10`, 'Nivel']}
                labelFormatter={() => ''}
              />
              <Line
                type="monotone"
                dataKey="valor"
                stroke="var(--acc)"
                strokeWidth={3}
                dot={{
                  r: 5,
                  fill: 'var(--lav)',
                  stroke: 'var(--acc)',
                  strokeWidth: 2,
                }}
                activeDot={{
                  r: 6,
                  fill: 'var(--lav)',
                  stroke: 'var(--acc)',
                  strokeWidth: 2,
                }}
                isAnimationActive={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <p className="text-[0.95rem] text-ink">
          Ansiedad inicial: {initialVal}/10 · Última medición: {lastVal}/10 ·{' '}
          {changeText}
        </p>

        <p className="text-[0.95rem] text-ink">
          Tiempo: {mins} min {secs} s
        </p>

        <p className="text-[0.95rem] text-ink">
          Ejercicios realizados: {exercisesText} ({uniqueExercises.length})
        </p>

        <p className="text-[0.84rem] text-mut">
          Son tus valoraciones personales; no indican recuperación clínica.
        </p>
      </CalmCard>

      <CalmCard className="space-y-3">
        <h2 className="font-display text-[1.25rem] font-semibold text-ink">
          Pequeñas ideas para ahora
        </h2>

        <ul className="list-disc pl-5 space-y-1.5 text-[0.95rem] text-ink">
          {SELF_CARE_IDEAS.map((idea) => (
            <li key={idea}>{idea}</li>
          ))}
        </ul>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <CalmButton variant="primary" onClick={onStartNewAssessment}>
            Reiniciar el recorrido
          </CalmButton>

          <CalmButton
            ref={helpBtnRef}
            variant="ghost"
            onClick={() => setHelpOpen(true)}
          >
            <LifeBuoy className="h-4 w-4" aria-hidden="true" />
            <span>Ayuda</span>
          </CalmButton>
        </div>
      </CalmCard>

      <SupportResourcesCard
        open={helpOpen}
        onClose={() => setHelpOpen(false)}
        returnFocusTo={helpBtnRef}
      />
    </div>
  )
}