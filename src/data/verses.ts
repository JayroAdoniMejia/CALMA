export interface Verse {
    id: string
    reference: string
    theme: 'calma' | 'futuro' | 'compania' | 'cansancio' | 'noche'
    idea: string // resumen con palabras propias; NO es el texto de ninguna traducción
  }
  
  export const VERSES: Verse[] = [
    // calma
    {
      id: 'fil-4-6-7',
      reference: 'Filipenses 4:6-7',
      theme: 'calma',
      idea: 'Presenta tus preocupaciones a Dios con oración y gratitud, y su paz cuidará tu corazón y tu mente.',
    },
    {
      id: '1pe-5-7',
      reference: '1 Pedro 5:7',
      theme: 'calma',
      idea: 'Puedes entregarle toda tu ansiedad, porque él se ocupa de ti.',
    },
    {
      id: 'sal-94-19',
      reference: 'Salmo 94:19',
      theme: 'calma',
      idea: 'Cuando los pensamientos se multiplican, el consuelo de Dios te devuelve la alegría.',
    },
    {
      id: 'sal-46-1-10',
      reference: 'Salmo 46:1 y 10',
      theme: 'calma',
      idea: 'Dios es refugio y fortaleza, y puedes quedarte quieto en su presencia.',
    },
    {
      id: 'isa-26-3',
      reference: 'Isaías 26:3',
      theme: 'calma',
      idea: 'Quien mantiene su mente puesta en Dios es guardado en perfecta paz.',
    },
  
    // futuro
    {
      id: 'mat-6-25-34',
      reference: 'Mateo 6:25-34',
      theme: 'futuro',
      idea: 'Jesús invita a no vivir atrapado por el mañana; cada día trae su propia carga.',
    },
    {
      id: 'sal-56-3',
      reference: 'Salmo 56:3',
      theme: 'futuro',
      idea: 'Cuando tengas miedo, puedes confiar.',
    },
    {
      id: 'jer-29-11',
      reference: 'Jeremías 29:11',
      theme: 'futuro',
      idea: 'Dios tiene planes de bienestar y esperanza para ti.',
    },
    {
      id: 'lam-3-22-23',
      reference: 'Lamentaciones 3:22-23',
      theme: 'futuro',
      idea: 'Su compasión se renueva cada mañana.',
    },
  
    // compania
    {
      id: 'isa-41-10',
      reference: 'Isaías 41:10',
      theme: 'compania',
      idea: '«No temas»: Dios está contigo y te sostiene.',
    },
    {
      id: 'jos-1-9',
      reference: 'Josué 1:9',
      theme: 'compania',
      idea: 'Ánimo y valentía, porque Dios va contigo a donde vayas.',
    },
    {
      id: 'deu-31-6',
      reference: 'Deuteronomio 31:6',
      theme: 'compania',
      idea: 'No te dejará ni te abandonará.',
    },
    {
      id: 'sal-34-18',
      reference: 'Salmo 34:18',
      theme: 'compania',
      idea: 'Dios está cerca de los que tienen el corazón roto.',
    },
    {
      id: 'sal-121-1-2',
      reference: 'Salmo 121:1-2',
      theme: 'compania',
      idea: 'Tu ayuda viene del Señor.',
    },
  
    // cansancio
    {
      id: 'mat-11-28-30',
      reference: 'Mateo 11:28-30',
      theme: 'cansancio',
      idea: 'Jesús invita a los cansados a descansar con él.',
    },
    {
      id: 'sal-55-22',
      reference: 'Salmo 55:22',
      theme: 'cansancio',
      idea: 'Puedes dejarle tu carga, y él te sostendrá.',
    },
    {
      id: 'pro-12-25',
      reference: 'Proverbios 12:25',
      theme: 'cansancio',
      idea: 'La angustia abate el corazón, pero una buena palabra lo alegra.',
    },
  
    // noche
    {
      id: 'sal-4-8',
      reference: 'Salmo 4:8',
      theme: 'noche',
      idea: 'Puedes acostarte en paz y dormir tranquilo.',
    },
    {
      id: 'jua-14-27',
      reference: 'Juan 14:27',
      theme: 'noche',
      idea: 'Jesús deja su paz, distinta de la del mundo, y pide que el corazón no se turbe ni tenga miedo.',
    },
    {
      id: '2ti-1-7',
      reference: '2 Timoteo 1:7',
      theme: 'noche',
      idea: 'Dios no nos dio un espíritu de miedo, sino de poder, amor y dominio propio.',
    },
  ]