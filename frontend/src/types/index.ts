export interface User {
  id: string;
  name: string;
  email?: string;
  matricNumber?: string;
  role: 'ADMIN' | 'FACILITATOR' | 'STUDENT';
  phone?: string;
  specialization?: string;
  createdAt: string;
}

export interface Course {
  id: string;
  name: string;
  description: string;
  category: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export type BatchStatus = 'UPCOMING' | 'OPEN' | 'ACTIVE' | 'COMPLETED' | 'ARCHIVED';

export interface Batch {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  registrationOpens: string;
  registrationCloses: string;
  status: BatchStatus;
  createdAt: string;
  updatedAt: string;
}

export type OfferingStatus = 'open_for_registration' | 'in_progress' | 'completed' | 'cancelled' | 'full' | 'upcoming';

export interface CourseOffering {
  id: string;
  courseId: string;
  batchId: string;
  facilitatorId: string;
  schedule: string;
  venue: string;
  startDate: string;
  endDate: string;
  capacity: number | null;
  enrolledCount: number;
  status: OfferingStatus;
  activeAttendanceCode?: string | null;
  currentSessionTime?: string | null;
  course?: Course;
  batch?: Batch;
  facilitator?: User;
  createdAt: string;
  updatedAt: string;
}

export interface Registration {
  id: string;
  studentId: string;
  offeringId: string;
  status: 'active' | 'dropped' | 'completed';
  createdAt: string;
  offering?: CourseOffering;
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  offeringId: string;
  sessionDate: string;
  status: 'present' | 'absent' | 'late';
  markedAt: string;
  markedBy: string;
  codeUsed?: string;
  offering?: CourseOffering;
}

export interface Score {
  id: string;
  studentId: string;
  offeringId: string;
  project: number | null;
  assessment: number | null;
  attendance: number | null;
  total: number | null;
  published: boolean;
  createdAt: string;
  updatedAt: string;
  offering?: CourseOffering;
  student?: User;
}

export interface AnalyticsData {
  totalStudents: number;
  totalFacilitators: number;
  totalOfferings: number;
  totalBatches: number;
  activeBatches: number;
  completionRate: number;
  averageAttendance: number;
  enrollmentTrend: { month: string; count: number }[];
  coursePopularity: { courseName: string; enrollments: number }[];
  batchPerformance: { batchName: string; avgScore: number; attendanceRate: number }[];
}

export interface LoginCredentials {
  identifier: string; // email for admin/facilitator, matricNumber for student
  password: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface ApiError {
  message: string;
  code?: string;
  status?: number;
}
