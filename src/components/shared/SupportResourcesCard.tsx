import { HeartHandshake, PhoneCall, ShieldCheck } from 'lucide-react'
import { cn } from '../../lib/utils'

interface SupportResourcesCardProps {
  className?: string
  highlighted?: boolean
}

export function SupportResourcesCard({
  className,
  highlighted = false,
}: SupportResourcesCardProps) {
  return (
    <aside
      aria-label="Recursos de apoyo y orientación"
      className={cn(
        'rounded-2xl border p-4 sm:p-5 space-y-3 text-left',
        highlighted
          ? 'bg-[#ECEAF6]/65 border-[#B6B1D6]'
          : 'bg-[#FAF8F5] border-[#E5DFD3]',
        className,
      )}
    >
      <div className="flex items-start gap-3">
        <div
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#5D8276] border border-[#E2DCD0]"
          aria-hidden="true"
        >
          <HeartHandshake className="h-4 w-4" />
        </div>
        <div className="space-y-1">
          <h4 className="font-display text-sm sm:text-base font-semibold text-[#23333D]">
            Acompañamiento y recursos de apoyo
          </h4>
          <p className="text-xs sm:text-sm text-[#5A6D78] leading-relaxed">
            CALMA es una herramienta de autoayuda en el navegador y no sustituye la atención profesional. Si sientes que necesitas conversar o pedir orientación, considerar el apoyo de alguien de confianza o de un profesional de salud puede ser un buen paso.
          </p>
        </div>
      </div>

      <ul className="space-y-2 text-xs text-[#374B44] pl-1">
        <li className="flex items-start gap-2">
          <ShieldCheck className="h-4 w-4 text-[#5D8276] shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            <strong>Persona o red cercana:</strong> avisar a un familiar, amistad o persona de confianza de que estás atravesando un momento de tensión y pedir compañía tranquila.
          </span>
        </li>
        <li className="flex items-start gap-2">
          <PhoneCall className="h-4 w-4 text-[#647D8C] shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            <strong>Atención profesional y líneas locales:</strong> consultar con un médico, psicólogo o servicio de orientación de salud de tu localidad o país si el malestar persiste o interfiere en tu día a día.
          </span>
        </li>
      </ul>
    </aside>
  )
}