const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

async function fetchAPI(endpoint: string, options: RequestInit = {}) {
  const token = typeof window !== 'undefined' ? localStorage.getItem('pc_token') : null;
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(`${API_URL}${endpoint}`, { ...options, headers });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'API Error');
  return data;
}

export const api = {
  // Auth
  login: (email: string, password: string) => fetchAPI('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
  register: (data: Record<string, unknown>) => fetchAPI('/auth/register', { method: 'POST', body: JSON.stringify(data) }),
  getMe: () => fetchAPI('/auth/me'),

  // Courses
  getCourses: () => fetchAPI('/courses'),
  getStandards: () => fetchAPI('/courses/standards'),
  enroll: (courseId: number) => fetchAPI('/courses/enroll', { method: 'POST', body: JSON.stringify({ courseId }) }),
  getMyEnrollments: () => fetchAPI('/courses/my-enrollments'),

  // Students
  getStudents: (params?: string) => fetchAPI(`/students${params ? `?${params}` : ''}`),
  getStudent: (id: number) => fetchAPI(`/students/${id}`),
  updateStudent: (id: number, data: Record<string, unknown>) => fetchAPI(`/students/${id}`, { method: 'PUT', body: JSON.stringify(data) }),

  // Payments
  getPayments: () => fetchAPI('/payments'),
  getFees: (studentId?: number) => fetchAPI(`/payments/fees${studentId ? `?studentId=${studentId}` : ''}`),
  getPendingFees: () => fetchAPI('/payments/pending'),
  recordPayment: (data: Record<string, unknown>) => fetchAPI('/payments', { method: 'POST', body: JSON.stringify(data) }),

  // Progress
  getProgress: (studentId?: number) => fetchAPI(`/progress${studentId ? `?studentId=${studentId}` : ''}`),
  addProgress: (data: Record<string, unknown>) => fetchAPI('/progress', { method: 'POST', body: JSON.stringify(data) }),

  // Announcements
  getAnnouncements: () => fetchAPI('/announcements'),
  createAnnouncement: (data: Record<string, unknown>) => fetchAPI('/announcements', { method: 'POST', body: JSON.stringify(data) }),
  updateAnnouncement: (id: number, data: Record<string, unknown>) => fetchAPI(`/announcements/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteAnnouncement: (id: number) => fetchAPI(`/announcements/${id}`, { method: 'DELETE' }),

  // Calendar
  getCalendarEvents: (params?: string) => fetchAPI(`/calendar${params ? `?${params}` : ''}`),
  createCalendarEvent: (data: Record<string, unknown>) => fetchAPI('/calendar', { method: 'POST', body: JSON.stringify(data) }),
  deleteCalendarEvent: (id: number) => fetchAPI(`/calendar/${id}`, { method: 'DELETE' }),

  // Contact
  submitInquiry: (data: Record<string, unknown>) => fetchAPI('/contact', { method: 'POST', body: JSON.stringify(data) }),
  getInquiries: () => fetchAPI('/contact'),

  // Analytics
  getAnalyticsSummary: () => fetchAPI('/analytics/summary'),
  getAnalyticsByStandard: () => fetchAPI('/analytics/by-standard'),
};
