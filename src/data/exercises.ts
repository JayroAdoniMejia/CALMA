import type { ExerciseKey } from '../types/anxiety'
import { SCIENTIFIC_REFERENCES, type ScientificReference } from './references'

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
  title: 'Reestructuración cognitiva',
  objective:
    'Examinar interpretaciones preocupantes y construir una perspectiva equilibrada.',
  briefExplanation:
    'Revisar con calma un pensamiento preocupante paso a paso. Escribir tus notas es totalmente opcional y permanece solo en tu memoria local durante esta sesión.',
  estimatedDurationLabel: 'Duración aproximada: 3–4 minutos',
  narration:
    'Vamos a examinar ese pensamiento con tranquilidad. No se trata de juzgarte, sino de comprender mejor lo que está pasando.',
  restructuringExample: {
    initialThought: 'Todo va a salir mal y no podré manejarlo.',
    evidenceNote:
      'Estar preocupado o sentir presión no demuestra por sí solo que el desenlace esté decidido.',
    otherPossibilitiesNote:
      'Pueden surgir retos manejables, cambios graduales o apoyos que aún no he considerado.',
    balancedThought:
      'No sé exactamente qué sucederá. Puede que encuentre dificultades, pero puedo ocuparme de una cosa a la vez y buscar ayuda cuando la necesite.',
  },
  steps: [
    {
      stepNumber: 1,
      title: 'Identificar el pensamiento',
      instruction:
        'Identifica el pensamiento que está generando malestar ahora mismo (por ejemplo: «Todo va a salir mal y no podré manejarlo»).',
      visualCue: 'Enfocamos la tarjeta del pensamiento inicial con calma.',
      cueTarget: 'thought-identify',
    },
    {
      stepNumber: 2,
      title: 'Examinar qué hechos existen',
      instruction:
        'Examina qué hechos existen de forma objetiva, separando datos observables de suposiciones o miedos.',
      visualCue: 'Transformamos la mirada hacia las evidencias concretas.',
      cueTarget: 'thought-evidence',
    },
    {
      stepNumber: 3,
      title: 'Considerar otras posibilidades',
      instruction:
        'Considera otras posibilidades realistas sobre cómo puede desarrollarse la situación.',
      visualCue: 'Abrimos espacio a otras perspectivas posibles.',
      cueTarget: 'thought-alternatives',
    },
    {
      stepNumber: 4,
      title: 'Construir una interpretación equilibrada',
      instruction:
        'Construye una interpretación equilibrada y realista que reconozca tus recursos y límites actuales.',
      visualCue: 'Consolidamos una perspectiva equilibrada y serena.',
      cueTarget: 'thought-balanced',
    },
  ],
  closingMessage:
    'Construir una mirada más equilibrada no exige forzar un optimismo rígido, sino ampliar lo que puedes ver.',
  limitationsNote:
    'Técnica de autoayuda inspirada en principios cognitivo-conductuales. No reemplaza la terapia psicológica ni una evaluación clínica.',
  references: [
    SCIENTIFIC_REFERENCES.papolaEtAl2024,
    SCIENTIFIC_REFERENCES.chinEtAl2024,
    SCIENTIFIC_REFERENCES.whoSelfHelp2026,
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
      title: 'Reestructuración cognitiva',
      objective: 'Examinar interpretaciones preocupantes y construir una perspectiva equilibrada.',
      duration: 'Duración aproximada: 3–4 minutos',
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