import type { ExerciseKey } from '../types/anxiety'
import { SCIENTIFIC_REFERENCES, type ScientificReference } from './references'

export type ControlChoiceKey = 'can-act' | 'part-only' | 'not-in-my-hands'

export interface ExerciseChoiceOption {
  key: ControlChoiceKey
  label: string
}

export interface ExerciseStepInstruction {
  stepNumber: number
  title: string
  instruction: string
  visualCue: string
  cueTarget:
    | 'posture'
    | 'sight'
    | 'sound'
    | 'touch'
    | 'presence'
    | 'clouds'
    | 'thought-identify'
    | 'thought-evidence'
    | 'thought-alternatives'
    | 'thought-balanced'
    | 'shoulders-neck'
    | 'face-jaw'
    | 'arms-hands'
    | 'legs-feet'
    | 'full-release'
    | 'breath-inhale'
    | 'breath-exhale'
    | 'breath-natural'
    | 'compassion-notice'
    | 'compassion-humanity'
    | 'compassion-kindness'
  options?: string[]
  choiceButtons?: ExerciseChoiceOption[]
  allowsCustomText?: boolean
  customTextPlaceholder?: string
  stepClosingNote?: string
}

export interface RestructuringExample {
  initialThought: string
  evidenceNote: string
  otherPossibilitiesNote: string
  balancedThought: string
}

export interface GuidedExerciseDefinition {
  key: ExerciseKey
  title: string
  objective: string
  briefExplanation: string
  estimatedDurationLabel: string
  narration: string
  comfortNotice?: string
  steps: ExerciseStepInstruction[]
  restructuringExample?: RestructuringExample
  closingMessage: string
  limitationsNote: string
  references: ScientificReference[]
}

export const NEXT_STEP_TITLE = 'Encuentra tu siguiente paso'

export const NEXT_STEP_OBJECTIVE =
  'Elige lo que más se parezca a tu momento, mira qué está en tus manos y llévate una frase y un paso.'

export const NEXT_STEP_CLOSING_MESSAGE =
  'Llevas contigo una frase y un paso. Eso ya es avanzar.'

export const NEXT_STEP_OPTIONS_STEP_1 = [
  'Me preocupa lo que viene',
  'Siento que no doy abasto',
  'Algo ya pasó y me pesa',
  'No sé bien qué es',
] as const

export const NEXT_STEP_CHOICES_STEP_2: ExerciseChoiceOption[] = [
  { key: 'can-act', label: 'Puedo hacer algo' },
  { key: 'part-only', label: 'Solo una parte' },
  { key: 'not-in-my-hands', label: 'No depende de mí' },
]

export const NEXT_STEP_OPTIONS_STEP_3A = [
  'Escribir a alguien de confianza',
  'Anotar lo que sigue',
  'Descansar un poco primero',
  'Pedir ayuda con una parte',
] as const

export const NEXT_STEP_OPTIONS_STEP_3B = [
  'Descansar',
  'Hablar con alguien',
  'Hacer algo que me haga bien',
  'Salir un momento a respirar aire',
] as const

export const NEXT_STEP_OPTIONS_STEP_4 = [
  'Alguien me apoyó',
  'Fui paso a paso',
  'Me di tiempo',
  'Pedí ayuda',
] as const

export const NEXT_STEP_OPTIONS_STEP_5 = [
  'Es difícil, y puedo dar un paso a la vez.',
  'No tengo que resolverlo hoy.',
  'No estoy sola; puedo pedir ayuda.',
  'Ya he salido adelante antes, y puedo apoyarme en eso.',
] as const

