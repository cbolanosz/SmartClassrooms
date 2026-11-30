import { Router } from "express";
import type { ClassroomsService } from "./classrooms.service.js";

export function createClassroomsRouter(service: ClassroomsService) {
  const router = Router();

  router.get("/", async (_req, res, next) => {
    try {
      res.json(await service.listClassrooms());
    } catch (error) {
      next(error);
    }
  });

  return router;
}
