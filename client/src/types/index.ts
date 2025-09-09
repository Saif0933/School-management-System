export interface Student {
  id: string;
  fullName: string;
  class:number;
  section: string;
  rollNumber: string;
  dateOfBirth?: string;
  parentContact?: string;
  address?: string;
  enrollmentDate: string;
  createdAt: string;
}

export interface Teacher {
  id: string,
  fullName: string,
  subject?: string,
  qualifications?: string;
  contactNumber?: string;
  address?: string;
  joiningDate: string;
  monthlySalary: number;
  email?: string;
  createdAt: string;
}

export interface AttendanceRecord {
  id: string;
  studentId?: string;
  teacherId?: string;
  date: string;
  status: 'present' | 'absent';
  remarks?: string;
}

export interface FeeRecord {
  id: string;
  studentId: string;
  totalFee: number;
  paidAmount: number;
  pendingAmount: number;
  paymentDate?: string;
  paymentMethod?: string;
  remarks?: string;
  academicYear: string;
  createdAt: string;
}

export interface SalaryRecord {
  id: string;
  teacherId: string;
  amount: number;
  paymentDate: string;
  month: string;
  year: string;
  paymentMethod?: string;
  remarks?: string;
  createdAt: string;
}

export interface DashboardStats {
  totalStudents: number;
  totalTeachers: number;
  presentStudents: number;
  presentTeachers: number;
  totalFeesPending: number;
  totalSalariesPending: number;
}

// Profile view types
export interface ProfileViewProps {
  onBack: () => void;
  onEdit: (item: Student | Teacher) => void;
}

export interface StudentProfileData extends Student {
  attendanceStats: {
    totalDays: number;
    presentDays: number;
    absentDays: number;
    attendancePercentage: number;
  };
  feeStats: {
    totalFees: number;
    totalPaid: number;
    totalPending: number;
    paymentPercentage: number;
  };
  recentActivity: AttendanceRecord[];
}

export interface TeacherProfileData extends Teacher {
  attendanceStats: {
    totalDays: number;
    presentDays: number;
    absentDays: number;
    attendancePercentage: number;
  };
  salaryStats: {
    totalPaid: number;
    monthsPaid: number;
    pendingSalary: number;
    yearsOfService: number;
  };
  recentActivity: AttendanceRecord[];
}