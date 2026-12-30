// Hemmingway start-quiz-es-mx-v1 (PROPOSAL, preview only).
import type { QuizCopy } from './quiz';

const es: QuizCopy = {
  "INDUSTRY_LABEL": {
    "logistics": "logística",
    "manufacturing": "manufactura",
    "healthcare": "salud",
    "fire-departments": "bomberos",
    "other": "turnos"
  },
  "PAIN_PHRASE": {
    "callouts": "los avisos de falta de último momento",
    "certifications": "las certificaciones vencidas",
    "overtime": "las horas extra que exceden el presupuesto"
  },
  "WHY": {
    "callouts": "Los turnos disponibles van solo a personal certificado, disponible y sin exceso de horas extra.",
    "certifications": "Las licencias vencidas nunca entran en el horario.",
    "overtime": "Blue Roster señala quién ya pasó sus horas extra antes de que decidas."
  },
  "LINK_LABEL": {
    "fire-departments": "bomberos"
  },
  "WHY_OVERRIDE": {
    "fire-departments": {
      "certifications": "Las certificaciones vencidas nunca entran en el horario."
    }
  },
  "PATH_FOR": {
    "logistics": "/es/logistics",
    "manufacturing": "/es/manufacturing",
    "healthcare": "/es/healthcare",
    "fire-departments": "/es/fire-departments",
    "other": "/es/active-scheduling"
  },
  "title": "Los equipos de {who} conocen {phrase}. Así lo maneja Blue Roster.",
  "titleOther": "Los equipos por turnos conocen {phrase}. Así lo maneja Blue Roster.",
  "read": "O lee primero la página de {label} →",
  "readOther": "O lee primero Active Scheduling →",
  "primary": "Agenda una demo",
  "primaryHref": "/es/book-online",
  "fallbackHref": "/es/active-scheduling"
};

export default es;
