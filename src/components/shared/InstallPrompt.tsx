import { AnimatePresence, motion } from 'motion/react'
import { Download, Share, SquarePlus, X } from 'lucide-react'
import { CalmButton } from './CalmButton'
import { useInstallPrompt } from '../../hooks/useInstallPrompt'

interface InstallPromptProps {
  /** Solo se muestra cuando es true (por ejemplo, pasada la pantalla de carga y en el inicio). */
  enabled: boolean
}

export function InstallPrompt({ enabled }: InstallPromptProps) {
  const { mode, install, dismiss } = useInstallPrompt()
  const visible = enabled && mode !== null

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          key="install-prompt"
          aria-label="Instalar CALMA"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="fixed inset-x-0 bottom-0 z-40 px-4 pb-[calc(env(safe-area-inset-bottom)+1rem)]"
        >
          <div className="mx-auto max-w-180 rounded-[24px] border border-line bg-cl p-4 shadow-[0_14px_40px_-24px_#2f3e4e66]">
            <div className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-acc text-acc-i"
              >
                <Download className="h-5 w-5" />
              </span>

              <div className="min-w-0 flex-1 space-y-1">
                <h2 className="font-display text-[1.1rem] font-semibold leading-tight text-ink">
                  Instala CALMA en tu teléfono
                </h2>
                <p className="text-[0.9rem] text-mut">
                  Ábrela como una app, a pantalla completa y también sin conexión.
                </p>
              </div>

              <button
                type="button"
                onClick={dismiss}
                aria-label="Ahora no"
                className="shrink-0 cursor-pointer rounded-full p-1 text-mut hover:text-ink"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {mode === 'native' ? (
              <div className="mt-3 flex flex-wrap justify-end gap-2">
                <CalmButton variant="ghost" onClick={dismiss}>
                  Ahora no
                </CalmButton>
                <CalmButton variant="primary" onClick={install}>
                  Instalar
                </CalmButton>
              </div>
            ) : (
              <div className="mt-3 space-y-3">
                <ol className="space-y-2 text-[0.92rem] text-ink">
                  <li className="flex items-center gap-2">
                    <span className="font-bold">1.</span>
                    <span>Toca el botón</span>
                    <Share className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>
                      <strong>Compartir</strong> de Safari.
                    </span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="font-bold">2.</span>
                    <span>Elige</span>
                    <SquarePlus className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>
                      <strong>Añadir a pantalla de inicio</strong>.
                    </span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="font-bold">3.</span>
                    <span>
                      Pulsa <strong>Añadir</strong> y abre CALMA desde su icono.
                    </span>
                  </li>
                </ol>
                <p className="text-[0.82rem] text-mut">
                  Funciona desde Safari. Si abriste el enlace desde otra app
                  (WhatsApp, Instagram…), ábrelo primero en Safari.
                </p>
                <div className="flex justify-end">
                  <CalmButton variant="ghost" onClick={dismiss}>
                    Ahora no
                  </CalmButton>
                </div>
              </div>
            )}
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  )
}