import { useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { Header } from './components/layout/Header'
import { LandingPage } from './pages/LandingPage'
import { RoadmapTimeline } from './components/roadmap/RoadmapTimeline'
import { GuidedExerciseRunner } from './components/exercises/GuidedExerciseRunner'
import { PostStepReassessment } from './components/assessment/PostStepReassessment'
import { SessionSummary } from './components/session/SessionSummary'
import { useCalmProtocol } from './hooks/useCalmProtocol'

const FOOTER_COPY =
  'Maqueta funcional · el contenido de los ejercicios es provisional y falta verificarlo con las fuentes científicas · todo ocurre en tu navegador y no se guarda nada.'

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

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [session.phase, session.currentStepIndex, showRoadmapScreen])

  const latestMeasurement =
    session.measurements.length > 0
      ? session.measurements[session.measurements.length - 1]
      : null

  const hasMoreSteps = session.currentStepIndex + 1 < session.steps.length
  const screenKey = `${session.phase}-${showRoadmapScreen ? 'map' : 'main'}-${session.currentStepIndex}`

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-dvh flex flex-col">
        <Header />

        <main className="mx-auto w-full max-w-[720px] flex-1 px-4 py-4">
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
                    startWithScore(res.score)
                    setShowRoadmapScreen(true)
                  }}
                />
              ) : session.phase === 'completed' ? (
                <SessionSummary
                  summary={summary}
                  measurements={session.measurements}
                  onStartNewAssessment={() => {
                    setShowRoadmapScreen(false)
                    resetSession()
                  }}
                  onReturnHome={() => {
                    setShowRoadmapScreen(false)
                    resetSession()
                  }}
                />
              ) : showRoadmapScreen && activeProtocol ? (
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
                      className="rounded-full bg-[var(--acc)] px-[1.4rem] py-[0.8rem] text-[0.95rem] font-bold text-[var(--accI)] cursor-pointer hover:-translate-y-px transition-transform"
                    >
                      Continuar →
                    </button>
                  </div>
                </div>
              ) : session.phase === 'active-step' && currentStep ? (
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
                  onSubmitScore={submitReassessment}
                  onChooseAlternative={() => chooseAlternative('grounding-sensory')}
                  onContinueNextStep={goNextStep}
                  onFinishSession={finishEarly}
                />
              ) : null}
            </motion.div>
          </AnimatePresence>
        </main>

        <footer className="mx-auto w-full max-w-[720px] px-4 py-6 text-center text-[0.82rem] leading-[1.55] text-[var(--mut)]">
          {FOOTER_COPY}
        </footer>
      </div>
    </MotionConfig>
  )
}

export default App