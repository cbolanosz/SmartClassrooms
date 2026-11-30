import type { Prisma, PrismaClient } from "@prisma/client";

export function createOccupancyRepository(prisma: PrismaClient) {
  return {
    create(data: Prisma.OccupancyReadingUncheckedCreateInput) {
      return prisma.occupancyReading.create({ data });
    },

    findByClassroom(classroomId: string, limit: number) {
      return prisma.occupancyReading.findMany({
        where: { classroomId },
        orderBy: { detectedAt: "desc" },
        take: limit
      });
    }
  };
}

export type OccupancyRepository = ReturnType<typeof createOccupancyRepository>;
