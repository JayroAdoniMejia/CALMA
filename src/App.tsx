import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { Header } from './components/layout/Header'
import { LandingPage } from './pages/LandingPage'
import { RoadmapTimeline } from './components/roadmap/RoadmapTimeline'
import { GuidedExerciseRunner } from './components/exercises/GuidedExerciseRunner'
import { VerseForYouCard } from './components/exercises/VerseForYouCard'
import { PostStepReassessment } from './components/assessment/PostStepReassessment'
import { SessionSummary } from './components/session/SessionSummary'
import { AudioResourcesSection } from './components/shared/AudioResourcesSection'
import { InstallPrompt } from './components/shared/InstallPrompt'
import { SplashScreen } from './components/shared/SplashScreen'
import { resolveProtocolForScore } from './engine/recommendationEngine'
import { useCalmProtocol } from './hooks/useCalmProtocol'

const FOOTER_COPY =
  'Aplicacion elaborada por Jayro · el contenido de los ejercicios es provisional'

export function App() {
  const {
    session,
    activeProtocol,
    currentStep,
    summary,
    optionalExercisesEnabled,
    activeVerse,
    startWithScore,
    enableOptionalExercises,
    openReassessment,
    submitReassessment,
    chooseAlternative,
    goNextStep,
    continueFromVerse,
    selectStation,
    finishEarly,
    resetSession,
  } = useCalmProtocol()

  const [showSplash, setShowSplash] = useState(true)
  const [showRoadmapScreen, setShowRoadmapScreen] = useState(false)
  const [zeroCheckOpen, setZeroCheckOpen] = useState(false)
  const [showAudioResources, setShowAudioResources] = useState(false)
  const audioSectionRef = useRef<HTMLDivElement | null>(null)

  const handleOpenAudioResources = () => {
    setShowAudioResources(true)
    requestAnimationFrame(() => {
      audioSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }

  useEffect(() => {
    if (showSplash) return
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [
    showSplash,
    session.phase,
    session.currentStepIndex,
    showRoadmapScreen,
    zeroCheckOpen,
    activeVerse?.id,
  ])

  const latestMeasurement =
    session.measurements.length > 0
      ? session.measurements[session.measurements.length - 1]
      : null

  const hasMoreSteps = session.currentStepIndex + 1 < session.steps.length
  const effectiveScoreForGuard = session.currentScore ?? session.initialScore ?? 0
  const zeroGuard = resolveProtocolForScore(effectiveScoreForGuard, {
    allowOptionalWhenZero: optionalExercisesEnabled,
  })
  const isZeroCheckActive =
    zeroCheckOpen &&
    session.phase !== 'assessment' &&
    zeroGuard.shouldSkipExercises

  const isVerseActive =
    activeVerse !== null &&
    session.phase !== 'assessment' &&
    session.phase !== 'completed' &&
    !showRoadmapScreen &&
    !isZeroCheckActive

  const isSessionCompleted = session.phase === 'completed'

  const screenKey = `${session.phase}-${
    isZeroCheckActive
      ? 'zero'
      : showRoadmapScreen
        ? 'map'
        : isVerseActive
          ? `verse-${activeVerse.id}`
          : 'main'
  }-${session.currentStepIndex}`

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-dvh flex flex-col">
        <AnimatePresence>
          {showSplash && (
            <SplashScreen
              key="splash"
              onFinish={() => setShowSplash(false)}
            />
          )}
        </AnimatePresence>

        <Header />

        {/* Aviso para instalar CALMA: solo tras la pantalla de carga y en el inicio.
            Queda siempre montado para no perder el evento de instalación del navegador. */}
        <InstallPrompt enabled={!showSplash && session.phase === 'assessment'} />

        <main className="mx-auto w-full max-w-180 flex-1 px-4 py-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={screenKey}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
            >
              {session.phase === 'assessment' ? (
                <LandingPage
                  onStartJourney={(res) => {
                    const resolution = resolveProtocolForScore(res.score, {
                      allowOptionalWhenZero: optionalExercisesEnabled,
                    })
                    startWithScore(res.score, {
                      allowOptionalWhenZero: resolution.isOptionalMode,
                    })

                    setShowAudioResources(false)

                    if (resolution.shouldSkipExercises) {
                      setShowRoadmapScreen(false)
                      setZeroCheckOpen(true)
                    } else {
                      setZeroCheckOpen(false)
                      setShowRoadmapScreen(true)
                    }
                  }}
                />
              ) : isZeroCheckActive ? (
                <section className="my-4 rounded-[28px] border border-line bg-[color-mix(in_srgb,var(--cl)_80%,transparent)] p-6 shadow-[0_14px_40px_-24px_#2f3e4e66] space-y-4">
                  <div className="space-y-1">
                    <h2 className="font-display text-[1.45rem] font-semibold leading-tight text-ink">
                      No registras ansiedad en este momento (0/10)
                    </h2>
                    <p className="text-[0.95rem] text-mut">
                      No necesitas recorrer un protocolo de ejercicios ahora. Puedes ir directo al resumen de tu sesión o activar un ejercicio opcional si te apetece.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        enableOptionalExercises()
                        setZeroCheckOpen(false)
                        setShowRoadmapScreen(true)
                      }}
                      className="rounded-full border border-line bg-cl px-[1.2rem] py-3 text-[0.92rem] font-semibold text-ink cursor-pointer hover:-translate-y-px transition-transform"
                    >
                      Explorar ejercicio opcional
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setZeroCheckOpen(false)
                        finishEarly()
                      }}
                      className="rounded-full bg-acc px-[1.4rem] py-[0.8rem] text-[0.95rem] font-bold text-acc-i cursor-pointer hover:-translate-y-px transition-transform"
                    >
                      Ir al resumen →
                    </button>
                  </div>
                </section>
              ) : isSessionCompleted ? (
                <SessionSummary
                  summary={summary}
                  measurements={session.measurements}
                  onStartNewAssessment={() => {
                    setZeroCheckOpen(false)
                    setShowRoadmapScreen(false)
                    setShowAudioResources(false)
                    resetSession()
                  }}
                  onReturnHome={() => {
                    setZeroCheckOpen(false)
                    setShowRoadmapScreen(false)
                    setShowAudioResources(false)
                    resetSession()
                  }}
                />
              ) : showRoadmapScreen && activeProtocol && !zeroGuard.shouldSkipExercises ? (
                <div className="space-y-4">
                  <RoadmapTimeline
                    steps={session.steps}
                    currentStepIndex={session.currentStepIndex}
                    completedStepIds={session.completedStepIds}
                    skippedStepIds={session.skippedStepIds}
                    protocolTitle={activeProtocol.title}
                    protocolObjective={activeProtocol.objective}
                    onSelectStepIndex={(index) => {
                      selectStation(index)
                      setShowRoadmapScreen(false)
                    }}
                  />
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => setShowRoadmapScreen(false)}
                      className="rounded-full bg-acc px-[1.4rem] py-[0.8rem] text-[0.95rem] font-bold text-acc-i cursor-pointer hover:-translate-y-px transition-transform"
                    >
                      Continuar →
                    </button>
                  </div>
                </div>
              ) : isVerseActive && activeVerse ? (
                <VerseForYouCard
                  verse={activeVerse}
                  onContinue={continueFromVerse}
                  onFinishEarly={() => {
                    setZeroCheckOpen(false)
                    setShowRoadmapScreen(false)
                    finishEarly()
                  }}
                  onOpenAudioResources={handleOpenAudioResources}
                />
              ) : session.phase === 'active-step' && currentStep && !zeroGuard.shouldSkipExercises ? (
                <GuidedExerciseRunner
                  exerciseKey={currentStep.exerciseKey}
                  stationTitle={currentStep.stationTitle}
                  onCompleteExercise={openReassessment}
                  onStopOrFinishEarly={finishEarly}
                />
              ) : session.phase === 'post-step-reassessment' &&
                session.initialScore !== null &&
                session.currentScore !== null ? (
                <PostStepReassessment
                  initialScore={session.initialScore}
                  currentScore={session.currentScore}
                  latestMeasurement={latestMeasurement}
                  decision={session.lastDecision}
                  hasMoreSteps={hasMoreSteps}
                  allowOptionalExercises={optionalExercisesEnabled}
                  onSubmitScore={submitReassessment}
                  onChooseAlternative={() => chooseAlternative('grounding-sensory')}
                  onContinueNextStep={goNextStep}
                  onEnableOptionalExercises={enableOptionalExercises}
                  onFinishSession={finishEarly}
                />
              ) : null}
            </motion.div>
          </AnimatePresence>

          {(isSessionCompleted || showAudioResources) && (
            <div ref={audioSectionRef} className="mt-6">
              <AudioResourcesSection />
            </div>
          )}
        </main>

        <footer className="mx-auto w-full max-w-180 px-4 py-6 text-center text-[0.82rem] leading-[1.55] text-mut">
          {FOOTER_COPY}
        </footer>
      </div>
    </MotionConfig>
  )
}

export default App