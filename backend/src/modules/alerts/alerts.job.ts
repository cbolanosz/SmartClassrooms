import cron from "node-cron";
import type { AlertsService } from "./alerts.service.js";

export function scheduleAlertJobs(service: AlertsService) {
  cron.schedule("*/5 * * * *", async () => {
    try {
      await service.evaluateRules();
    } catch (error) {
      console.error("Error evaluando reglas de alertas", error);
    }
  });
}
