import { useEffect, useRef, type RefObject } from 'react'
import { CalmButton } from './CalmButton'

interface HelpDialogProps {
  open: boolean
  onClose: () => void
  returnFocusTo?: RefObject<HTMLElement | null>
}

export function HelpDialog({ open, onClose, returnFocusTo }: HelpDialogProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (open) {
      if (!dialog.open) {
        if (typeof dialog.showModal === 'function') {
          dialog.showModal()
        } else {
          dialog.setAttribute('open', '')
        }
      }
    } else if (dialog.open) {
      if (typeof dialog.close === 'function') {
        dialog.close()
      } else {
        dialog.removeAttribute('open')
      }
      returnFocusTo?.current?.focus()
    }
  }, [open, returnFocusTo])

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="help-dialog-title"
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          onClose()
        }
      }}
      className="m-auto w-full max-w-lg rounded-[28px] border border-[var(--line)] bg-[var(--cl)] p-[1.4rem] text-[var(--ink)] shadow-[0_14px_40px_-24px_#2f3e4e66] backdrop:bg-[#2f3e4e]/45"
    >
      <div className="space-y-4">
        <h2 id="help-dialog-title" className="font-display text-xl font-semibold text-[var(--ink)]">
          Ayuda y seguridad
        </h2>

        <p className="text-[0.98rem] leading-[1.6] text-[var(--ink)]">
          Esta aplicación no sustituye la atención médica ni psicológica.
        </p>

        <p className="text-[0.98rem] leading-[1.6] text-[var(--ink)]">
          Busca ayuda humana urgente si estás en peligro inmediato, piensas en hacerte daño, no puedes mantenerte a salvo, o tienes síntomas físicos graves o nuevos, como dolor en el pecho, desmayos o dificultad grave para respirar. No los des por «ansiedad»: contacta a los servicios de emergencia de tu país o acude a un centro de salud.
        </p>

        <div className="rounded-[20px] border border-dashed border-[var(--line)] bg-[var(--bg)]/70 p-4 text-[0.92rem] leading-[1.55] text-[var(--mut)]">
          Aquí irán los teléfonos de emergencia y apoyo emocional del país del usuario, una vez verificados en fuentes oficiales. Todavía no se muestra ninguno.
        </div>

        <p className="text-[0.95rem] leading-[1.6] text-[var(--ink)]">
          También puedes hablar con alguien de confianza ahora mismo.
        </p>

        <div className="flex justify-end pt-2">
          <CalmButton variant="primary" onClick={onClose}>
            Cerrar
          </CalmButton>
        </div>
      </div>
    </dialog>
  )
}

export function SupportResourcesCard(props: HelpDialogProps) {
  return <HelpDialog {...props} />
}