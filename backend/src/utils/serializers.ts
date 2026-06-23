import type { User } from "@prisma/client";

export function toPublicUser(user: User) {
  return {
    id: user.id,
    name: user.name,
    email: user.email ?? undefined,
    matricNumber: user.matricNumber ?? undefined,
    role: user.role,
    phone: user.phone ?? undefined,
    specialization: user.specialization ?? undefined,
    createdAt: user.createdAt.toISOString(),
  };
}
