import { Router } from "express";
import type { OccupancyService } from "./occupancy.service.js";

// Se monta bajo /api/classrooms para conservar la ruta /api/classrooms/:id/readings
export function createOccupancyRouter(service: OccupancyService) {
  const router = Router();

  router.get("/:id/readings", async (req, res, next) => {
    try {
      res.json(await service.listReadings(req.params.id));
    } catch (error) {
      next(error);
    }
  });

  return router;
}
