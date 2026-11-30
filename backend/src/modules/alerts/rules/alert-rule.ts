import type { AlertPriority, AlertType } from "@prisma/client";
import type { ClassroomWithLastReading } from "../alerts.repository.js";

export interface AlertCandidate {
  type: AlertType;
  priority: AlertPriority;
  message: string;
}

// Cada regla evalua un aula y devuelve la alerta a crear, o null si no aplica.
// Para agregar un tipo de alerta nuevo basta con crear otra regla y registrarla en server.ts.
export interface AlertRule {
  evaluate(classroom: ClassroomWithLastReading, now: Date): AlertCandidate | null;
}
