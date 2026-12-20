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
      className="m-auto w-full max-w-lg rounded-[28px] border border-line bg-cl p-[1.4rem] text-ink shadow-[0_14px_40px_-24px_#2f3e4e66] backdrop:bg-[#2f3e4e]/45"
    >
      <div className="space-y-4">
        <h2 id="help-dialog-title" className="font-display text-xl font-semibold text-ink">
          Ayuda y cuidado
        </h2>

        <p className="text-[0.98rem] leading-[1.6] text-ink">
          Hice este espacio para acompañarte , pero no sustituye la atención médica ni psicológica profesional.
        </p>

        <p className="text-[0.98rem] leading-[1.6] text-ink">
          Si estás en peligro inmediato, piensas en hacerte daño, no puedes mantenerte a salvo o sientes síntomas físicos graves o nuevos como dolor en el pecho, desmayos o falta de aire intensa, no lo atribuyas solo a la ansiedad: busca ayuda médica urgente o acude al centro de salud más cercano mi amor.
        </p>

        <div className="rounded-[20px] border border-dashed border-line bg-(--bg)/70 p-4 text-[0.92rem] leading-[1.55] text-mut">
          Emergencias en Honduras: <span className="font-semibold text-ink">911</span>. Si prefieres, aquí también puedes anotar un contacto de apoyo o línea local verificada antes de guardar tu copia.
        </div>

        <p className="text-[0.95rem] leading-[1.6] text-ink">
          Y recuerda: si no puedes con todo sola hoy, escríbeme cariño o llama a alguien de tu confianza de inmediato. Estoy para ti y te amooo con todo mi corazon ❤️❤️❤️.
        Atentamente JAYRO</p>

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