export function getNextStepBranchSteps(
  choice: ControlChoiceKey = 'part-only',
): ExerciseStepInstruction[] {
  const isNotInHands = choice === 'not-in-my-hands'

  const step3: ExerciseStepInstruction = isNotInHands
    ? {
        stepNumber: 3,
        title: 'Cómo acompañarte hoy',
        instruction:
          'Elige un gesto para esta noche y pulsa Siguiente.',
        visualCue: 'Selección rápida para acompañarte.',
        cueTarget: 'thought-alternatives',
        options: [...NEXT_STEP_OPTIONS_STEP_3B],
        allowsCustomText: false,
      }
    : {
        stepNumber: 3,
        title: 'Un paso pequeño',
        instruction:
          'Elige un paso breve (10 min o menos) y pulsa Siguiente.',
        visualCue: 'Selección rápida y alcanzable.',
        cueTarget: 'thought-alternatives',
        options: [...NEXT_STEP_OPTIONS_STEP_3A],
        allowsCustomText: false,
      }

  return [
    {
      stepNumber: 1,
      title: 'Ponle nombre a lo que pesa',
      instruction:
        'Toca lo que más se parezca a lo que sientes ahora o pasa directo.',
      visualCue: 'Elige una opción con un toque.',
      cueTarget: 'thought-identify',
      options: [...NEXT_STEP_OPTIONS_STEP_1],
      allowsCustomText: false,
    },
    {
      stepNumber: 2,
      title: '¿Cuánto depende de ti?',
      instruction: 'Elige una opción y avanza al siguiente paso.',
      visualCue: 'Elige cómo sientes hoy este tema.',
      cueTarget: 'thought-evidence',
      choiceButtons: NEXT_STEP_CHOICES_STEP_2,
    },
    step3,
    {
      stepNumber: 4,
      title: 'Lo que ya has logrado',
      instruction:
        'Elige algo que ya te haya ayudado antes (opcional).',
      visualCue: 'Un apoyo conocido.',
      cueTarget: 'compassion-humanity',
      options: [...NEXT_STEP_OPTIONS_STEP_4],
      allowsCustomText: false,
    },
    {
      stepNumber: 5,
      title: 'Tu frase de apoyo',
      instruction: 'Elige una frase y pulsa Terminé para cerrar.',
      visualCue: 'Cierre breve de sesión.',
      cueTarget: 'thought-balanced',
      options: [...NEXT_STEP_OPTIONS_STEP_5],
      allowsCustomText: false,
      stepClosingNote: NEXT_STEP_CLOSING_MESSAGE,
    },
  ]
}

const GROUNDING_SENSORY_EXERCISE: GuidedExerciseDefinition = {
  key: 'grounding-sensory',
  title: 'Grounding sensorial',
  objective: 'Ayudar a dirigir la atención hacia el entorno presente.',
  briefExplanation:
    'Una pausa breve para notar lo que te rodea y las sensaciones físicas inmediatas sin exigirte resolver nada en este instante.',
  estimatedDurationLabel: 'Duración aproximada: 2 minutos',
  narration:
    'Vamos a hacer una pequeña pausa. No necesitas resolver nada ahora mismo.',
  steps: [
    {
      stepNumber: 1,
      title: 'Postura y entorno',
      instruction: 'Busca una postura cómoda y observa dónde te encuentras.',
      visualCue: 'Observa el espacio tranquilo a tu alrededor y acomoda tu postura.',
      cueTarget: 'posture',
    },
    {
      stepNumber: 2,
      title: 'Cinco cosas que puedes ver',
      instruction:
        'Identifica cinco cosas que puedas ver. Observa sus colores, formas y detalles.',
      visualCue: 'Nota colores, contornos y detalles visibles sin forzar la mirada.',
      cueTarget: 'sight',
    },
    {
      stepNumber: 3,
      title: 'Tres sonidos cercanos',
      instruction: 'Reconoce tres sonidos que puedas escuchar.',
      visualCue: 'Percibe los sonidos presentes en el entorno tal como llegan.',
      cueTarget: 'sound',
    },
    {
      stepNumber: 4,
      title: 'Dos sensaciones físicas',
      instruction:
        'Identifica dos sensaciones físicas, como tus pies tocando el suelo o tus manos descansando.',
      visualCue: 'Siente el apoyo del suelo o el contacto suave de tus manos.',
      cueTarget: 'touch',
    },
    {
      stepNumber: 5,
      title: 'Aquí y ahora',
      instruction: 'Observa el lugar donde estás. Reconoce que estás aquí, en este momento.',
      visualCue: 'Reconoce tu presencia tranquila en este momento.',
      cueTarget: 'presence',
    },
  ],
  closingMessage:
    'Has completado esta pausa de atención al presente. Recuerda que puedes avanzar a tu ritmo.',
  limitationsNote:
    'Esta secuencia es una herramienta de autoayuda inspirada en principios de atención al momento presente y no constituye una intervención clínica validada de forma aislada ni un tratamiento médico.',
  references: [
    SCIENTIFIC_REFERENCES.whoDoingWhatMatters2020,
    SCIENTIFIC_REFERENCES.whoSelfHelp2026,
    SCIENTIFIC_REFERENCES.chinEtAl2024,
  ],
}

