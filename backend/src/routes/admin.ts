import { Router } from "express";
import bcrypt from "bcryptjs";
import { Prisma, Role } from "@prisma/client";
import { z } from "zod";
import { authenticate, requireRole } from "../middleware/auth.js";
import { prisma } from "../prisma.js";
import { AppError, asyncHandler } from "../utils/http.js";
import { toPublicUser } from "../utils/serializers.js";

export const adminRouter = Router();

adminRouter.use(authenticate, requireRole("ADMIN"));

const dateValue = z.coerce.date();

const courseSchema = z.object({
  name: z.string().trim().min(2),
  description: z.string().trim().min(2),
  category: z.string().trim().min(2),
  isActive: z.boolean().optional(),
});

const batchSchema = z.object({
  name: z.string().trim().min(2),
  startDate: dateValue,
  endDate: dateValue,
  registrationOpens: dateValue,
  registrationCloses: dateValue,
  status: z.enum(["UPCOMING", "OPEN", "ACTIVE", "COMPLETED", "ARCHIVED"]).optional(),
});

const offeringSchema = z.object({
  courseId: z.string().uuid(),
  batchId: z.string().uuid(),
  facilitatorId: z.string().uuid().optional().nullable().or(z.literal("")),
  schedule: z.string().trim().min(2),
  venue: z.string().trim().min(2),
  startDate: dateValue,
  endDate: dateValue,
  capacity: z.number().int().positive().nullable().optional(),
  status: z
    .enum(["upcoming", "open_for_registration", "in_progress", "completed", "cancelled", "full"])
    .optional(),
});

const facilitatorSchema = z.object({
  name: z.string().trim().min(2),
  email: z.string().trim().email(),
  phone: z.string().trim().optional().nullable(),
  specialization: z.string().trim().min(2),
  password: z.string().min(8),
});

const scoreEntrySchema = z.object({
  studentId: z.string().uuid(),
  project: z.number().int().min(0).max(100).nullable().optional(),
  assessment: z.number().int().min(0).max(100).nullable().optional(),
  attendance: z.number().int().min(0).max(100).nullable().optional(),
  published: z.boolean().optional(),
});

const scorePatchSchema = z.object({
  project: z.number().int().min(0).max(100).nullable().optional(),
  assessment: z.number().int().min(0).max(100).nullable().optional(),
  attendance: z.number().int().min(0).max(100).nullable().optional(),
  published: z.boolean().optional(),
});

const includeOffering = {
  course: true,
  batch: true,
  facilitator: true,
} satisfies Prisma.CourseOfferingInclude;

adminRouter.get(
  "/courses",
  asyncHandler(async (_req, res) => {
    const courses = await prisma.course.findMany({ orderBy: { name: "asc" } });
    res.json(courses);
  })
);

adminRouter.post(
  "/courses",
  asyncHandler(async (req, res) => {
    const input = courseSchema.parse(req.body);
    const course = await prisma.course.create({ data: input });
    res.status(201).json(course);
  })
);

adminRouter.patch(
  "/courses/:id",
  asyncHandler(async (req, res) => {
    const input = courseSchema.partial().parse(req.body);
    const course = await prisma.course.update({ where: { id: req.params.id }, data: input });
    res.json(course);
  })
);

adminRouter.get(
  "/batches",
  asyncHandler(async (_req, res) => {
    const batches = await prisma.batch.findMany({ orderBy: { createdAt: "desc" } });
    res.json(batches);
  })
);

adminRouter.post(
  "/batches",
  asyncHandler(async (req, res) => {
    const input = batchSchema.parse(req.body);
    if (input.endDate < input.startDate) {
      throw new AppError(400, "Batch end date cannot be before start date", "INVALID_DATE_RANGE");
    }
    if (input.registrationCloses < input.registrationOpens) {
      throw new AppError(400, "Registration close date cannot be before open date", "INVALID_REGISTRATION_WINDOW");
    }
    const batch = await prisma.batch.create({ data: input });
    res.status(201).json(batch);
  })
);

