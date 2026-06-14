// services/api.ts

const GAS_URL = process.env.NEXT_PUBLIC_GAS_URL || '';

async function gasGet(params: Record<string, string>) {
  const url = new URL(GAS_URL);
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));
  const res = await fetch(url.toString(), { next: { revalidate: 0 } });
  if (!res.ok) throw new Error('Network error');
  return res.json();
}

async function gasPost(body: Record<string, unknown>) {
  const res = await fetch(GAS_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error('Network error');
  return res.json();
}

// Auth
export const loginStudent = (username: string, password: string) =>
  gasGet({ action: 'login', username, password });

export const adminLogin = (username: string, password: string) =>
  gasGet({ action: 'adminLogin', username, password });

// Student
export const getStudentData = (username: string) =>
  gasGet({ action: 'getStudent', username });

export const getAllStudents = (token: string) =>
  gasGet({ action: 'getAllStudents', token });

export const addStudent = (data: Record<string, string>, token: string) =>
  gasPost({ action: 'addStudent', data, token });

export const updateStudent = (username: string, data: Record<string, string>, token: string) =>
  gasPost({ action: 'updateStudent', username, data, token });

export const deleteStudent = (username: string, token: string) =>
  gasPost({ action: 'deleteStudent', username, token });

export const changePassword = (username: string, oldPassword: string, newPassword: string) =>
  gasPost({ action: 'changePassword', username, oldPassword, newPassword });

// Attendance
export const getAttendance = (username: string) =>
  gasGet({ action: 'getAttendance', username });

export const updateAttendance = (username: string, date: string, status: string, token: string) =>
  gasPost({ action: 'updateAttendance', username, date, status, token });

// Notifications
export const getNotifications = (course: string) =>
  gasGet({ action: 'getNotifications', course });

export const sendNotification = (data: Record<string, string>, token: string) =>
  gasPost({ action: 'sendNotification', data, token });

// Materials
export const getStudyMaterials = (course: string) =>
  gasGet({ action: 'getMaterials', course });

export const uploadMaterial = (data: Record<string, string>, token: string) =>
  gasPost({ action: 'uploadMaterial', data, token });

// Tests
export const getMockTests = (course: string) =>
  gasGet({ action: 'getTests', course });

export const saveTestResult = (data: Record<string, unknown>) =>
  gasPost({ action: 'saveTestResult', data });

// Stats
export const getDashboardStats = (token: string) =>
  gasGet({ action: 'getDashboardStats', token });

// Certificate
export const issueCertificate = (username: string, link: string, token: string) =>
  gasPost({ action: 'issueCertificate', username, link, token });