const COGNITIVE_UNHOOKING_EXERCISE: GuidedExerciseDefinition = {
  key: 'cognitive-unhooking',
  title: 'Desenganche cognitivo',
  objective: 'Observar los pensamientos sin asumir automáticamente que son hechos.',
  briefExplanation:
    'Practicar tomar distancia de un pensamiento difícil para notarlo como un evento mental pasajero, sin luchar contra él ni tener que actuar de inmediato.',
  estimatedDurationLabel: 'Duración aproximada: 2 minutos',
  narration:
    'Ahora vamos a prestar atención a los pensamientos que están apareciendo. No necesitas eliminarlos ni luchar contra ellos.',
  steps: [
    {
      stepNumber: 1,
      title: 'Notar los pensamientos',
      instruction:
        'Ahora vamos a prestar atención a los pensamientos que están apareciendo. No necesitas eliminarlos ni luchar contra ellos.',
      visualCue: 'Observa cómo aparecen las nubes sin intentar borrarlas ni empujarlas.',
      cueTarget: 'clouds',
    },
    {
      stepNumber: 2,
      title: 'Reconocer qué estás pensando',
      instruction: 'Reconoce qué estás pensando.',
      visualCue: 'Identifica el pensamiento presente con calma y sin juzgarte.',
      cueTarget: 'clouds',
    },
    {
      stepNumber: 3,
      title: 'Nombrar el pensamiento como tal',
      instruction:
        'En lugar de decir: «esto va a salir mal», intenta decir: «estoy teniendo el pensamiento de que esto va a salir mal».',
      visualCue: 'Separa la etiqueta mental de la realidad inmediata mientras las nubes pasan.',
      cueTarget: 'clouds',
    },
    {
      stepNumber: 4,
      title: 'Observar sin actuar de inmediato',
      instruction:
        'Puedes reconocer ese pensamiento sin tener que actuar inmediatamente.',
      visualCue: 'Permite que el pensamiento ocupe un espacio menor mientras sigues aquí.',
      cueTarget: 'presence',
    },
  ],
  closingMessage:
    'Notar un pensamiento como un pensamiento abre espacio para elegir con más calma tu siguiente paso.',
  limitationsNote:
    'Ejercicio de autoayuda basado en principios de defusión/desenganche cognitivo y atención plena. No sustituye acompañamiento psicológico profesional.',
  references: [
    SCIENTIFIC_REFERENCES.whoDoingWhatMatters2020,
    SCIENTIFIC_REFERENCES.whoSelfHelp2026,
    SCIENTIFIC_REFERENCES.chinEtAl2024,
    SCIENTIFIC_REFERENCES.papolaEtAl2024,
  ],
}

const COGNITIVE_RESTRUCTURING_EXERCISE: GuidedExerciseDefinition = {
  key: 'cognitive-restructuring',
  title: NEXT_STEP_TITLE,
  objective: NEXT_STEP_OBJECTIVE,
  briefExplanation:
    'Un recorrido rápido y sin escritura obligatoria para elegir lo que pesa, ver qué está en tus manos y llevarte una frase y un paso. Todo queda solo en esta sesión.',
  estimatedDurationLabel: 'Duración aproximada: 3–4 minutos',
  narration:
    'Tiene sentido que esto te pese. Vamos paso a paso, sin exigencias y a tu ritmo.',
  steps: getNextStepBranchSteps('part-only'),
  closingMessage: NEXT_STEP_CLOSING_MESSAGE,
  limitationsNote:
    'Adaptación de diseño inspirada en principios de TCC y aceptación (Papola et al., 2024; Chin et al., 2024; OMS, 2020). Pendiente de contrastar con las fuentes. No sustituye atención médica ni psicológica.',
  references: [
    SCIENTIFIC_REFERENCES.papolaEtAl2024,
    SCIENTIFIC_REFERENCES.chinEtAl2024,
    SCIENTIFIC_REFERENCES.whoDoingWhatMatters2020,
    SCIENTIFIC_REFERENCES.niceCg113,
  ],
}

