import axios, { AxiosError, AxiosInstance } from 'axios'
import { AuthResponse, ApiError } from '@/types'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api'

class ApiService {
  private client: AxiosInstance

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    })

    // Request interceptor
    this.client.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('ced_token')
        if (token) {
          config.headers.Authorization = `Bearer ${token}`
        }
        return config
      },
      (error) => Promise.reject(error)
    )

    // Response interceptor
    this.client.interceptors.response.use(
      (response) => response,
      (error: AxiosError<ApiError>) => {
        if (error.response?.status === 401) {
          localStorage.removeItem('ced_token')
          localStorage.removeItem('ced_user')
          window.location.href = '/login'
        }
        return Promise.reject(error)
      }
    )
  }

  // Auth
  async login(credentials: { identifier: string; password: string }): Promise<AuthResponse> {
    const { data } = await this.client.post('/auth/login', credentials)
    return data
  }

  async logout(): Promise<void> {
    await this.client.post('/auth/logout')
    localStorage.removeItem('ced_token')
    localStorage.removeItem('ced_user')
  }

  async getMe(): Promise<AuthResponse['user']> {
    const { data } = await this.client.get('/auth/me')
    return data
  }

  // Student APIs
  async getStudentCourses() {
    const { data } = await this.client.get('/student/courses')
    return data
  }

  async getStudentRegistrations() {
    const { data } = await this.client.get('/student/registrations')
    return data
  }

  async getStudentBatch() {
    const { data } = await this.client.get('/student/batch')
    return data
  }

  async getStudentAttendance() {
    const { data } = await this.client.get('/student/attendance')
    return data
  }

  async getStudentScores() {
    const { data } = await this.client.get('/student/scores')
    return data
  }

  async registerForOffering(offeringId: string) {
    const { data } = await this.client.post('/student/register-offering', { offeringId })
    return data
  }

  async markAttendance(code: string) {
    const { data } = await this.client.post('/student/mark-attendance', { code })
    return data
  }

  // Facilitator APIs
  async getFacilitatorOfferings() {
    const { data } = await this.client.get('/facilitator/offerings')
    return data
  }

  async getOfferingStudents(offeringId: string) {
    const { data } = await this.client.get(`/facilitator/offerings/${offeringId}/students`)
    return data
  }

  async openAttendance(offeringId: string) {
    const { data } = await this.client.post(`/facilitator/offerings/${offeringId}/open-attendance`)
    return data
  }

  async submitAttendance(offeringId: string, attendanceData: any[]) {
    const { data } = await this.client.post(`/facilitator/offerings/${offeringId}/attendance`, { attendanceData })
    return data
  }

  async submitScores(offeringId: string, scores: any[]) {
    const { data } = await this.client.post(`/facilitator/offerings/${offeringId}/scores`, { scores })
    return data
  }

  // Admin APIs
  async getAdminDashboard() {
    const { data } = await this.client.get('/admin/dashboard')
    return data
  }

  async getCourses() {
    const { data } = await this.client.get('/admin/courses')
    return data
  }

  async createCourse(courseData: any) {
    const { data } = await this.client.post('/admin/courses', courseData)
    return data
  }

  async updateCourse(id: string, courseData: any) {
    const { data } = await this.client.patch(`/admin/courses/${id}`, courseData)
    return data
  }

  async getBatches() {
    const { data } = await this.client.get('/admin/batches')
    return data
  }

  async createBatch(batchData: any) {
    const { data } = await this.client.post('/admin/batches', batchData)
    return data
  }

  async updateBatch(id: string, batchData: any) {
    const { data } = await this.client.patch(`/admin/batches/${id}`, batchData)
    return data
  }

  async getOfferings() {
    const { data } = await this.client.get('/admin/offerings')
    return data
  }

  async createOffering(offeringData: any) {
    const { data } = await this.client.post('/admin/offerings', offeringData)
    return data
  }

  async updateOffering(id: string, offeringData: any) {
    const { data } = await this.client.patch(`/admin/offerings/${id}`, offeringData)
    return data
  }

  async getStudents() {
    const { data } = await this.client.get('/admin/students')
    return data
  }

  async getFacilitators() {
    const { data } = await this.client.get('/admin/facilitators')
    return data
  }

  async createFacilitator(facilitatorData: any) {
    const { data } = await this.client.post('/admin/facilitators', facilitatorData)
    return data
  }

  async getAdminAttendance() {
    const { data } = await this.client.get('/admin/attendance')
    return data
  }

  async getAdminScores() {
    const { data } = await this.client.get('/admin/scores')
    return data
  }

  async getAnalytics() {
    const { data } = await this.client.get('/admin/analytics')
    return data
  }

  // Generic request method
  async request<T>(method: string, url: string, data?: any): Promise<T> {
    const response = await this.client.request<T>({ method, url, data })
    return response.data
  }
}

export const api = new ApiService()
export default api
