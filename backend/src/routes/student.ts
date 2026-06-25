import { Router } from "express";
import { z } from "zod";
import { authenticate, requireRole } from "../middleware/auth.js";
import { prisma } from "../prisma.js";
import { AppError, asyncHandler } from "../utils/http.js";
import { toPublicUser } from "../utils/serializers.js";

export const studentRouter = Router();

studentRouter.use(authenticate, requireRole("STUDENT"));

const includeOffering = {
  course: true,
  batch: true,
  facilitator: true,
};

studentRouter.get(
  "/courses",
  asyncHandler(async (req, res) => {
    const offerings = await prisma.courseOffering.findMany({
      where: {
        status: { in: ["open_for_registration", "in_progress"] },
        batch: { status: { in: ["OPEN", "ACTIVE"] } },
      },
      include: includeOffering,
      orderBy: [{ batch: { startDate: "desc" } }, { course: { name: "asc" } }],
    });

    res.json(offerings.map(normalizeOffering));
  })
);

studentRouter.get(
  "/registrations",
  asyncHandler(async (req, res) => {
    const registrations = await prisma.registration.findMany({
      where: { studentId: req.user!.id },
      include: { offering: { include: includeOffering } },
      orderBy: { createdAt: "desc" },
    });
    res.json(registrations.map((registration) => registrationAsOffering(registration)));
  })
);

studentRouter.get(
  "/batch",
  asyncHandler(async (req, res) => {
    const registration = await prisma.registration.findFirst({
      where: { studentId: req.user!.id, status: "active" },
      include: { offering: { include: { batch: true } } },
      orderBy: { createdAt: "desc" },
    });

    if (registration) {
      res.json(registration.offering.batch);
      return;
    }

    const activeBatch = await prisma.batch.findFirst({
      where: { status: { in: ["OPEN", "ACTIVE"] } },
      orderBy: { startDate: "desc" },
    });
    res.json(activeBatch);
  })
);

studentRouter.post(
  "/register-offering",
  asyncHandler(async (req, res) => {
    const { offeringId } = z.object({ offeringId: z.string().uuid() }).parse(req.body);
    const studentId = req.user!.id;

    const registration = await prisma.$transaction(async (tx) => {
      const offering = await tx.courseOffering.findUnique({
        where: { id: offeringId },
        include: { batch: true },
      });

      if (!offering) {
        throw new AppError(404, "Course offering not found", "OFFERING_NOT_FOUND");
      }
      if (offering.status !== "open_for_registration") {
        throw new AppError(400, "This offering is not open for registration", "OFFERING_CLOSED");
      }
      if (!["OPEN", "ACTIVE"].includes(offering.batch.status)) {
        throw new AppError(400, "This batch is not accepting registrations", "BATCH_CLOSED");
      }
      if (offering.capacity !== null && offering.enrolledCount >= offering.capacity) {
        throw new AppError(409, "This offering is already full", "OFFERING_FULL");
      }

      const existing = await tx.registration.findUnique({
        where: { studentId_offeringId: { studentId, offeringId } },
      });
      if (existing) {
        throw new AppError(409, "You are already enrolled in this offering", "ALREADY_REGISTERED");
      }

      const created = await tx.registration.create({
        data: { studentId, offeringId },
        include: { offering: { include: includeOffering } },
      });

      const nextCount = offering.enrolledCount + 1;
      await tx.courseOffering.update({
        where: { id: offeringId },
        data: {
          enrolledCount: { increment: 1 },
          status: offering.capacity !== null && nextCount >= offering.capacity ? "full" : offering.status,
        },
      });

      return created;
    });

    res.status(201).json({ ...registration, offering: normalizeOffering(registration.offering) });
  })
);

studentRouter.get(
  "/attendance",
  asyncHandler(async (req, res) => {
    const records = await prisma.attendanceRecord.findMany({
      where: { studentId: req.user!.id },
      include: { offering: { include: includeOffering } },
      orderBy: { markedAt: "desc" },
    });
    res.json(records.map((record) => ({ ...record, offering: normalizeOffering(record.offering) })));
  })
);

studentRouter.post(
  "/mark-attendance",
  asyncHandler(async (req, res) => {
    const { code } = z.object({ code: z.string().trim().min(4) }).parse(req.body);
    
    // Find all active/open sessions matching this code
    const sessions = await prisma.attendanceSession.findMany({
      where: { code: code.toUpperCase(), status: "open" },
      include: { offering: true },
      orderBy: { createdAt: "desc" },
    });

    if (sessions.length === 0) {
      throw new AppError(404, "Attendance session not found or already closed", "INVALID_ATTENDANCE_CODE");
    }

    // Find the student's active registrations matching any of the offerings associated with those sessions
    const registrations = await prisma.registration.findMany({
      where: {
        studentId: req.user!.id,
        status: "active",
        offeringId: { in: sessions.map((s) => s.offeringId) },
      },
    });

    if (registrations.length === 0) {
      throw new AppError(403, "You are not enrolled in any offering active for this code", "NOT_ENROLLED");
    }

    // Match the session corresponding to the student's enrollment
    const activeRegistration = registrations[0];
    const session = sessions.find((s) => s.offeringId === activeRegistration.offeringId)!;

    if (session.expiresAt < new Date()) {
      throw new AppError(400, "Attendance session has expired", "ATTENDANCE_EXPIRED");
    }

    const record = await prisma.attendanceRecord.create({
      data: {
        studentId: req.user!.id,
        offeringId: session.offeringId,
        sessionId: session.id,
        status: "present",
        markedBy: req.user!.id,
        codeUsed: session.code,
      },
      include: { offering: { include: includeOffering } },
    });

    res.status(201).json({ ...record, offering: normalizeOffering(record.offering) });
  })
);

studentRouter.get(
  "/scores",
  asyncHandler(async (req, res) => {
    const scores = await prisma.score.findMany({
      where: { studentId: req.user!.id, published: true },
      include: { offering: { include: includeOffering } },
      orderBy: { updatedAt: "desc" },
    });
    res.json(scores.map((score) => ({ ...score, offering: normalizeOffering(score.offering) })));
  })
);

function normalizeOffering<T extends { facilitator: any }>(offering: T) {
  return {
    ...offering,
    facilitator: offering.facilitator ? toPublicUser(offering.facilitator) : null,
  };
}

function registrationAsOffering(registration: { id: string; offeringId: string; studentId: string; status: string; createdAt: Date; offering: any }) {
  const offering = normalizeOffering(registration.offering);
  return {
    ...offering,
    registrationId: registration.id,
    studentId: registration.studentId,
    offeringId: registration.offeringId,
    registrationStatus: registration.status,
    registeredAt: registration.createdAt,
    offering,
  };
}