adminRouter.patch(
  "/batches/:id",
  asyncHandler(async (req, res) => {
    const input = batchSchema.partial().parse(req.body);
    const batch = await prisma.batch.update({ where: { id: req.params.id }, data: input });
    res.json(batch);
  })
);

adminRouter.get(
  "/offerings",
  asyncHandler(async (_req, res) => {
    const offerings = await prisma.courseOffering.findMany({
      include: includeOffering,
      orderBy: { createdAt: "desc" },
    });
    res.json(offerings.map(normalizeOffering));
  })
);

adminRouter.post(
  "/offerings",
  asyncHandler(async (req, res) => {
    const input = offeringSchema.parse(req.body);
    const offering = await prisma.courseOffering.create({
      data: {
        ...input,
        facilitatorId: input.facilitatorId || null,
      },
      include: includeOffering,
    });
    res.status(201).json(normalizeOffering(offering));
  })
);

adminRouter.patch(
  "/offerings/:id",
  asyncHandler(async (req, res) => {
    const input = offeringSchema.partial().parse(req.body);
    const offering = await prisma.courseOffering.update({
      where: { id: req.params.id },
      data: {
        ...input,
        facilitatorId: input.facilitatorId === "" ? null : input.facilitatorId,
      },
      include: includeOffering,
    });
    res.json(normalizeOffering(offering));
  })
);

adminRouter.get(
  "/students",
  asyncHandler(async (_req, res) => {
    const students = await prisma.user.findMany({
      where: { role: "STUDENT" },
      orderBy: { createdAt: "desc" },
      include: { _count: { select: { registrations: true } } },
    });
    res.json(students.map((student) => ({ ...toPublicUser(student), _count: student._count })));
  })
);

adminRouter.get(
  "/facilitators",
  asyncHandler(async (_req, res) => {
    const facilitators = await prisma.user.findMany({
      where: { role: "FACILITATOR" },
      orderBy: { name: "asc" },
      include: { _count: { select: { offerings: true } } },
    });
    res.json(facilitators.map((facilitator) => ({ ...toPublicUser(facilitator), _count: facilitator._count })));
  })
);

adminRouter.post(
  "/facilitators",
  asyncHandler(async (req, res) => {
    const input = facilitatorSchema.parse(req.body);
    const existing = await prisma.user.findUnique({ where: { email: input.email.toLowerCase() } });
    if (existing) {
      throw new AppError(409, "A user with this email already exists", "EMAIL_EXISTS");
    }
    const passwordHash = await bcrypt.hash(input.password, 12);
    const facilitator = await prisma.user.create({
      data: {
        name: input.name,
        email: input.email.toLowerCase(),
        phone: input.phone || null,
        specialization: input.specialization,
        passwordHash,
        role: "FACILITATOR",
      },
    });
    res.status(201).json(toPublicUser(facilitator));
  })
);

adminRouter.get(
  "/attendance",
  asyncHandler(async (_req, res) => {
    const records = await prisma.attendanceRecord.findMany({
      include: { student: true, offering: { include: includeOffering } },
      orderBy: { markedAt: "desc" },
    });
    res.json(records.map((record) => ({ ...record, student: toPublicUser(record.student), offering: normalizeOffering(record.offering) })));
  })
);

adminRouter.get(
  "/scores",
  asyncHandler(async (_req, res) => {
    const scores = await prisma.score.findMany({
      include: { student: true, offering: { include: includeOffering } },
      orderBy: { updatedAt: "desc" },
    });
    res.json(scores.map((score) => ({ ...score, student: toPublicUser(score.student), offering: normalizeOffering(score.offering) })));
  })
);

