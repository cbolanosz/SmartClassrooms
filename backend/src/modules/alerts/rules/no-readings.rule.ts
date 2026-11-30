import { AlertPriority, AlertType } from "@prisma/client";
import type { AlertRule } from "./alert-rule.js";

const MAX_MINUTES_WITHOUT_READINGS = 30;

export const noReadingsRule: AlertRule = {
  evaluate(classroom, now) {
    const lastReading = classroom.readings[0];
    if (!lastReading) return null;

    const minutesSinceLastReading = (now.getTime() - lastReading.detectedAt.getTime()) / 60000;
    if (minutesSinceLastReading < MAX_MINUTES_WITHOUT_READINGS) return null;

    return {
      type: AlertType.MAINTENANCE,
      priority: AlertPriority.HIGH,
      message: `El aula ${classroom.name} no reporta lecturas hace mas de ${MAX_MINUTES_WITHOUT_READINGS} minutos.`
    };
  }
};