const PROGRESSIVE_MUSCLE_RELAXATION_EXERCISE: GuidedExerciseDefinition = {
  key: 'progressive-muscle-relaxation',
  title: 'Relajación muscular progresiva',
  objective: 'Reconocer y reducir la tensión corporal de forma suave.',
  briefExplanation:
    'Alternamos breves momentos de tensión muy suave con fases de liberación para notar el contraste entre tensión y descanso corporal.',
  estimatedDurationLabel: 'Duración aproximada: 3–5 minutos',
  narration:
    'Recorreremos algunas zonas del cuerpo con suavidad. Solo necesitas una tensión ligera y cómoda; nunca fuerces ni causes dolor.',
  comfortNotice:
    'Aviso de seguridad y comodidad: no tenses en exceso ni causes dolor o molestia. Si alguna zona duele o resulta incómoda, omítela y pasa directamente a soltar.',
  steps: [
    {
      stepNumber: 1,
      title: 'Hombros y cuello',
      instruction:
        'Eleva suavemente los hombros hacia las orejas durante unos segundos —sin forzar ni causar dolor— y luego suéltalos dejando que caigan.',
      visualCue: 'Tensión muy ligera y luego suelta los hombros con suavidad.',
      cueTarget: 'shoulders-neck',
    },
    {
      stepNumber: 2,
      title: 'Rostro y mandíbula',
      instruction:
        'Frunce con suavidad la frente o aprieta apenas los labios sin forzar, y después afloja la mandíbula y los rasgos faciales.',
      visualCue: 'Suaviza la frente, los párpados y la mandíbula al soltar.',
      cueTarget: 'face-jaw',
    },
    {
      stepNumber: 3,
      title: 'Brazos y manos',
      instruction:
        'Cierra los puños de manera suave o tensa ligeramente los antebrazos sin rigidez excesiva, y luego ábrelos y déjalos descansar.',
      visualCue: 'Libera la tensión de manos y antebrazos dejando que descansen.',
      cueTarget: 'arms-hands',
    },
    {
      stepNumber: 4,
      title: 'Piernas y pies',
      instruction:
        'Presiona suavemente los pies contra el suelo o activa apenas los muslos sin molestar, y luego suelta el peso hacia el apoyo.',
      visualCue: 'Siente el apoyo estable de piernas y pies al liberar la tensión.',
      cueTarget: 'legs-feet',
    },
    {
      stepNumber: 5,
      title: 'Liberación general',
      instruction:
        'Permanece unos instantes notando cómo se siente el cuerpo al soltar y descansar.',
      visualCue: 'Acompaña la sensación de descarga suave en todo el cuerpo.',
      cueTarget: 'full-release',
    },
  ],
  closingMessage:
    'Soltar aunque sea un poco de tensión física puede dar un respiro al cuerpo en este momento.',
  limitationsNote:
    'Herramienta de relajación corporal de autoayuda. Si presentas lesiones musculares, dolor agudo o condiciones médicas, consulta con un profesional antes de realizar tensiones musculares.',
  references: [
    SCIENTIFIC_REFERENCES.khirEtAl2024,
    SCIENTIFIC_REFERENCES.chinEtAl2024,
    SCIENTIFIC_REFERENCES.whoDoingWhatMatters2020,
    SCIENTIFIC_REFERENCES.niceCg113,
  ],
}

