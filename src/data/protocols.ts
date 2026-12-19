import type {
  AnxietyBandInfo,
  AnxietyScore,
  ProtocolDefinition,
  ProtocolId,
} from '../types/anxiety'

export const ANXIETY_BANDS: AnxietyBandInfo[] = [
  {
    id: 'very-low',
    min: 0,
    max: 2,
    label: 'Ansiedad muy baja',
    guidance:
      'Valoración subjetiva baja. Puedes explorar herramientas suaves o finalizar cuando lo desees.',
    protocolId: 'protocol-0-2',
    protocolTitle: 'Mantener el equilibrio',
    badgeBgClass: 'bg-[#E6EFEA]',
    badgeTextClass: 'text-[#2D4A40]',
    accentHex: '#87A89A',
  },
  {
    id: 'mild',
    min: 3,
    max: 4,
    label: 'Ansiedad leve',
    guidance:
      'Valoración subjetiva leve. Enfocaremos la atención en el presente y en ordenar pensamientos.',
    protocolId: 'protocol-3-4',
    protocolTitle: 'Ansiedad leve',
    badgeBgClass: 'bg-[#DCEAF2]',
    badgeTextClass: 'text-[#264252]',
    accentHex: '#647D8C',
  },
  {
    id: 'moderate',
    min: 5,
    max: 7,
    label: 'Ansiedad moderada',
    guidance:
      'Valoración subjetiva moderada. Seguiremos un recorrido guiado paso a paso para regular la tensión.',
    protocolId: 'protocol-5-7',
    protocolTitle: 'Ansiedad moderada',
    badgeBgClass: 'bg-[#ECEAF6]',
    badgeTextClass: 'text-[#3B3659]',
    accentHex: '#9D96C7',
  },
  {
    id: 'high',
    min: 8,
    max: 10,
    label: 'Ansiedad elevada',
    guidance:
      'Valoración subjetiva elevada. Usaremos pasos sencillos, breves y de baja exigencia a tu ritmo.',
    protocolId: 'protocol-8-10',
    protocolTitle: 'Ansiedad elevada',
    badgeBgClass: 'bg-[#F2ECE2]',
    badgeTextClass: 'text-[#4C4235]',
    accentHex: '#B39B7D',
  },
]

