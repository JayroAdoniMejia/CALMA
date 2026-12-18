export interface ScientificReference {
  id: string
  citation: string
  url: string
  notes: string
}

export interface ReferenceEntry {
  id: string
  citation: string
  note?: string
}

export const SCIENTIFIC_REFERENCES: Record<string, ScientificReference> = {
  whoDoingWhatMatters2020: {
    id: 'who-dwm-2020',
    citation:
      'World Health Organization (2020). Doing What Matters in Times of Stress: An Illustrated Guide.',
    url: 'https://www.who.int/publications/i/item/9789240003927',
    notes:
      'Principios de grounding, notar y nombrar, desengancharse de pensamientos difíciles, hacer espacio, amabilidad y atención al momento presente.',
  },
  whoSelfHelp2026: {
    id: 'who-self-help-2026',
    citation:
      'World Health Organization (2026). Psychological Self-Help Interventions.',
    url: 'https://www.who.int/publications/i/item/9789240120785',
    notes:
      'Organización estructurada de intervenciones de autoayuda guiadas y materiales breves accesibles.',
  },
  chinEtAl2024: {
    id: 'chin-2024',
    citation:
      'Chin, M. S., et al. (2024). A systematic review of brief respiratory, embodiment, cognitive, and mindfulness interventions to reduce state anxiety. Frontiers in Psychology. DOI: 10.3389/fpsyg.2024.1412928.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/38933581/',
    notes:
      'Revisión sistemática sobre intervenciones breves; las técnicas cognitivas y corporales muestran resultados favorables, mientras que las respiratorias aisladas muestran resultados variables.',
  },
  khirEtAl2024: {
    id: 'khir-2024',
    citation:
      'Khir, S. M., et al. (2024). Efficacy of Progressive Muscle Relaxation in Adults for Stress, Anxiety, and Depression: A Systematic Review. Psychology Research and Behavior Management. DOI: 10.2147/PRBM.S437277.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/38322293/',
    notes:
      'Evidencia sobre relajación muscular progresiva en adultos y necesidad de adaptar la intensidad a cada persona.',
  },
  papolaEtAl2024: {
    id: 'papola-2024',
    citation:
      'Papola, D., et al. (2024). Psychotherapies for Generalized Anxiety Disorder in Adults: A Systematic Review and Network Meta-Analysis of Randomized Clinical Trials. JAMA Psychiatry. DOI: 10.1001/jamapsychiatry.2023.3971.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/37851421/',
    notes:
      'Marco de referencia sobre enfoques cognitivo-conductuales y psicológicos estructurados.',
  },
  bentleyEtAl2023: {
    id: 'bentley-2023',
    citation:
      'Bentley, T. G. K., et al. (2023). Breathing Practices for Stress and Anxiety Reduction: Conceptual Framework of Implementation Guidelines Based on a Systematic Review of the Published Literature. Brain Sciences. DOI: 10.3390/brainsci13121612.',
    url: 'https://www.mdpi.com/2076-3425/13/12/1612',
    notes:
      'Implementación prudente y suave de prácticas respiratorias sin forzar la respiración.',
  },
  niceCg113: {
    id: 'nice-cg113',
    citation:
      'National Institute for Health and Care Excellence (NICE). Generalised anxiety disorder and panic disorder in adults: management (CG113).',
    url: 'https://www.nice.org.uk/guidance/cg113',
    notes:
      'Directrices clínicas generales de manejo y búsqueda de apoyo profesional cuando corresponda.',
  },
}

export const NEXT_STEP_REFERENCE: ReferenceEntry = {
  id: 'next-step-adaptation-2024',
  citation:
    'Adaptación de diseño inspirada en principios de TCC y aceptación (Papola et al., 2024; Chin et al., 2024; OMS, 2020). Pendiente de contrastar con las fuentes.',
}

export const REFERENCES_BY_ID: Record<string, ReferenceEntry> = {
  ...SCIENTIFIC_REFERENCES,
  [NEXT_STEP_REFERENCE.id]: NEXT_STEP_REFERENCE,
}