const REGULATED_BREATHING_EXERCISE: GuidedExerciseDefinition = {
  key: 'regulated-breathing',
  title: 'Respiración regulada',
  objective: 'Facilitar una respiración cómoda y tranquila.',
  briefExplanation:
    'Acompañamos la respiración con un ritmo suave y adaptable, sin forzar inhalaciones profundas ni sostener el aire si no resulta cómodo.',
  estimatedDurationLabel: 'Duración aproximada: 3–5 minutos',
  narration:
    'Acompaña tu respiración con calma, sin forzarla. Puedes adaptar el ritmo a lo que te resulte cómodo en cada momento.',
  comfortNotice:
    'Aviso de comodidad: nunca fuerces respiraciones profundas ni prolongadas. Si sientes mareo, falta de aire o incomodidad, detén el ejercicio o vuelve a tu respiración natural de inmediato.',
  steps: [
    {
      stepNumber: 1,
      title: 'Notar el ritmo actual',
      instruction:
        'Observa cómo estás respirando ahora mismo, sin intentar cambiarlo ni forzarlo de inmediato.',
      visualCue: 'Permanece con la forma orgánica de tu respiración actual.',
      cueTarget: 'breath-natural',
    },
    {
      stepNumber: 2,
      title: 'Inhalación suave y cómoda',
      instruction:
        'Si te resulta cómodo, inhala de manera tranquila y natural (como referencia suave, alrededor de 3 a 4 segundos, sin forzar).',
      visualCue: 'Expansión suave y pausada del círculo central.',
      cueTarget: 'breath-inhale',
    },
    {
      stepNumber: 3,
      title: 'Exhalación tranquila',
      instruction:
        'Exhala despacio y sin esfuerzo (como referencia suave, alrededor de 4 a 5 segundos o a tu propio ritmo).',
      visualCue: 'Contracción tranquila y gradual al exhalar.',
      cueTarget: 'breath-exhale',
    },
    {
      stepNumber: 4,
      title: 'Ajuste a tu medida',
      instruction:
        'Ajusta el ritmo a lo que te haga sentir más tranquilo o detén este paso si en algún momento te resulta incómodo.',
      visualCue: 'Ritmo flexible y amable, siempre a tu medida.',
      cueTarget: 'breath-natural',
    },
  ],
  closingMessage:
    'Respirar con suavidad y sin exigencias es suficiente. Puedes detener o continuar cuando lo desees.',
  limitationsNote:
    'Práctica breve de regulación suave. En personas con ansiedad elevada, hiperventilación o condiciones respiratorias/cardíacas, las técnicas respiratorias pueden resultar incómodas y deben realizarse con prudencia o bajo orientación profesional.',
  references: [
    SCIENTIFIC_REFERENCES.bentleyEtAl2023,
    SCIENTIFIC_REFERENCES.chinEtAl2024,
    SCIENTIFIC_REFERENCES.whoSelfHelp2026,
    SCIENTIFIC_REFERENCES.niceCg113,
  ],
}

const HYDRATION_BREATH_EXERCISE: GuidedExerciseDefinition = {
  key: 'hydration-breath',
  title: 'Agua y respiración suave',
  objective:
    'Hacer una pausa física breve con sorbos de agua y respiración cómoda.',
  briefExplanation:
    'Combinamos un par de sorbos tranquilos de agua con una respiración sin forzar, para bajar el ritmo antes de pasar a autocompasión.',
  estimatedDurationLabel: 'Duración aproximada: 2 minutos',
  narration:
    'Si tienes agua cerca, toma un sorbo pequeño. Respira a tu ritmo, sin forzar.',
  comfortNotice:
    'Aviso de comodidad: toma sorbos pequeños y respira sin forzar. Si sientes mareo o incomodidad, detente o vuelve a tu ritmo natural.',
  steps: [
    {
      stepNumber: 1,
      title: 'Un sorbo de agua',
      instruction:
        'Si tienes agua a la mano, toma un sorbo pequeño y nota su temperatura al pasar. Si no tienes agua, apoya ambas manos sobre una superficie fresca o tibia.',
      visualCue: 'Pausa sensorial breve y sin prisa.',
      cueTarget: 'touch',
    },
    {
      stepNumber: 2,
      title: 'Exhalación un poco más larga',
      instruction:
        'Inhala de forma natural y exhala despacio, dejando caer un poco el peso de los hombros.',
      visualCue: 'Acompaña el ritmo del círculo central.',
      cueTarget: 'breath-exhale',
    },
    {
      stepNumber: 3,
      title: 'Segundo sorbo y cierre',
      instruction:
        'Haz otro sorbo suave si te apetece y quédate un instante con tu respiración tranquila antes de pasar a autocompasión.',
      visualCue: 'Ritmo suave antes del cierre.',
      cueTarget: 'breath-natural',
    },
  ],
  closingMessage:
    'Esa pequeña pausa de agua y aire ya cuenta. Pasamos a autocompasión a tu ritmo.',
  limitationsNote:
    'Herramienta breve de autorregulación y anclaje sensorial. No sustituye atención médica ni psicológica.',
  references: [
    SCIENTIFIC_REFERENCES.bentleyEtAl2023,
    SCIENTIFIC_REFERENCES.whoSelfHelp2026,
    SCIENTIFIC_REFERENCES.chinEtAl2024,
  ],
}

