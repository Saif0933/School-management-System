import { Student, Teacher, AttendanceRecord, FeeRecord, SalaryRecord } from '../types';

const STORAGE_KEYS = {
  STUDENTS: 'school_students',
  TEACHERS: 'school_teachers',
  ATTENDANCE: 'school_attendance',
  FEES: 'school_fees',
  SALARIES: 'school_salaries',
};

export const storageUtils = {
  // Students
  getStudents: (): Student[] => {
    const data = localStorage.getItem(STORAGE_KEYS.STUDENTS);
    return data ? JSON.parse(data) : [];
  },
  
  saveStudents: (students: Student[]) => {
    localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(students));
  },
  
  // Teachers
  getTeachers: (): Teacher[] => {
    const data = localStorage.getItem(STORAGE_KEYS.TEACHERS);
    return data ? JSON.parse(data) : [];
  },
  
  saveTeachers: (teachers: Teacher[]) => {
    localStorage.setItem(STORAGE_KEYS.TEACHERS, JSON.stringify(teachers));
  },
  
  // Attendance
  getAttendance: (): AttendanceRecord[] => {
    const data = localStorage.getItem(STORAGE_KEYS.ATTENDANCE);
    return data ? JSON.parse(data) : [];
  },
  
  saveAttendance: (attendance: AttendanceRecord[]) => {
    localStorage.setItem(STORAGE_KEYS.ATTENDANCE, JSON.stringify(attendance));
  },
  
  // Fees
  getFees: (): FeeRecord[] => {
    const data = localStorage.getItem(STORAGE_KEYS.FEES);
    return data ? JSON.parse(data) : [];
  },
  
  saveFees: (fees: FeeRecord[]) => {
    localStorage.setItem(STORAGE_KEYS.FEES, JSON.stringify(fees));
  },
  
  // Salaries
  getSalaries: (): SalaryRecord[] => {
    const data = localStorage.getItem(STORAGE_KEYS.SALARIES);
    return data ? JSON.parse(data) : [];
  },
  
  saveSalaries: (salaries: SalaryRecord[]) => {
    localStorage.setItem(STORAGE_KEYS.SALARIES, JSON.stringify(salaries));
  },
};