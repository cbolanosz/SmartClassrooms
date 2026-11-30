import type { AlertType, Prisma, PrismaClient } from "@prisma/client";

export function createAlertsRepository(prisma: PrismaClient) {
  return {
    findRecent(limit: number) {
      return prisma.alert.findMany({
        include: { classroom: true },
        orderBy: { createdAt: "desc" },
        take: limit
      });
    },

    markResolved(id: string) {
      return prisma.alert.update({
        where: { id },
        data: { resolved: true }
      });
    },

    findOpen(classroomId: string, type: AlertType) {
      return prisma.alert.findFirst({
        where: { classroomId, type, resolved: false }
      });
    },

    create(data: Prisma.AlertUncheckedCreateInput) {
      return prisma.alert.create({ data });
    },

    findClassroomsWithLastReading() {
      return prisma.classroom.findMany({
        include: {
          readings: {
            orderBy: { detectedAt: "desc" },
            take: 1
          }
        }
      });
    }
  };
}

export type AlertsRepository = ReturnType<typeof createAlertsRepository>;
export type ClassroomWithLastReading = Awaited<
  ReturnType<AlertsRepository["findClassroomsWithLastReading"]>
>[number];
