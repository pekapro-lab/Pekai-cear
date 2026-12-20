// Flujo guiado sin clave para el reto CEAR / Common Seeds.
// Sin APIs de pago, sin registro y sin datos personales: todo vive en el
// navegador (speechSynthesis + SpeechRecognition si existe) y el contenido
// es sintético, pensado para practicar una entrevista de hostelería
// pasando del francés al español, de A2 a B1.

export interface GuidedStep {
  id: string;
  /** Explicación breve en francés sencillo para dar seguridad. */
  tutorFr: string;
  /** Pregunta de entrevista en español claro, tal como la haría el encargado. */
  questionEs: string;
  /** Frases modelo listas para repetir y usar en la entrevista real. */
  modelPhrases: string[];
  /** Palabras clave que delatan una buena respuesta (elogio, no examen). */
  keywords: string[];
  vocabulary: { term: string; meaning: string }[];
}

export const GUIDED_INTRO_FR =
  "Bonjour ! On va pratiquer ensemble un entretien d'embauche dans un restaurant, un bar ou un hôtel. Je commence en français, puis on passe petit à petit à l'espagnol. Écoute la question, répète la phrase modèle, puis réponds à voix haute. Sans inscription et sans données personnelles.";

export const GUIDED_STEPS: GuidedStep[] = [
  {
    id: 'presentacion',
    tutorFr: "D'abord, présente-toi : ton prénom et le travail que tu cherches.",
    questionEs: 'Buenos días. ¿Cómo te llamas y qué trabajo buscas?',
    modelPhrases: [
      'Buenos días, me llamo… y busco trabajo de camarero.',
      'Busco trabajo de ayudante de cocina.',
      'Busco trabajo de limpieza en un hotel.',
    ],
    keywords: ['me llamo', 'busco trabajo', 'camarero', 'cocina', 'limpieza'],
    vocabulary: [
      { term: 'camarero/a', meaning: 'serveur/serveuse' },
      { term: 'ayudante de cocina', meaning: 'aide de cuisine' },
      { term: 'busco trabajo', meaning: 'je cherche du travail' },
    ],
  },
  {
    id: 'experiencia',
    tutorFr: 'Maintenant, parle de ton expérience, même si elle est courte.',
    questionEs: '¿Tienes experiencia en restaurantes, bares u hoteles?',
    modelPhrases: [
      'Tengo experiencia en cocina.',
      'He trabajado en un restaurante durante un año.',
      'No tengo mucha experiencia, pero aprendo rápido.',
    ],
    keywords: ['experiencia', 'he trabajado', 'aprendo rápido'],
    vocabulary: [
      { term: 'la experiencia', meaning: "l'expérience" },
      { term: 'he trabajado', meaning: "j'ai travaillé" },
      { term: 'aprendo rápido', meaning: "j'apprends vite" },
    ],
  },
  {
    id: 'saber_hacer',
    tutorFr: 'Explique ce que tu sais faire : la salle, le bar, la cuisine ou le ménage.',
    questionEs: '¿Qué sabes hacer? ¿Sala, barra, cocina o limpieza?',
    modelPhrases: [
      'Sé llevar bandejas y tomar comandas.',
      'Sé preparar ensaladas y limpiar la cocina.',
      'Sé hacer camas y limpiar habitaciones.',
    ],
    keywords: ['sé', 'bandeja', 'comanda', 'cocina', 'limpiar', 'habitaciones'],
    vocabulary: [
      { term: 'la comanda', meaning: 'la commande du client' },
      { term: 'la bandeja', meaning: 'le plateau' },
      { term: 'la barra', meaning: 'le comptoir du bar' },
    ],
  },
  {
    id: 'disponibilidad',
    tutorFr: 'La disponibilité est très importante : horaires, services et week-ends.',
    questionEs: '¿Qué disponibilidad tienes? ¿Puedes trabajar por las tardes y los fines de semana?',
    modelPhrases: [
      'Puedo trabajar por las tardes y los fines de semana.',
      'Tengo disponibilidad completa.',
      'Puedo trabajar de lunes a domingo, en turnos de mañana o de tarde.',
    ],
    keywords: ['puedo trabajar', 'disponibilidad', 'fines de semana', 'turnos'],
    vocabulary: [
      { term: 'la disponibilidad', meaning: 'la disponibilité' },
      { term: 'el turno', meaning: 'le service (matin/soir)' },
      { term: 'el fin de semana', meaning: 'le week-end' },
    ],
  },
  {
    id: 'equipo_clientes',
    tutorFr: 'Parle du travail en équipe et de ton rapport avec les clients.',
    questionEs: '¿Trabajas bien en equipo? ¿Cómo tratas a los clientes?',
    modelPhrases: [
      'Trabajo bien en equipo y soy puntual.',
      'Soy amable con los clientes y tengo paciencia.',
      'Si hay un problema, pido ayuda a un compañero.',
    ],
    keywords: ['equipo', 'puntual', 'amable', 'clientes', 'compañero'],
    vocabulary: [
      { term: 'trabajo en equipo', meaning: 'travail en équipe' },
      { term: 'puntual', meaning: 'ponctuel' },
      { term: 'el cliente', meaning: 'le client' },
    ],
  },
  {
    id: 'higiene',
    tutorFr: "L'hygiène alimentaire compte beaucoup en cuisine et en salle.",
    questionEs: '¿Conoces las normas de higiene alimentaria?',
    modelPhrases: [
      'Sí, me lavo las manos antes de trabajar.',
      'Uso guantes y limpio mi zona de trabajo.',
      'Estoy preparando el carné de manipulador de alimentos.',
    ],
    keywords: ['higiene', 'manos', 'guantes', 'limpio', 'manipulador'],
    vocabulary: [
      { term: 'higiene alimentaria', meaning: 'hygiène alimentaire' },
      { term: 'los guantes', meaning: 'les gants' },
      { term: 'manipulador de alimentos', meaning: 'manipulateur de denrées alimentaires' },
    ],
  },
  {
    id: 'empezar',
    tutorFr: 'Dernière question de l\'employeur : quand peux-tu commencer ?',
    questionEs: '¿Cuándo podrías empezar a trabajar?',
    modelPhrases: [
      'Puedo empezar mañana.',
      'Puedo empezar esta semana.',
      '¿Cuándo podría empezar? Estoy disponible ya.',
    ],
    keywords: ['puedo empezar', 'mañana', 'esta semana', 'disponible'],
    vocabulary: [
      { term: 'empezar', meaning: 'commencer' },
      { term: 'mañana', meaning: 'demain' },
      { term: 'ya', meaning: 'tout de suite / déjà' },
    ],
  },
  {
    id: 'preguntar',
    tutorFr: "À toi de poser une question sur le contrat et les horaires : c'est bien vu.",
    questionEs: '¿Tienes alguna pregunta para nosotros?',
    modelPhrases: [
      'Sí, ¿cómo es el contrato?',
      '¿Cuál es el horario y cuánto se cobra al mes?',
      'Muchas gracias por su tiempo. Espero su llamada.',
    ],
    keywords: ['contrato', 'horario', 'cobra', 'gracias'],
    vocabulary: [
      { term: 'el contrato', meaning: 'le contrat de travail' },
      { term: 'la nómina', meaning: 'la fiche de paie' },
      { term: 'el horario', meaning: 'les horaires' },
    ],
  },
];

export const GUIDED_CLOSING_FR =
  "Bravo ! Tu as terminé l'entretien. Répète encore les trois phrases les plus importantes, et tu seras prêt pour le vrai entretien. Bon courage !";

export const GUIDED_KEY_PHRASES = [
  'Buenos días, me llamo… y busco trabajo de camarero.',
  'Puedo trabajar por las tardes y los fines de semana.',
  'Aprendo rápido y trabajo bien en equipo.',
];