export const PROTOCOLS: Record<ProtocolId, ProtocolDefinition> = {
  'protocol-0-2': {
    id: 'protocol-0-2',
    title: 'Mantener el equilibrio',
    objective:
      'Proporcionar herramientas opcionales de bienestar sin obligar a completar todo el recorrido.',
    minScore: 0,
    maxScore: 2,
    allowEarlyFinish: true,
    steps: [
      {
        id: 'p02-1',
        exerciseKey: 'grounding-sensory',
        stationTitle: 'Grounding opcional',
        shortLabel: 'Grounding opcional',
        estimatedMinutes: 2,
        optional: true,
      },
      {
        id: 'p02-2',
        exerciseKey: 'mindful-attention',
        stationTitle: 'Atención plena',
        shortLabel: 'Atención plena',
        estimatedMinutes: 2,
        optional: true,
      },
      {
        id: 'p02-3',
        exerciseKey: 'conscious-action',
        stationTitle: 'Acción consciente',
        shortLabel: 'Acción consciente',
        estimatedMinutes: 2,
        optional: true,
      },
    ],
  },
  'protocol-3-4': {
    id: 'protocol-3-4',
    title: 'Ansiedad leve',
    objective: 'Recuperar la atención y gestionar las preocupaciones.',
    minScore: 3,
    maxScore: 4,
    allowEarlyFinish: true,
    steps: [
      {
        id: 'p34-1',
        exerciseKey: 'grounding-sensory',
        stationTitle: 'Regresa al presente',
        shortLabel: 'Grounding sensorial',
        estimatedMinutes: 2,
      },
      {
        id: 'p34-2',
        exerciseKey: 'cognitive-unhooking',
        stationTitle: 'Observa tus pensamientos',
        shortLabel: 'Desenganche cognitivo',
        estimatedMinutes: 2,
      },
      {
        id: 'p34-3',
        exerciseKey: 'conscious-action',
        stationTitle: 'Acción pequeña y consciente',
        shortLabel: 'Acción consciente',
        estimatedMinutes: 2,
      },
    ],
  },
  'protocol-5-7': {
    id: 'protocol-5-7',
    title: 'Ansiedad moderada',
    objective:
      'Facilitar la regulación emocional y recuperar una sensación de control.',
    minScore: 5,
    maxScore: 7,
    allowEarlyFinish: true,
    steps: [
      {
        id: 'p57-1',
        exerciseKey: 'grounding-sensory',
        stationTitle: 'Regresa al presente',
        shortLabel: 'Grounding sensorial',
        estimatedMinutes: 2,
      },
      {
        id: 'p57-2',
        exerciseKey: 'cognitive-unhooking',
        stationTitle: 'Observa tus pensamientos',
        shortLabel: 'Desenganche cognitivo',
        estimatedMinutes: 2,
      },
      {
        id: 'p57-3',
        exerciseKey: 'cognitive-restructuring',
        stationTitle: 'Encuentra tu siguiente paso',
        shortLabel: 'Encuentra tu siguiente paso',
        estimatedMinutes: 4,
      },
      {
        id: 'p57-4',
        exerciseKey: 'progressive-muscle-relaxation',
        stationTitle: 'Relaja tu cuerpo',
        shortLabel: 'Relajación muscular opcional',
        estimatedMinutes: 4,
        optional: true,
      },
      {
        id: 'p57-4b',
        exerciseKey: 'hydration-breath',
        stationTitle: 'Agua y respiración suave',
        shortLabel: 'Agua y respiración',
        estimatedMinutes: 2,
        optional: true,
      },
      {
        id: 'p57-5',
        exerciseKey: 'self-compassion',
        stationTitle: 'Recupera el equilibrio',
        shortLabel: 'Autocompasión y cierre',
        estimatedMinutes: 2,
      },
    ],
  },
  'protocol-8-10': {
    id: 'protocol-8-10',
    title: 'Ansiedad elevada',
    objective:
      'Ofrecer una experiencia sencilla, poco exigente y de baja estimulación.',
    minScore: 8,
    maxScore: 10,
    allowEarlyFinish: true,
    steps: [
      {
        id: 'p810-1',
        exerciseKey: 'environment-orientation',
        stationTitle: 'Orientación al entorno',
        shortLabel: 'Orientación al entorno',
        estimatedMinutes: 2,
      },
      {
        id: 'p810-2',
        exerciseKey: 'gentle-grounding',
        stationTitle: 'Grounding suave',
        shortLabel: 'Grounding suave',
        estimatedMinutes: 2,
      },
      {
        id: 'p810-3',
        exerciseKey: 'reassuring-guidance',
        stationTitle: 'Instrucciones tranquilizadoras',
        shortLabel: 'Instrucciones tranquilizadoras',
        estimatedMinutes: 2,
      },
      {
        id: 'p810-4',
        exerciseKey: 'non-breathing-relaxation',
        stationTitle: 'Relajación sin respiración forzada',
        shortLabel: 'Relajación suave',
        estimatedMinutes: 2,
      },
      {
        id: 'p810-4b',
        exerciseKey: 'hydration-breath',
        stationTitle: 'Agua y temperatura suave',
        shortLabel: 'Agua y pausa',
        estimatedMinutes: 2,
        optional: true,
      },
      {
        id: 'p810-5',
        exerciseKey: 'support-resources',
        stationTitle: 'Recursos de apoyo',
        shortLabel: 'Recursos de apoyo',
        estimatedMinutes: 1,
        optional: true,
        isSupportStep: true,
      },
      {
        id: 'p810-6',
        exerciseKey: 'self-compassion',
        stationTitle: 'Cierre amable y red de apoyo',
        shortLabel: 'Cierre amable',
        estimatedMinutes: 1,
        optional: true,
      },
    ],
  },
}

export function getAnxietyBand(score: number): AnxietyBandInfo {
  const clamped = Math.max(0, Math.min(10, Math.round(score)))
  return (
    ANXIETY_BANDS.find((band) => clamped >= band.min && clamped <= band.max) ??
    ANXIETY_BANDS[1]
  )
}

export function getInitialProtocolId(score: AnxietyScore): ProtocolId {
  return getAnxietyBand(score).protocolId
}

export function getProtocolById(protocolId: ProtocolId): ProtocolDefinition {
  return PROTOCOLS[protocolId]
}