import type { ClassroomsRepository } from "./classrooms.repository.js";

export function createClassroomsService(repository: ClassroomsRepository) {
  return {
    listClassrooms() {
      return repository.findAllWithStatus();
    }
  };
}

export type ClassroomsService = ReturnType<typeof createClassroomsService>;
