import { useState } from 'react'
import { motion } from 'motion/react'
import { Sparkles } from 'lucide-react'
import type { RestructuringExample } from '../../data/exercises'
import { cn } from '../../lib/utils'

interface RestructuringCardsStageProps {
  currentStepNumber: number
  example: RestructuringExample
}

interface CardStageMeta {
  stage: number
  label: string
  placeholder: string
  defaultExampleText: string
  bgClass: string
  borderClass: string
}

export function RestructuringCardsStage({
  currentStepNumber,
  example,
}: RestructuringCardsStageProps) {
  const [notes, setNotes] = useState<Record<number, string>>({
    1: '',
    2: '',
    3: '',
    4: '',
  })

  const stages: CardStageMeta[] = [
    {
      stage: 1,
      label: 'Pensamiento inicial',
      placeholder: 'Opcional: escribe aquí el pensamiento que notas...',
      defaultExampleText: example.initialThought,
      bgClass: 'bg-[#ECEAF6]/60',
      borderClass: 'border-[#C7C3DF]',
    },
    {
      stage: 2,
      label: 'Evidencias',
      placeholder: 'Opcional: ¿qué hechos concretos ves en este momento?',
      defaultExampleText: example.evidenceNote,
      bgClass: 'bg-[#DCEAF2]/55',
      borderClass: 'border-[#B9D3E3]',
    },
    {
      stage: 3,
      label: 'Otras perspectivas',
      placeholder: 'Opcional: ¿qué otras explicaciones o caminos caben?',
      defaultExampleText: example.otherPossibilitiesNote,
      bgClass: 'bg-[#F2ECE2]/75',
      borderClass: 'border-[#DFD6C5]',
    },
    {
      stage: 4,
      label: 'Perspectiva equilibrada',
      placeholder: 'Opcional: formula una frase más matizada y serena...',
      defaultExampleText: example.balancedThought,
      bgClass: 'bg-[#E6EFEA]/70',
      borderClass: 'border-[#B8D1C5]',
    },
  ]

  const fillExample = () => {
    setNotes({
      1: example.initialThought,
      2: example.evidenceNote,
      3: example.otherPossibilitiesNote,
      4: example.balancedThought,
    })
  }

  return (
    <div
      className="w-full rounded-2xl bg-[#FAF8F5] border border-[#E5DFD3] p-4 space-y-4"
      aria-label="Tarjetas interactivas de reestructuración cognitiva"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-medium text-[#5A6D78]">
          Recorrido visual: Pensamiento inicial → Evidencias → Otras perspectivas → Perspectiva equilibrada
        </span>

        <button
          type="button"
          onClick={fillExample}
          className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#DFD8CA] px-3 py-1 text-xs font-medium text-[#3B4E57] hover:bg-[#F2ECE2] transition-colors cursor-pointer"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#5D8276]" aria-hidden="true" />
          <span>Usar ejemplo guiado</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {stages.map((item) => {
          const isCurrent = currentStepNumber === item.stage
          const isUnlocked = currentStepNumber >= item.stage
          const valueText = notes[item.stage] ?? ''

          return (
            <motion.div
              key={item.stage}
              animate={{
                opacity: isUnlocked ? 1 : 0.62,
                scale: isCurrent ? 1.01 : 1,
              }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className={cn(
                'rounded-2xl border p-3.5 space-y-2 transition-colors',
                item.bgClass,
                isCurrent ? 'border-[#5D8276] ring-1 ring-[#5D8276]/35' : item.borderClass,
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-xs font-semibold uppercase tracking-wide text-[#23333D]">
                  {item.stage}. {item.label}
                </span>
                {isCurrent && (
                  <span className="rounded-full bg-[#5D8276] px-2 py-0.5 text-[10px] font-medium text-white">
                    Enfoque actual
                  </span>
                )}
              </div>

              <p className="text-[11px] text-[#4C5E68] leading-snug">
                <span className="font-medium">Ejemplo:</span> {item.defaultExampleText}
              </p>

              <textarea
                rows={2}
                value={valueText}
                onChange={(e) =>
                  setNotes((prev) => ({ ...prev, [item.stage]: e.target.value }))
                }
                placeholder={item.placeholder}
                aria-label={`${item.label} (opcional)`}
                className="w-full rounded-xl bg-white/90 border border-[#DFD8CA] px-3 py-2 text-xs text-[#23333D] placeholder:text-[#7E8F99] focus:outline-2 focus:outline-[#647D8C] resize-none"
              />
            </motion.div>
          )
        })}
      </div>

      <p className="text-[11px] text-[#6E7F89]">
        Escribir es opcional y no se guarda fuera de tu memoria de sesión actual.
      </p>
    </div>
  )
}