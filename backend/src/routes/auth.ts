import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import type { SignOptions } from "jsonwebtoken";
import { Role } from "@prisma/client";
import { z } from "zod";
import { env } from "../config/env.js";
import { authenticate } from "../middleware/auth.js";
import { prisma } from "../prisma.js";
import { AppError, asyncHandler } from "../utils/http.js";
import { toPublicUser } from "../utils/serializers.js";

export const authRouter = Router();

const matricRegex = /^\d{2}\/\d{3}[A-Za-z]{3}\/\d{3}$/;

const registerSchema = z.object({
  name: z.string().trim().min(2),
  matricNumber: z.string().trim().regex(matricRegex),
  email: z.string().trim().email(),
  password: z.string().min(8),
  role: z.literal("STUDENT").optional(),
});

const loginSchema = z.object({
  identifier: z.string().trim().min(1),
  password: z.string().min(1),
});

function signToken(userId: string, role: Role) {
  const options: SignOptions = { expiresIn: env.jwtExpiresIn as SignOptions["expiresIn"] };
  return jwt.sign({ userId, role }, env.jwtSecret, options);
}

authRouter.post(
  "/register",
  asyncHandler(async (req, res) => {
    const input = registerSchema.parse(req.body);
    const matricNumber = input.matricNumber.toUpperCase();
    const email = input.email.toLowerCase();

    const existingMatric = await prisma.user.findUnique({ where: { matricNumber } });
    if (existingMatric) {
      throw new AppError(409, "A student with this matric number already exists", "MATRIC_EXISTS");
    }

    const existingEmail = await prisma.user.findUnique({ where: { email } });
    if (existingEmail) {
      throw new AppError(409, "A user with this email address already exists", "EMAIL_EXISTS");
    }

    const passwordHash = await bcrypt.hash(input.password, 12);
    const user = await prisma.user.create({
      data: {
        name: input.name,
        matricNumber,
        email,
        passwordHash,
        role: "STUDENT",
      },
    });

    res.status(201).json({
      user: toPublicUser(user),
      token: signToken(user.id, user.role),
    });
  })
);

authRouter.post(
  "/login",
  asyncHandler(async (req, res) => {
    const input = loginSchema.parse(req.body);
    const normalizedIdentifier = input.identifier.toUpperCase();
    const isStudentLogin = matricRegex.test(normalizedIdentifier);

    const user = await prisma.user.findFirst({
      where: isStudentLogin
        ? { matricNumber: normalizedIdentifier, role: "STUDENT" }
        : { email: input.identifier.toLowerCase(), role: { in: ["ADMIN", "FACILITATOR"] } },
    });

    if (!user || !user.isActive) {
      throw new AppError(401, "Invalid credentials", "INVALID_CREDENTIALS");
    }

    const passwordMatches = await bcrypt.compare(input.password, user.passwordHash);
    if (!passwordMatches) {
      throw new AppError(401, "Invalid credentials", "INVALID_CREDENTIALS");
    }

    res.json({
      user: toPublicUser(user),
      token: signToken(user.id, user.role),
    });
  })
);

authRouter.post("/logout", authenticate, (_req, res) => {
  res.status(204).send();
});

authRouter.get(
  "/me",
  authenticate,
  asyncHandler(async (req, res) => {
    const user = await prisma.user.findUniqueOrThrow({ where: { id: req.user!.id } });
    res.json(toPublicUser(user));
  })
);
