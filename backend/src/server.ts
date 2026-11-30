import express from "express";
import cors from "cors";
import { createServer } from "node:http";
import { env } from "./shared/config.js";
import { prisma } from "./shared/prisma.js";
import { createRealtimeServer } from "./shared/realtime.js";
import { createClassroomsRepository } from "./modules/classrooms/classrooms.repository.js";
import { createClassroomsService } from "./modules/classrooms/classrooms.service.js";
import { createClassroomsRouter } from "./modules/classrooms/classrooms.routes.js";
import { createOccupancyRepository } from "./modules/occupancy/occupancy.repository.js";
import { createOccupancyService } from "./modules/occupancy/occupancy.service.js";
import { createOccupancyRouter } from "./modules/occupancy/occupancy.routes.js";
import { connectOccupancyMqtt } from "./modules/occupancy/occupancy.mqtt.js";
import { createAlertsRepository } from "./modules/alerts/alerts.repository.js";
import { createAlertsService } from "./modules/alerts/alerts.service.js";
import { createAlertsRouter } from "./modules/alerts/alerts.routes.js";
import { scheduleAlertJobs } from "./modules/alerts/alerts.job.js";
import { noReadingsRule } from "./modules/alerts/rules/no-readings.rule.js";

const app = express();
app.use(cors({ origin: env.FRONTEND_ORIGIN }));
app.use(express.json({ limit: "10mb" }));

const httpServer = createServer(app);
const io = createRealtimeServer(httpServer);

// Composicion: cada modulo recibe sus dependencias desde aqui
const classroomsService = createClassroomsService(createClassroomsRepository(prisma));
const occupancyService = createOccupancyService(createOccupancyRepository(prisma), io);
const alertsService = createAlertsService(createAlertsRepository(prisma), [noReadingsRule]);

app.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "smart-campus-backend" });
});

app.use("/api/classrooms", createClassroomsRouter(classroomsService));
app.use("/api/classrooms", createOccupancyRouter(occupancyService));
app.use("/api/alerts", createAlertsRouter(alertsService));

app.use((error: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error(error);
  res.status(500).json({ error: "Error interno del servidor" });
});

connectOccupancyMqtt(occupancyService);
scheduleAlertJobs(alertsService);

httpServer.listen(env.PORT, () => {
  console.log(`Backend escuchando en http://localhost:${env.PORT}`);
});
