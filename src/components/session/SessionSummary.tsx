import { useState } from 'react'
import {
  CheckCircle2,
  Clock,
  HeartHandshake,
  RotateCcw,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { CalmCard } from '../shared/CalmCard'
import { CalmButton } from '../shared/CalmButton'
import { SupportResourcesCard } from '../shared/SupportResourcesCard'
import type { SessionSummaryMetrics } from '../../engine/progressCalculator'
import type { AnxietyMeasurement } from '../../types/anxiety'

interface SessionSummaryProps {
  summary: SessionSummaryMetrics
  measurements: AnxietyMeasurement[]
  onStartNewAssessment: () => void
  onReturnHome: () => void
}

function formatDurationLabel(seconds: number): string {
  if (seconds <= 0) return 'Menos de 1 min (sesión breve)'
  if (seconds < 60) return `${seconds} seg (~1 min)`
  const mins = Math.floor(seconds / 60)
  const remSeconds = seconds % 60
  if (remSeconds === 0) {
    return `${mins} ${mins === 1 ? 'minuto' : 'minutos'}`
  }
  return `${mins} min ${remSeconds} seg`
}

function formatNetChange(delta: number | null): string {
  if (delta === null) return 'Sin registro'
  if (delta === 0) return '0 puntos (sin cambio)'
  if (delta < 0) return `${delta} puntos (disminución)`
  return `+${delta} puntos (aumento)`
}

export function SessionSummary({
  summary,
  measurements,
  onStartNewAssessment,
  onReturnHome,
}: SessionSummaryProps) {
  const [showSupport, setShowSupport] = useState(false)

  return (
    <CalmCard className="space-y-6">
      <div className="space-y-2 text-center border-b border-[#EFEAE0] pb-5">
        <div
          className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E6EFEA] text-[#5D8276]"
          aria-hidden="true"
        >
          <CheckCircle2 className="h-6 w-6" />
        </div>

        <p className="text-xs font-medium uppercase tracking-wider text-[#5A6D78]">
          Cierre de sesión · Espacio de calma
        </p>

        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#23333D]">
          Has dedicado un momento a cuidarte
        </h2>

        <p className="mx-auto max-w-xl text-sm sm:text-base text-[#5A6D78] leading-relaxed">
          No hay metas obligatorias ni juicios aquí. Cada pausa que tomas para observar cómo estás cuenta a su propio ritmo.
        </p>
      </div>

      {/* Métricas clave del recorrido */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-left">
        <div className="rounded-2xl bg-[#FAF8F5] border border-[#E5DFD3] p-4 space-y-1">
          <span className="text-xs text-[#6E7F89]">Nivel inicial</span>
          <p className="font-display text-xl font-semibold text-[#23333D] tabular-nums">
            {summary.initialScore !== null ? `${summary.initialScore} / 10` : '—'}
          </p>
        </div>

        <div className="rounded-2xl bg-[#FAF8F5] border border-[#E5DFD3] p-4 space-y-1">
          <span className="text-xs text-[#6E7F89]">Última medición</span>
          <p className="font-display text-xl font-semibold text-[#23333D] tabular-nums">
            {summary.latestScore !== null ? `${summary.latestScore} / 10` : '—'}
          </p>
        </div>

        <div className="rounded-2xl bg-[#FAF8F5] border border-[#E5DFD3] p-4 space-y-1">
          <span className="text-xs text-[#6E7F89]">Cambio neto</span>
          <p className="font-display text-sm sm:text-base font-semibold text-[#23333D]">
            {formatNetChange(summary.netChangeFromInitial)}
          </p>
        </div>

        <div className="rounded-2xl bg-[#FAF8F5] border border-[#E5DFD3] p-4 space-y-1">
          <span className="inline-flex items-center gap-1 text-xs text-[#6E7F89]">
            <Clock className="h-3.5 w-3.5 text-[#5D8276]" aria-hidden="true" />
            <span>Duración aproximada</span>
          </span>
          <p className="font-display text-sm sm:text-base font-semibold text-[#23333D]">
            {formatDurationLabel(summary.durationSeconds)}
          </p>
        </div>
      </div>

      {/* Pasos completados y técnicas utilizadas */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
        <div className="rounded-2xl bg-[#FAF8F5] border border-[#E5DFD3] p-4 space-y-2">
          <h3 className="font-display text-sm font-semibold text-[#23333D]">
            Pasos completados en esta sesión
          </h3>
          <p className="text-2xl font-display font-semibold text-[#5D8276] tabular-nums">
            {summary.completedCount}
          </p>
          <p className="text-xs text-[#5A6D78]">
            {summary.skippedCount > 0
              ? `Omitiste ${summary.skippedCount} ${summary.skippedCount === 1 ? 'paso opcional' : 'pasos opcionales'} con libertad.`
              : 'Avanzaste a tu propio ritmo durante el recorrido.'}
          </p>
        </div>

        <div className="rounded-2xl bg-[#FAF8F5] border border-[#E5DFD3] p-4 space-y-2">
          <h3 className="font-display text-sm font-semibold text-[#23333D]">
            Técnicas utilizadas
          </h3>
          {summary.techniquesUsed.length > 0 ? (
            <div className="flex flex-wrap gap-1.5 pt-0.5">
              {summary.techniquesUsed.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-1 rounded-full bg-[#E6EFEA] px-3 py-1 text-xs font-medium text-[#2D4A40]"
                >
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  <span>{tech}</span>
                </span>
              ))}
            </div>
          ) : (
            <p className="text-xs text-[#5A6D78]">
              Cerraste la sesión antes de marcar un paso como completado, lo cual también es válido.
            </p>
          )}
        </div>
      </div>

      {/* Evolución de mediciones durante la sesión (si hubo reevaluaciones) */}
      {measurements.length > 0 && (
        <div className="rounded-2xl bg-white border border-[#E6E0D5] p-4 text-left space-y-2.5">
          <h3 className="font-display text-sm font-semibold text-[#23333D]">
            Registro de mediciones en esta sesión
          </h3>
          <ul className="space-y-1.5 text-xs text-[#4C5E68]">
            {measurements.map((m, idx) => (
              <li
                key={`${m.stepId}-${m.recordedAt}-${idx}`}
                className="flex items-center justify-between gap-2 rounded-xl bg-[#FAF8F5] px-3 py-2"
              >
                <span>
                  {idx + 1}. {m.stepTitle}
                </span>
                <span className="font-medium text-[#23333D] tabular-nums">
                  {m.previousScore}/10 → {m.score}/10
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Aviso de privacidad en memoria del navegador */}
      <div className="rounded-2xl bg-[#DCEAF2]/45 border border-[#C6DCE8] p-4 flex items-start gap-3 text-left">
        <ShieldCheck
          className="h-5 w-5 text-[#3B5B6E] shrink-0 mt-0.5"
          aria-hidden="true"
        />
        <div className="space-y-1 text-xs text-[#243B47]">
          <p className="font-semibold">Privacidad y funcionamiento local</p>
          <p className="leading-relaxed">
            Todo lo que has hecho en CALMA ocurre únicamente en la memoria de tu navegador durante esta sesión. No se envía información a ningún servidor, no existe base de datos externa y no se guardan pensamientos personales.
          </p>
        </div>
      </div>

      {/* Acciones de cierre */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <div className="flex flex-wrap items-center gap-3">
          <CalmButton onClick={onStartNewAssessment}>
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Iniciar nueva valoración</span>
          </CalmButton>

          <CalmButton variant="secondary" onClick={onReturnHome}>
            <span>Volver al inicio</span>
          </CalmButton>
        </div>

        <CalmButton
          variant="ghost"
          onClick={() => setShowSupport((prev) => !prev)}
        >
          <HeartHandshake className="h-4 w-4" aria-hidden="true" />
          <span>{showSupport ? 'Ocultar recursos de apoyo' : 'Ver recursos de apoyo'}</span>
        </CalmButton>
      </div>

      {showSupport && <SupportResourcesCard />}
    </CalmCard>
  )
}