const SELF_COMPASSION_EXERCISE: GuidedExerciseDefinition = {
  key: 'self-compassion',
  title: 'Autocompasión',
  objective: 'Desarrollar una actitud amable frente a las emociones difíciles.',
  briefExplanation:
    'Acompañar el malestar con calidez y comprensión, sin culpa ni exigencia de sentirte perfecto o feliz de inmediato.',
  estimatedDurationLabel: 'Duración aproximada: 2 minutos',
  narration:
    'No necesitas exigirte sentirte bien de inmediato ni juzgarte por lo que estás sintiendo. Es válido darte un trato amable.',
  steps: [
    {
      stepNumber: 1,
      title: 'Reconocer el momento difícil',
      instruction:
        'Reconoce con honestidad y sin culpa que este momento está resultando difícil o exigente para ti.',
      visualCue: 'Luz cálida y tranquila acompañando lo que estás viviendo.',
      cueTarget: 'compassion-notice',
    },
    {
      stepNumber: 2,
      title: 'Compartir la experiencia humana',
      instruction:
        'Recuerda que sentir ansiedad, duda o cansancio en momentos difíciles es una experiencia humana común; no estás solo en sentirte así.',
      visualCue: 'Cercanía serena y sin juicio.',
      cueTarget: 'compassion-humanity',
    },
    {
      stepNumber: 3,
      title: 'Ofrecerte amabilidad',
      instruction:
        'Dirígete unas palabras amables, como tratarías a alguien a quien aprecias: «Estoy haciendo lo que puedo en este momento y no necesito exigirme perfección».',
      visualCue: 'Acompañamiento suave y respetuoso contigo mismo.',
      cueTarget: 'compassion-kindness',
    },
  ],
  closingMessage:
    'Tratarte con amabilidad es un paso válido y suficiente, sin importar qué tan rápido cambie lo que sientes.',
  limitationsNote:
    'Herramienta de autoayuda inspirada en principios de amabilidad hacia uno mismo y regulación emocional. No sustituye acompañamiento psicológico profesional.',
  references: [
    SCIENTIFIC_REFERENCES.whoDoingWhatMatters2020,
    SCIENTIFIC_REFERENCES.whoSelfHelp2026,
    SCIENTIFIC_REFERENCES.chinEtAl2024,
    SCIENTIFIC_REFERENCES.niceCg113,
  ],
}

