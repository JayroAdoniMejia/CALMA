import { useState } from 'react'
import { MotionConfig } from 'motion/react'
import { ArrowRight, CheckCircle2, Map, Sparkles } from 'lucide-react'
import { Header } from './components/layout/Header'
import { LandingPage } from './pages/LandingPage'
import { RoadmapTimeline } from './components/roadmap/RoadmapTimeline'
import { GuidedExerciseRunner } from './components/exercises/GuidedExerciseRunner'
import { PostStepReassessment } from './components/assessment/PostStepReassessment'
import { SessionSummary } from './components/session/SessionSummary'
import { CalmCard } from './components/shared/CalmCard'
import { CalmButton } from './components/shared/CalmButton'
import { useCalmProtocol } from './hooks/useCalmProtocol'
import type { AnxietyScore } from './types/anxiety'

export function App() {
  const {
    session,
    activeProtocol,
    currentStep,
    summary,
    startWithScore,
    openReassessment,
    submitReassessment,
    chooseAlternative,
    goNextStep,
    selectStation,
    finishEarly,
    resetSession,
  } = useCalmProtocol()

  const [showRoadmapScreen, setShowRoadmapScreen] = useState(false)
  const [zeroScorePromptDismissed, setZeroScorePromptDismissed] = useState(false)

  const handleStartFromLanding = (score: AnxietyScore) => {
    setZeroScorePromptDismissed(false)
    startWithScore(score)
    setShowRoadmapScreen(score !== 0)
  }

  const handleExploreOptionalSteps = () => {
    setZeroScorePromptDismissed(true)
    setShowRoadmapScreen(true)
  }

  const handleResetAll = () => {
    setShowRoadmapScreen(false)
    setZeroScorePromptDismissed(false)
    resetSession()
  }

  const handleSelectStationFromMap = (index: number) => {
    selectStation(index)
    setShowRoadmapScreen(false)
  }

  const latestMeasurement =
    session.measurements.length > 0
      ? session.measurements[session.measurements.length - 1]
      : null

  const hasMoreSteps = session.currentStepIndex + 1 < session.steps.length

  const isZeroInitialZeroCurrent =
    session.phase !== 'assessment' &&
    session.phase !== 'completed' &&
    session.initialScore === 0 &&
    session.currentScore === 0 &&
    !zeroScorePromptDismissed

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#23333D] overflow-x-clip">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:bg-[#5D8276] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Ir al contenido principal
        </a>

        <Header />

        <main id="main-content" tabIndex={-1} className="flex-1 flex flex-col focus:outline-none">
          {session.phase === 'assessment' ? (
            <LandingPage onStartJourney={(res) => handleStartFromLanding(res.score)} />
          ) : (
            <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center gap-5 px-4 py-7 sm:px-6 sm:py-10">
              {/* Validación cuando la valoración es 0/10 */}
              {isZeroInitialZeroCurrent && (
                <CalmCard className="space-y-5">
                  <div className="flex items-start gap-3">
                    <div
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#E6EFEA] text-[#5D8276]"
                      aria-hidden="true"
                    >
                      <CheckCircle2 className="h-5 w-5" />
                    </div>
                    <div className="space-y-1.5">
                      <p className="text-xs font-medium uppercase tracking-wider text-[#5D8276]">
                        Valoración 0 de 10 · Sin ansiedad activa
                      </p>
                      <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#23333D]">
                        No necesitas hacer un recorrido de ejercicios en este momento
                      </h2>
                      <p className="text-sm text-[#5A6D78] leading-relaxed">
                        Marcaste <strong>0/10</strong>, lo que indica calma o ausencia de malestar ansioso ahora mismo. Puedes cerrar esta sesión tranquilamente o, si lo deseas, revisar herramientas opcionales.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <CalmButton onClick={finishEarly}>
                      <span>Cerrar sesión con tranquilidad</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </CalmButton>

                    <CalmButton variant="secondary" onClick={handleExploreOptionalSteps}>
                      <Sparkles className="h-4 w-4" aria-hidden="true" />
                      <span>Explorar pasos opcionales</span>
                    </CalmButton>

                    <CalmButton variant="ghost" onClick={handleResetAll}>
                      <span>Cambiar valoración</span>
                    </CalmButton>
                  </div>
                </CalmCard>
              )}

              {/* Pantalla dedicada de recorrido adaptado */}
              {!isZeroInitialZeroCurrent &&
                activeProtocol &&
                session.phase !== 'completed' &&
                showRoadmapScreen && (
                  <div className="space-y-5">
                    <RoadmapTimeline
                      steps={session.steps}
                      currentStepIndex={session.currentStepIndex}
                      completedStepIds={session.completedStepIds}
                      skippedStepIds={session.skippedStepIds}
                      protocolTitle={activeProtocol.title}
                      protocolObjective={activeProtocol.objective}
                      onSelectStepIndex={handleSelectStationFromMap}
                    />

                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white border border-[#E5DFD3] px-5 py-4 shadow-[0_8px_24px_rgba(35,51,61,0.03)]">
                      <p className="text-sm text-[#5A6D78]">
                        Este es tu recorrido sugerido. Avanzaremos <strong>una pantalla a la vez</strong> para no abrumarte.
                      </p>
                      <CalmButton onClick={() => setShowRoadmapScreen(false)}>
                        <span>
                          {currentStep
                            ? `Ir a: ${currentStep.stationTitle}`
                            : 'Continuar'}
                        </span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </CalmButton>
                    </div>
                  </div>
                )}

              {/* Pantalla dedicada al ejercicio guiado activo */}
              {!isZeroInitialZeroCurrent &&
                session.phase === 'active-step' &&
                currentStep &&
                !showRoadmapScreen && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 px-1 text-xs text-[#5A6D78]">
                      <span>
                        Estación {session.currentStepIndex + 1} de {session.steps.length} ·{' '}
                        <strong className="text-[#23333D]">{activeProtocol?.title}</strong>
                      </span>

                      <button
                        type="button"
                        onClick={() => setShowRoadmapScreen(true)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#DFD8CA] px-3 py-1 text-xs font-medium text-[#23333D] hover:bg-[#F2ECE2] transition-colors cursor-pointer"
                      >
                        <span>Ver mi recorrido</span>
                      </button>
                    </div>

                    <GuidedExerciseRunner
                      exerciseKey={currentStep.exerciseKey}
                      stationTitle={currentStep.stationTitle}
                      onCompleteExercise={openReassessment}
                      onStopOrFinishEarly={finishEarly}
                    />
                  </div>
                )}

              {/* Pantalla dedicada de reevaluación tras el ejercicio */}
              {!isZeroInitialZeroCurrent &&
                session.phase === 'post-step-reassessment' &&
                !showRoadmapScreen &&
                session.initialScore !== null &&
                session.currentScore !== null && (
                  <PostStepReassessment
                    initialScore={session.initialScore}
                    currentScore={session.currentScore}
                    latestMeasurement={latestMeasurement}
                    decision={session.lastDecision}
                    hasMoreSteps={hasMoreSteps}
                    onSubmitScore={submitReassessment}
                    onChooseAlternative={chooseAlternative}
                    onContinueNextStep={goNextStep}
                    onFinishSession={finishEarly}
                  />
                )}

              {/* Pantalla dedicada de cierre y resumen */}
              {session.phase === 'completed' && (
                <SessionSummary
                  summary={summary}
                  measurements={session.measurements}
                  onStartNewAssessment={handleResetAll}
                  onReturnHome={handleResetAll}
                />
              )}
            </div>
          )}
        </main>
      </div>
    </MotionConfig>
  )
}

export default App