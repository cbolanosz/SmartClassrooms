import type { PrismaClient } from "@prisma/client";

export function createClassroomsRepository(prisma: PrismaClient) {
  return {
    findAllWithStatus() {
      return prisma.classroom.findMany({
        orderBy: [{ building: "asc" }, { floor: "asc" }, { id: "asc" }],
        include: {
          readings: {
            orderBy: { detectedAt: "desc" },
            take: 1
          },
          alerts: {
            where: { resolved: false },
            orderBy: { createdAt: "desc" }
          }
        }
      });
    }
  };
}

export type ClassroomsRepository = ReturnType<typeof createClassroomsRepository>;
