import { useState } from 'react'
import { MotionConfig } from 'motion/react'
import { ArrowRight, Map } from 'lucide-react'
import { Header } from './components/layout/Header'
import { LandingPage } from './pages/LandingPage'
import { RoadmapTimeline } from './components/roadmap/RoadmapTimeline'
import { GuidedExerciseRunner } from './components/exercises/GuidedExerciseRunner'
import { PostStepReassessment } from './components/assessment/PostStepReassessment'
import { SessionSummary } from './components/session/SessionSummary'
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

  // Vista separada: muestra primero solo el recorrido adaptado antes de entrar al ejercicio
  const [showRoadmapScreen, setShowRoadmapScreen] = useState(false)

  const handleStartFromLanding = (score: AnxietyScore) => {
    startWithScore(score)
    setShowRoadmapScreen(true)
  }

  const handleResetAll = () => {
    setShowRoadmapScreen(false)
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
              {/* Pantalla dedicada de recorrido adaptado (antes de entrar al ejercicio) */}
              {activeProtocol &&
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
              {session.phase === 'active-step' &&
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
              {session.phase === 'post-step-reassessment' &&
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