export function getExerciseDefinition(key: ExerciseKey): GuidedExerciseDefinition {
  if (key === 'grounding-sensory') {
    return GROUNDING_SENSORY_EXERCISE
  }
  if (key === 'cognitive-unhooking') {
    return COGNITIVE_UNHOOKING_EXERCISE
  }
  if (key === 'cognitive-restructuring') {
    return COGNITIVE_RESTRUCTURING_EXERCISE
  }
  if (key === 'progressive-muscle-relaxation') {
    return PROGRESSIVE_MUSCLE_RELAXATION_EXERCISE
  }
  if (key === 'regulated-breathing') {
    return REGULATED_BREATHING_EXERCISE
  }
  if (key === 'hydration-breath') {
    return HYDRATION_BREATH_EXERCISE
  }
  if (key === 'self-compassion') {
    return SELF_COMPASSION_EXERCISE
  }

  const fallbackTitles: Record<ExerciseKey, { title: string; objective: string; duration: string }> = {
    'grounding-sensory': {
      title: 'Grounding sensorial',
      objective: 'Ayudar a dirigir la atención hacia el entorno presente.',
      duration: 'Duración aproximada: 2 minutos',
    },
    'gentle-grounding': {
      title: 'Grounding suave',
      objective: 'Conectar con puntos de apoyo sencillos y de baja estimulación.',
      duration: 'Duración aproximada: 2 minutos',
    },
    'environment-orientation': {
      title: 'Orientación al entorno',
      objective: 'Ubicar con calma el espacio seguro en el que te encuentras.',
      duration: 'Duración aproximada: 2 minutos',
    },
    'reassuring-guidance': {
      title: 'Instrucciones tranquilizadoras',
      objective: 'Acompañar el momento presente con mensajes breves y sin exigencias.',
      duration: 'Duración aproximada: 2 minutos',
    },
    'mindful-attention': {
      title: 'Atención plena',
      objective: 'Sostener una observación tranquila de lo que ocurre ahora.',
      duration: 'Duración aproximada: 2 minutos',
    },
    'conscious-action': {
      title: 'Acción pequeña y consciente',
      objective: 'Elegir un gesto sencillo y deliberado para el siguiente momento.',
      duration: 'Duración aproximada: 2 minutos',
    },
    'cognitive-unhooking': {
      title: 'Desenganche cognitivo',
      objective: 'Observar los pensamientos sin asumir automáticamente que son hechos.',
      duration: 'Duración aproximada: 2 minutos',
    },
    'cognitive-restructuring': {
      title: NEXT_STEP_TITLE,
      objective: NEXT_STEP_OBJECTIVE,
      duration: 'Duración aproximada: 4 minutos',
    },
    'progressive-muscle-relaxation': {
      title: 'Relajación muscular progresiva',
      objective: 'Reconocer y reducir la tensión corporal de forma suave.',
      duration: 'Duración aproximada: 3–5 minutos',
    },
    'regulated-breathing': {
      title: 'Respiración regulada',
      objective: 'Facilitar una respiración cómoda y tranquila.',
      duration: 'Duración aproximada: 3–5 minutos',
    },
    'hydration-breath': {
      title: 'Agua y respiración suave',
      objective:
        'Hacer una pausa física breve con sorbos de agua y respiración cómoda.',
      duration: 'Duración aproximada: 2 minutos',
    },
    'self-compassion': {
      title: 'Autocompasión',
      objective: 'Desarrollar una actitud amable frente a las emociones difíciles.',
      duration: 'Duración aproximada: 2 minutos',
    },
    'non-breathing-relaxation': {
      title: 'Relajación sin respiración forzada',
      objective: 'Soltar tensión corporal y visual sin centrarse en la respiración.',
      duration: 'Duración aproximada: 3 minutos',
    },
    'support-resources': {
      title: 'Recursos de apoyo',
      objective: 'Facilitar opciones de acompañamiento y orientación.',
      duration: 'Duración aproximada: 1 minuto',
    },
  }

  const meta = fallbackTitles[key]
  return {
    key,
    title: meta.title,
    objective: meta.objective,
    briefExplanation:
      'Paso guiado con transiciones pausadas. Su versión especializada completa se habilita en los siguientes pasos de la Fase 6.',
    estimatedDurationLabel: meta.duration,
    narration: 'Vamos a hacer una pequeña pausa. No necesitas resolver nada ahora mismo.',
    steps: [
      {
        stepNumber: 1,
        title: 'Preparación tranquila',
        instruction: 'Busca una postura cómoda y observa dónde te encuentras.',
        visualCue: 'Acomoda tu postura sin prisa.',
        cueTarget: 'posture',
      },
      {
        stepNumber: 2,
        title: 'Enfoque presente',
        instruction: 'Observa el lugar donde estás. Reconoce que estás aquí, en este momento.',
        visualCue: 'Permanece en este instante con suavidad.',
        cueTarget: 'presence',
      },
    ],
    closingMessage: 'Has completado este paso. Avanza cuando te sientas listo.',
    limitationsNote:
      'Herramienta de autoayuda orientativa. No sustituye atención médica ni psicológica.',
    references: [
      SCIENTIFIC_REFERENCES.whoDoingWhatMatters2020,
      SCIENTIFIC_REFERENCES.whoSelfHelp2026,
      SCIENTIFIC_REFERENCES.niceCg113,
    ],
  }
}