import { MotionConfig } from 'motion/react'
import { Header } from './components/layout/Header'
import { LandingPage } from './pages/LandingPage'
import { RoadmapTimeline } from './components/roadmap/RoadmapTimeline'
import { GuidedExerciseRunner } from './components/exercises/GuidedExerciseRunner'
import { PostStepReassessment } from './components/assessment/PostStepReassessment'
import { SessionSummary } from './components/session/SessionSummary'
import { useCalmProtocol } from './hooks/useCalmProtocol'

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
            <LandingPage onStartJourney={(res) => startWithScore(res.score)} />
          ) : (
            <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center gap-6 px-4 py-7 sm:px-6 sm:py-10">
              {activeProtocol && session.phase !== 'completed' && (
                <RoadmapTimeline
                  steps={session.steps}
                  currentStepIndex={session.currentStepIndex}
                  completedStepIds={session.completedStepIds}
                  skippedStepIds={session.skippedStepIds}
                  protocolTitle={activeProtocol.title}
                  protocolObjective={activeProtocol.objective}
                  onSelectStepIndex={selectStation}
                />
              )}

              {session.phase === 'active-step' && currentStep && (
                <GuidedExerciseRunner
                  exerciseKey={currentStep.exerciseKey}
                  stationTitle={currentStep.stationTitle}
                  onCompleteExercise={openReassessment}
                  onStopOrFinishEarly={finishEarly}
                />
              )}

              {session.phase === 'post-step-reassessment' &&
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

              {session.phase === 'completed' && (
                <SessionSummary
                  summary={summary}
                  measurements={session.measurements}
                  onStartNewAssessment={resetSession}
                  onReturnHome={resetSession}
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