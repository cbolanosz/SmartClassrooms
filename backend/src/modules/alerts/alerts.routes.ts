import { Router } from "express";
import type { AlertsService } from "./alerts.service.js";

export function createAlertsRouter(service: AlertsService) {
  const router = Router();

  router.get("/", async (_req, res, next) => {
    try {
      res.json(await service.listAlerts());
    } catch (error) {
      next(error);
    }
  });

  router.patch("/:id/resolve", async (req, res, next) => {
    try {
      res.json(await service.resolveAlert(req.params.id));
    } catch (error) {
      next(error);
    }
  });

  return router;
}
