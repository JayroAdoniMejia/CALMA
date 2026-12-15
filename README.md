# CALMA — Aplicación Web Interactiva para la Regulación de la Ansiedad

**CALMA** es una aplicación web estática, minimalista y accesible orientada a acompañar pausas breves de regulación emocional mediante prácticas de autoayuda inspiradas en marcos de la Organización Mundial de la Salud (OMS), terapia cognitivo-conductual (TCC) y atención al presente (*grounding*).

---

## Características principales

* **Entrada directa sin cuestionarios previos:** el usuario selecciona su nivel subjetivo de ansiedad en una escala de **0 a 10** y comienza su recorrido sin formularios extensos ni selección previa de síntomas.
* **Cuatro protocolos iniciales adaptativos:**
  * **0–2 (*Mantener el equilibrio*):** herramientas opcionales suaves sin obligatoriedad de completar todo el recorrido.
  * **3–4 (*Ansiedad leve*):** grounding sensorial, desenganche cognitivo y acción pequeña y consciente.
  * **5–7 (*Ansiedad moderada*):** grounding sensorial, desenganche cognitivo, reestructuración cognitiva, relajación muscular progresiva opcional y autocompasión.
  * **8–10 (*Ansiedad elevada*):** pasos breves y de baja exigencia centrados en orientación al entorno, grounding suave, instrucciones tranquilizadoras, relajación sin respiración forzada y recursos de apoyo.
* **Evaluación posterior y adaptación automática:** tras cada ejercicio se registra una nueva valoración (`0–10`) y se adapta la respuesta según la variación respecto a la medición anterior (disminución ≥ 2, disminución de 1, sin cambios con alternativa no repetida, o aumento con detención del ejercicio y opciones de baja estimulación / recursos de apoyo).
* **Roadmap animado:** visualización SVG con **Motion** (`motion/react`) que refleja únicamente las estaciones del recorrido activo, su estado y la duración estimada.
* **Seis ejercicios guiados paso a paso:** Grounding sensorial, Desenganche cognitivo, Reestructuración cognitiva, Relajación muscular progresiva, Respiración regulada y Autocompasión, con controles de pausa, avance, retroceso, reinicio y respeto a `prefers-reduced-motion`.

---

## Privacidad y arquitectura

* **100% en memoria del navegador:** no existe backend, base de datos externa ni almacenamiento persistente de pensamientos personales.
* **Stack técnico:** React, TypeScript, Vite, Tailwind CSS v4, Motion (`motion/react`), Lucide React y Vitest.

---

## Alcance y limitaciones

* **No es un diagnóstico ni tratamiento médico o psicológico:** la escala `0–10` y los ejercicios son herramientas educativas y de autoayuda orientativa.
* **Prudencia corporal y respiratoria:** no se fuerzan respiraciones profundas ni tensiones musculares dolorosas. Si aparece malestar, mareo o molestia, se recomienda detener o ajustar el ejercicio y, si es necesario, buscar apoyo humano o profesional.

---

## Referencias clave

* World Health Organization (2020). *Doing What Matters in Times of Stress: An Illustrated Guide*.
* World Health Organization (2026). *Psychological Self-Help Interventions*.
* Chin, M. S., et al. (2024). *A systematic review of brief respiratory, embodiment, cognitive, and mindfulness interventions to reduce state anxiety*. *Frontiers in Psychology*.
* Khir, S. M., et al. (2024). *Efficacy of Progressive Muscle Relaxation in Adults for Stress, Anxiety, and Depression: A Systematic Review*. *Psychology Research and Behavior Management*.
* Papola, D., et al. (2024). *Psychotherapies for Generalized Anxiety Disorder in Adults: A Systematic Review and Network Meta-Analysis of Randomized Clinical Trials*. *JAMA Psychiatry*.
* Bentley, T. G. K., et al. (2023). *Breathing Practices for Stress and Anxiety Reduction: Conceptual Framework of Implementation Guidelines Based on a Systematic Review of the Published Literature*. *Brain Sciences*.
* National Institute for Health and Care Excellence (NICE). *Generalised anxiety disorder and panic disorder in adults: management (CG113)*.

---

## Desarrollo local y despliegue en GitHub Pages

```powershell
npm install
npm run dev
npm run test:run
npm run build