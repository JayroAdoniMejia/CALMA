import { useCallback, useEffect, useState } from 'react'

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

/** 'native': el navegador permite instalar con un botón. 'ios': hay que mostrar los pasos. */
export type InstallMode = 'native' | 'ios' | null

const DISMISS_KEY = 'calma-install-dismissed-at'
const SNOOZE_MS = 14 * 24 * 60 * 60 * 1000 // vuelve a preguntar a las 2 semanas

function isStandalone(): boolean {
  if (typeof window === 'undefined') return false
  const nav = window.navigator as Navigator & { standalone?: boolean }
  const displayStandalone =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(display-mode: standalone)').matches
  return displayStandalone || nav.standalone === true
}

function isIos(): boolean {
  if (typeof navigator === 'undefined') return false
  const iPadOs =
    navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1
  return /iPad|iPhone|iPod/.test(navigator.userAgent) || iPadOs
}

function wasRecentlyDismissed(): boolean {
  try {
    const raw = window.localStorage.getItem(DISMISS_KEY)
    if (!raw) return false
    return Date.now() - Number(raw) < SNOOZE_MS
  } catch {
    return false
  }
}

export function useInstallPrompt() {
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null)
  const [hidden, setHidden] = useState<boolean>(
    () => isStandalone() || wasRecentlyDismissed(),
  )

  useEffect(() => {
    const onBeforeInstall = (event: Event) => {
      // Evita la mini-barra del navegador y guarda el evento para usarlo con nuestro botón.
      event.preventDefault()
      setDeferred(event as BeforeInstallPromptEvent)
    }
    const onInstalled = () => {
      setDeferred(null)
      setHidden(true)
    }

    window.addEventListener('beforeinstallprompt', onBeforeInstall)
    window.addEventListener('appinstalled', onInstalled)
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall)
      window.removeEventListener('appinstalled', onInstalled)
    }
  }, [])

  const mode: InstallMode = hidden
    ? null
    : deferred
      ? 'native'
      : isIos()
        ? 'ios'
        : null

  const install = useCallback(async () => {
    if (!deferred) return
    await deferred.prompt()
    const choice = await deferred.userChoice
    setDeferred(null)
    if (choice.outcome === 'accepted') setHidden(true)
  }, [deferred])

  const dismiss = useCallback(() => {
    try {
      // Solo se guarda la fecha en que se cerró el aviso, nada personal.
      window.localStorage.setItem(DISMISS_KEY, String(Date.now()))
    } catch {
      // Si el navegador no permite guardar, el aviso solo se oculta en esta visita.
    }
    setHidden(true)
  }, [])

  return { mode, install, dismiss }
}