export type AnxietyScore = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10

export type AnxietyBandId = 'very-low' | 'mild' | 'moderate' | 'high'

export type ProtocolId =
  | 'protocol-0-2'
  | 'protocol-3-4'
  | 'protocol-5-7'
  | 'protocol-8-10'

export type ExerciseKey =
  | 'grounding-sensory'
  | 'cognitive-unhooking'
  | 'cognitive-restructuring'
  | 'progressive-muscle-relaxation'
  | 'regulated-breathing'
  | 'hydration-breath'
  | 'self-compassion'
  | 'environment-orientation'
  | 'gentle-grounding'
  | 'reassuring-guidance'
  | 'non-breathing-relaxation'
  | 'mindful-attention'
  | 'conscious-action'
  | 'support-resources'

export interface AnxietyBandInfo {
  id: AnxietyBandId
  min: number
  max: number
  label: string
  guidance: string
  protocolId: ProtocolId
  protocolTitle: string
  badgeBgClass: string
  badgeTextClass: string
  accentHex: string
}

export interface InitialAssessmentResult {
  score: AnxietyScore
  band: AnxietyBandInfo
  protocolId: ProtocolId
  recordedAt: string
}

export interface ProtocolStepDefinition {
  id: string
  exerciseKey: ExerciseKey
  stationTitle: string
  shortLabel: string
  estimatedMinutes: number
  optional?: boolean
  isReassessmentOnly?: boolean
  isSupportStep?: boolean
}

export interface ProtocolDefinition {
  id: ProtocolId
  title: string
  objective: string
  minScore: number
  maxScore: number
  allowEarlyFinish: boolean
  steps: ProtocolStepDefinition[]
}

export interface AnxietyMeasurement {
  stepId: string
  stepTitle: string
  score: AnxietyScore
  previousScore: AnxietyScore
  deltaFromPrevious: number
  deltaFromInitial: number
  recordedAt: string
}

export type TrendCategory =
  | 'decreased-2-or-more'
  | 'decreased-1'
  | 'unchanged'
  | 'increased'

export type EngineActionType =
  | 'continue-or-finish-voluntarily'
  | 'continue-next-step'
  | 'offer-alternative-technique'
  | 'stop-and-offer-low-stimulation-or-support'
  | 'complete-session'

export interface RecommendationDecision {
  trend: TrendCategory
  action: EngineActionType
  message: string
  subMessage: string
  suggestedExerciseKey?: ExerciseKey
  canFinishEarly: boolean
  shouldStopCurrentStep: boolean
  showSupportResources: boolean
}

export type SessionPhase =
  | 'assessment'
  | 'active-step'
  | 'post-step-reassessment'
  | 'completed'

export interface CalmSessionState {
  phase: SessionPhase
  initialScore: AnxietyScore | null
  currentScore: AnxietyScore | null
  activeProtocolId: ProtocolId | null
  steps: ProtocolStepDefinition[]
  currentStepIndex: number
  completedStepIds: string[]
  skippedStepIds: string[]
  usedExerciseKeys: ExerciseKey[]
  measurements: AnxietyMeasurement[]
  lastDecision: RecommendationDecision | null
  startedAt: string | null
  finishedAt: string | null
}