adminRouter.post(
  "/offerings/:id/scores",
  asyncHandler(async (req, res) => {
    const input = z.object({ scores: z.array(scoreEntrySchema) }).parse(req.body);
    await assertOfferingExists(req.params.id);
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

adminRouter.patch(
  "/scores/:id",
  asyncHandler(async (req, res) => {
    const input = scorePatchSchema.parse(req.body);
    const existing = await prisma.score.findUnique({ where: { id: req.params.id } });
    if (!existing) {
      throw new AppError(404, "Score not found", "SCORE_NOT_FOUND");
    }

    const project = input.project !== undefined ? input.project : existing.project;
    const assessment = input.assessment !== undefined ? input.assessment : existing.assessment;
    const attendance = input.attendance !== undefined ? input.attendance : existing.attendance;
    const total = (project ?? 0) + (assessment ?? 0) + (attendance ?? 0);

    const score = await prisma.score.update({
      where: { id: req.params.id },
      data: {
        ...input,
        total,
      },
      include: { student: true, offering: { include: includeOffering } },
    });

    res.json({ ...score, student: toPublicUser(score.student), offering: normalizeOffering(score.offering) });
  })
);

adminRouter.get(
  "/analytics",
  asyncHandler(async (_req, res) => {
    const [
      totalStudents,
      totalFacilitators,
      totalOfferings,
      totalBatches,
      activeBatches,
      registrations,
      totalAttendance,
      presentAttendance,
      totalScores,
      passedScores,
      coursePopularity,
    ] = await Promise.all([
      prisma.user.count({ where: { role: "STUDENT" } }),
      prisma.user.count({ where: { role: "FACILITATOR" } }),
      prisma.courseOffering.count(),
      prisma.batch.count(),
      prisma.batch.count({ where: { status: { in: ["OPEN", "ACTIVE"] } } }),
      prisma.registration.findMany({ select: { createdAt: true } }),
      prisma.attendanceRecord.count(),
      prisma.attendanceRecord.count({ where: { status: "present" } }),
      prisma.score.count({ where: { published: true } }),
      prisma.score.count({ where: { published: true, total: { gte: 50 } } }),
      prisma.courseOffering.findMany({
        include: { course: true, _count: { select: { registrations: true } } },
        orderBy: { enrolledCount: "desc" },
        take: 10,
      }),
    ]);

    const averageAttendance = totalAttendance ? Math.round((presentAttendance / totalAttendance) * 100) : 0;
    const completionRate = totalScores ? Math.round((passedScores / totalScores) * 100) : 0;

    res.json({
      totalStudents,
      totalFacilitators,
      totalOfferings,
      totalBatches,
      activeBatches,
      completionRate,
      averageAttendance,
      enrollmentTrend: summarizeRegistrations(registrations),
      coursePopularity: coursePopularity.map((offering) => ({
        courseName: offering.course.name,
        enrollments: offering._count.registrations,
      })),
      batchPerformance: [],
    });
  })
);

adminRouter.get(
  "/dashboard",
  asyncHandler(async (_req, res) => {
    const [totalStudents, totalFacilitators, totalOfferings, totalBatches] = await Promise.all([
      prisma.user.count({ where: { role: "STUDENT" } }),
      prisma.user.count({ where: { role: "FACILITATOR" } }),
      prisma.courseOffering.count(),
      prisma.batch.count(),
    ]);
    res.json({ totalStudents, totalFacilitators, totalOfferings, totalBatches });
  })
);

function normalizeOffering<T extends { facilitator: any }>(offering: T) {
  return {
    ...offering,
    facilitator: offering.facilitator ? toPublicUser(offering.facilitator) : null,
  };
}

async function assertOfferingExists(offeringId: string) {
  const offering = await prisma.courseOffering.findUnique({ where: { id: offeringId } });
  if (!offering) {
    throw new AppError(404, "Course offering not found", "OFFERING_NOT_FOUND");
  }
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

function summarizeRegistrations(registrations: { createdAt: Date }[]) {
  const counts = new Map<string, number>();
  for (const registration of registrations) {
    const month = registration.createdAt.toLocaleString("en", { month: "short", year: "numeric" });
    counts.set(month, (counts.get(month) ?? 0) + 1);
  }
  return Array.from(counts.entries()).map(([month, count]) => ({ month, count }));
}
