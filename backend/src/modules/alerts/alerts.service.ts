import type { AlertsRepository } from "./alerts.repository.js";
import type { AlertRule } from "./rules/alert-rule.js";

export function createAlertsService(repository: AlertsRepository, rules: AlertRule[]) {
  return {
    listAlerts() {
      return repository.findRecent(100);
    },

    resolveAlert(id: string) {
      return repository.markResolved(id);
    },

    async evaluateRules(now = new Date()) {
      const classrooms = await repository.findClassroomsWithLastReading();

      for (const classroom of classrooms) {
        for (const rule of rules) {
          const candidate = rule.evaluate(classroom, now);
          if (!candidate) continue;

          const existing = await repository.findOpen(classroom.id, candidate.type);
          if (existing) continue;

          await repository.create({ classroomId: classroom.id, ...candidate });
        }
      }
    }
  };
}

export type AlertsService = ReturnType<typeof createAlertsService>;
