import { Router } from "express";
import { z } from "zod";
import { authenticate, requireRole } from "../middleware/auth.js";
import { prisma } from "../prisma.js";
import { AppError, asyncHandler } from "../utils/http.js";
import { toPublicUser } from "../utils/serializers.js";

export const facilitatorRouter = Router();

facilitatorRouter.use(authenticate, requireRole("FACILITATOR"));

const includeOffering = {
  course: true,
  batch: true,
  facilitator: true,
};

const scoreEntrySchema = z.object({
  studentId: z.string().uuid(),
  project: z.number().int().min(0).max(100).nullable().optional(),
  assessment: z.number().int().min(0).max(100).nullable().optional(),
  attendance: z.number().int().min(0).max(100).nullable().optional(),
  published: z.boolean().optional(),
});

facilitatorRouter.get(
  "/offerings",
  asyncHandler(async (req, res) => {
    const offerings = await prisma.courseOffering.findMany({
      where: { facilitatorId: req.user!.id },
      include: includeOffering,
      orderBy: { startDate: "desc" },
    });
    res.json(offerings.map(normalizeOffering));
  })
);

facilitatorRouter.get(
  "/offerings/:id/students",
  asyncHandler(async (req, res) => {
    await assertOfferingOwner(req.params.id, req.user!.id);
    const registrations = await prisma.registration.findMany({
      where: { offeringId: req.params.id, status: "active" },
      include: { student: true },
      orderBy: { student: { name: "asc" } },
    });
    res.json(registrations.map((registration) => toPublicUser(registration.student)));
  })
);

facilitatorRouter.get(
  "/offerings/:id/scores",
  asyncHandler(async (req, res) => {
    await assertOfferingOwner(req.params.id, req.user!.id);
    const scores = await prisma.score.findMany({
      where: { offeringId: req.params.id },
      include: { student: true },
      orderBy: { student: { name: "asc" } },
    });

    res.json(scores.map((score) => ({ ...score, student: toPublicUser(score.student) })));
  })
);

facilitatorRouter.post(
  "/offerings/:id/open-attendance",
  asyncHandler(async (req, res) => {
    const offering = await assertOfferingOwner(req.params.id, req.user!.id);
    if (offering.status !== "in_progress") {
      throw new AppError(400, "Attendance can only be opened for an in-progress offering", "OFFERING_NOT_IN_PROGRESS");
    }

    const code = generateAttendanceCode();
    const expiresAt = new Date(Date.now() + 30 * 60 * 1000);
    const session = await prisma.$transaction(async (tx) => {
      await tx.attendanceSession.updateMany({
        where: { offeringId: req.params.id, status: "open" },
        data: { status: "closed" },
      });
      const created = await tx.attendanceSession.create({
        data: {
          offeringId: req.params.id,
          code,
          openedById: req.user!.id,
          expiresAt,
        },
      });
      await tx.courseOffering.update({
        where: { id: req.params.id },
        data: { activeAttendanceCode: code, currentSessionTime: created.startsAt },
      });
      return created;
    });

    res.status(201).json(session);
  })
);

facilitatorRouter.post(
  "/offerings/:id/attendance",
  asyncHandler(async (req, res) => {
    await assertOfferingOwner(req.params.id, req.user!.id);
    const input = z.object({
      attendanceData: z.array(
        z.object({
          studentId: z.string().uuid(),
          status: z.enum(["present", "absent", "late"]).default("present"),
          sessionDate: z.string().optional(),
        })
      ),
    }).parse(req.body);

    const records = await prisma.$transaction(
      input.attendanceData.map((item) =>
        prisma.attendanceRecord.create({
          data: {
            studentId: item.studentId,
            offeringId: req.params.id,
            status: item.status,
            sessionDate: item.sessionDate ? new Date(item.sessionDate) : undefined,
            markedBy: req.user!.id,
          },
        })
      )
    );

    res.status(201).json(records);
  })
);

facilitatorRouter.post(
  "/offerings/:id/scores",
  asyncHandler(async (req, res) => {
    await assertOfferingOwner(req.params.id, req.user!.id);
    const input = z.object({
      scores: z.array(scoreEntrySchema),
    }).parse(req.body);

    await assertStudentsRegistered(req.params.id, input.scores.map((score) => score.studentId));

    const saved = await prisma.$transaction(async (tx) => {
      const promises = input.scores.map(async (score) => {
        const existing = await tx.score.findUnique({
          where: { studentId_offeringId: { studentId: score.studentId, offeringId: req.params.id } },
        });

        const project = score.project !== undefined ? score.project : (existing ? existing.project : null);
        const assessment = score.assessment !== undefined ? score.assessment : (existing ? existing.assessment : null);
        const attendance = score.attendance !== undefined ? score.attendance : (existing ? existing.attendance : null);

        const total = (project ?? 0) + (assessment ?? 0) + (attendance ?? 0);

        return tx.score.upsert({
          where: { studentId_offeringId: { studentId: score.studentId, offeringId: req.params.id } },
          create: {
            studentId: score.studentId,
            offeringId: req.params.id,
            project,
            assessment,
            attendance,
            total,
            published: score.published ?? false,
          },
          update: {
            project,
            assessment,
            attendance,
            total,
            published: score.published ?? false,
          },
        });
      });
      return Promise.all(promises);
    });

    res.json(saved);
  })
);

async function assertOfferingOwner(offeringId: string, facilitatorId: string) {
  const offering = await prisma.courseOffering.findUnique({ where: { id: offeringId } });
  if (!offering) {
    throw new AppError(404, "Course offering not found", "OFFERING_NOT_FOUND");
  }
  if (offering.facilitatorId !== facilitatorId) {
    throw new AppError(403, "You are not assigned to this offering", "NOT_ASSIGNED");
  }
  return offering;
}

async function assertStudentsRegistered(offeringId: string, studentIds: string[]) {
  const uniqueStudentIds = Array.from(new Set(studentIds));
  if (uniqueStudentIds.length === 0) {
    return;
  }

  const registrations = await prisma.registration.findMany({
    where: {
      offeringId,
      studentId: { in: uniqueStudentIds },
      status: "active",
    },
    select: { studentId: true },
  });
  const registered = new Set(registrations.map((registration) => registration.studentId));
  const missing = uniqueStudentIds.filter((studentId) => !registered.has(studentId));

  if (missing.length > 0) {
    throw new AppError(400, "Scores can only be saved for students enrolled in this offering", "STUDENT_NOT_ENROLLED");
  }
}

function normalizeOffering<T extends { facilitator: any }>(offering: T) {
  return {
    ...offering,
    facilitator: offering.facilitator ? toPublicUser(offering.facilitator) : null,
  };
}

function generateAttendanceCode() {
  return Math.random().toString(36).slice(2, 8).toUpperCase();
}
