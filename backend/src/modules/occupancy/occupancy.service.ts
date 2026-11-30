import type { Server } from "socket.io";
import type { OccupancyRepository } from "./occupancy.repository.js";
import { detectionSchema } from "./occupancy.schema.js";

export function createOccupancyService(repository: OccupancyRepository, io: Server) {
  return {
    async registerDetection(rawPayload: unknown) {
      const detection = detectionSchema.parse(rawPayload);
      const reading = await repository.create({
        classroomId: detection.aulaId,
        peopleCount: detection.peopleCount,
        confidence: detection.confidence,
        occupied: detection.occupied,
        source: detection.source,
        frameId: detection.frameId,
        detectedAt: detection.timestamp ? new Date(detection.timestamp) : new Date()
      });

      io.emit("occupancy:updated", reading);
      return reading;
    },

    reportDeviceHealth(topic: string, payload: string) {
      io.emit("device:health", { topic, payload });
    },

    listReadings(classroomId: string) {
      return repository.findByClassroom(classroomId, 200);
    }
  };
}

export type OccupancyService = ReturnType<typeof createOccupancyService>;
