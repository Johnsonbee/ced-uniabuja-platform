import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import type { Role, User } from "@prisma/client";
import { prisma } from "../prisma.js";
import { env } from "../config/env.js";
import { AppError } from "../utils/http.js";

export type AuthUser = Pick<User, "id" | "role" | "name" | "email" | "matricNumber">;

declare global {
  namespace Express {
    interface Request {
      user?: AuthUser;
    }
  }
}

type JwtPayload = {
  userId: string;
  role: Role;
};

export async function authenticate(req: Request, _res: Response, next: NextFunction) {
  const header = req.header("authorization");
  const token = header?.startsWith("Bearer ") ? header.slice(7) : null;

  if (!token) {
    return next(new AppError(401, "Authentication required", "AUTH_REQUIRED"));
  }

  try {
    const payload = jwt.verify(token, env.jwtSecret) as JwtPayload;
    const user = await prisma.user.findUnique({
      where: { id: payload.userId },
      select: { id: true, role: true, name: true, email: true, matricNumber: true, isActive: true },
    });

    if (!user || !user.isActive) {
      return next(new AppError(401, "Invalid or inactive account", "INVALID_ACCOUNT"));
    }

    req.user = user;
    return next();
  } catch {
    return next(new AppError(401, "Invalid or expired token", "INVALID_TOKEN"));
  }
}

export function requireRole(...roles: Role[]) {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (!req.user) {
      return next(new AppError(401, "Authentication required", "AUTH_REQUIRED"));
    }

    if (!roles.includes(req.user.role)) {
      return next(new AppError(403, "You do not have access to this resource", "FORBIDDEN"));
    }

    return next();
  };
}
