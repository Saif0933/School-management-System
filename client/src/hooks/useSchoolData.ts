import { useState, useEffect } from 'react';
import { Student, Teacher, AttendanceRecord, FeeRecord, SalaryRecord, DashboardStats } from '../types';
import { storageUtils } from '../utils/storage';
import { getCurrentDate } from '../utils/dateUtils';

export const useSchoolData = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
  const [fees, setFees] = useState<FeeRecord[]>([]);
  const [salaries, setSalaries] = useState<SalaryRecord[]>([]);

  // Load data from localStorage on component mount
  useEffect(() => {
    setStudents(storageUtils.getStudents());
    setTeachers(storageUtils.getTeachers());
    setAttendance(storageUtils.getAttendance());
    setFees(storageUtils.getFees());
    setSalaries(storageUtils.getSalaries());
  }, []);

  // Student operations
  const addStudent = (studentData: Omit<Student, 'id' | 'createdAt'>) => {
    const newStudent: Student = {
      ...studentData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    };
    const updatedStudents = [...students, newStudent];
    setStudents(updatedStudents);
    storageUtils.saveStudents(updatedStudents);
  };

  const updateStudent = (id: string, studentData: Omit<Student, 'id' | 'createdAt'>) => {
    const updatedStudents = students.map(student =>
      student.id === id ? { ...student, ...studentData } : student
    );
    setStudents(updatedStudents);
    storageUtils.saveStudents(updatedStudents);
  };

  const deleteStudent = (id: string) => {
    const updatedStudents = students.filter(student => student.id !== id);
    setStudents(updatedStudents);
    storageUtils.saveStudents(updatedStudents);
    
    // Also remove related attendance and fee records
    const updatedAttendance = attendance.filter(record => record.studentId !== id);
    setAttendance(updatedAttendance);
    storageUtils.saveAttendance(updatedAttendance);
    
    const updatedFees = fees.filter(record => record.studentId !== id);
    setFees(updatedFees);
    storageUtils.saveFees(updatedFees);
  };

  // Teacher operations
  const addTeacher = (teacherData: Omit<Teacher, 'id' | 'createdAt'>) => {
    const newTeacher: Teacher = {
      ...teacherData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    };
    const updatedTeachers = [...teachers, newTeacher];
    setTeachers(updatedTeachers);
    storageUtils.saveTeachers(updatedTeachers);
  };

  const updateTeacher = (id: string, teacherData: Omit<Teacher, 'id' | 'createdAt'>) => {
    const updatedTeachers = teachers.map(teacher =>
      teacher.id === id ? { ...teacher, ...teacherData } : teacher
    );
    setTeachers(updatedTeachers);
    storageUtils.saveTeachers(updatedTeachers);
  };

  const deleteTeacher = (id: string) => {
    const updatedTeachers = teachers.filter(teacher => teacher.id !== id);
    setTeachers(updatedTeachers);
    storageUtils.saveTeachers(updatedTeachers);
    
    // Also remove related attendance and salary records
    const updatedAttendance = attendance.filter(record => record.teacherId !== id);
    setAttendance(updatedAttendance);
    storageUtils.saveAttendance(updatedAttendance);
    
    const updatedSalaries = salaries.filter(record => record.teacherId !== id);
    setSalaries(updatedSalaries);
    storageUtils.saveSalaries(updatedSalaries);
  };

  // Attendance operations
  const markAttendance = (attendanceData: Omit<AttendanceRecord, 'id'>) => {
    const newAttendance: AttendanceRecord = {
      ...attendanceData,
      id: Date.now().toString()
    };
    const updatedAttendance = [...attendance, newAttendance];
    setAttendance(updatedAttendance);
    storageUtils.saveAttendance(updatedAttendance);
  };

  // Enhanced attendance counting functions
  const getAttendanceCount = (
    type: 'student' | 'teacher', 
    id?: string, 
    dateRange?: { start: string; end: string }
  ) => {
    let filteredAttendance = attendance;

    // Filter by type and id if provided
    if (type === 'student' && id) {
      filteredAttendance = filteredAttendance.filter(record => record.studentId === id);
    } else if (type === 'teacher' && id) {
      filteredAttendance = filteredAttendance.filter(record => record.teacherId === id);
    } else if (type === 'student') {
      filteredAttendance = filteredAttendance.filter(record => record.studentId);
    } else if (type === 'teacher') {
      filteredAttendance = filteredAttendance.filter(record => record.teacherId);
    }

    // Filter by date range if provided
    if (dateRange) {
      filteredAttendance = filteredAttendance.filter(record => 
        record.date >= dateRange.start && record.date <= dateRange.end
      );
    }

    const totalDays = filteredAttendance.length;
    const presentDays = filteredAttendance.filter(record => record.status === 'present').length;
    const absentDays = totalDays - presentDays;
    const attendancePercentage = totalDays > 0 ? (presentDays / totalDays) * 100 : 0;

    return {
      totalDays,
      presentDays,
      absentDays,
      attendancePercentage: Math.round(attendancePercentage * 100) / 100
    };
  };

  const getMonthlyAttendanceCount = (type: 'student' | 'teacher', month: number, year: number) => {
    const startDate = new Date(year, month - 1, 1).toISOString().split('T')[0];
    const endDate = new Date(year, month, 0).toISOString().split('T')[0];
    
    return getAttendanceCount(type, undefined, { start: startDate, end: endDate });
  };

  const getTodayAttendanceCount = (type: 'student' | 'teacher') => {
    const today = getCurrentDate();
    return getAttendanceCount(type, undefined, { start: today, end: today });
  };

  const getIndividualAttendanceStats = (type: 'student' | 'teacher', id: string) => {
    return getAttendanceCount(type, id);
  };

  const getAttendanceByDateRange = (
    type: 'student' | 'teacher',
    startDate: string,
    endDate: string
  ) => {
    return getAttendanceCount(type, undefined, { start: startDate, end: endDate });
  };

  const markBulkAttendance = (
    type: 'student' | 'teacher',
    date: string,
    attendanceList: Array<{ id: string; status: 'present' | 'absent' }>
  ) => {
    const newAttendanceRecords: AttendanceRecord[] = attendanceList.map((item, index) => ({
      id: (Date.now() + index).toString(),
      ...(type === 'student' ? { studentId: item.id } : { teacherId: item.id }),
      date,
      status: item.status
    }));

    const updatedAttendance = [...attendance, ...newAttendanceRecords];
    setAttendance(updatedAttendance);
    storageUtils.saveAttendance(updatedAttendance);
    
    return newAttendanceRecords.length;
  };

  // Fee operations
  const addFee = (feeData: Omit<FeeRecord, 'id' | 'createdAt'>) => {
    const newFee: FeeRecord = {
      ...feeData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    };
    const updatedFees = [...fees, newFee];
    setFees(updatedFees);
    storageUtils.saveFees(updatedFees);
  };

  const updateFee = (id: string, feeData: Omit<FeeRecord, 'id' | 'createdAt'>) => {
    const updatedFees = fees.map(fee =>
      fee.id === id ? { ...fee, ...feeData } : fee
    );
    setFees(updatedFees);
    storageUtils.saveFees(updatedFees);
  };

  const deleteFee = (id: string) => {
    const updatedFees = fees.filter(fee => fee.id !== id);
    setFees(updatedFees);
    storageUtils.saveFees(updatedFees);
  };

  // Salary operations
  const addSalary = (salaryData: Omit<SalaryRecord, 'id' | 'createdAt'>) => {
    const newSalary: SalaryRecord = {
      ...salaryData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    };
    const updatedSalaries = [...salaries, newSalary];
    setSalaries(updatedSalaries);
    storageUtils.saveSalaries(updatedSalaries);
  };

  const updateSalary = (id: string, salaryData: Omit<SalaryRecord, 'id' | 'createdAt'>) => {
    const updatedSalaries = salaries.map(salary =>
      salary.id === id ? { ...salary, ...salaryData } : salary
    );
    setSalaries(updatedSalaries);
    storageUtils.saveSalaries(updatedSalaries);
  };

  const deleteSalary = (id: string) => {
    const updatedSalaries = salaries.filter(salary => salary.id !== id);
    setSalaries(updatedSalaries);
    storageUtils.saveSalaries(updatedSalaries);
  };

  // Dashboard stats with enhanced attendance counting
  const getDashboardStats = (): DashboardStats => {
    const today = getCurrentDate();
    const todayAttendance = attendance.filter(record => record.date === today);
    
    return {
      totalStudents: students.length,
      totalTeachers: teachers.length,
      presentStudents: todayAttendance.filter(record => record.studentId && record.status === 'present').length,
      presentTeachers: todayAttendance.filter(record => record.teacherId && record.status === 'present').length,
      totalFeesPending: fees.reduce((sum, fee) => sum + fee.pendingAmount, 0),
      totalSalariesPending: teachers.reduce((sum, teacher) => {
        const paidSalaries = salaries
          .filter(salary => salary.teacherId === teacher.id)
          .reduce((total, salary) => total + salary.amount, 0);
        return sum + Math.max(0, teacher.monthlySalary - paidSalaries);
      }, 0)
    };
  };

  return {
    students,
    teachers,
    attendance,
    fees,
    salaries,
    addStudent,
    updateStudent,
    deleteStudent,
    addTeacher,
    updateTeacher,
    deleteTeacher,
    markAttendance,
    addFee,
    updateFee,
    deleteFee,
    addSalary,
    updateSalary,
    deleteSalary,
    getDashboardStats,
    // Enhanced attendance functions
    getAttendanceCount,
    getMonthlyAttendanceCount,
    getTodayAttendanceCount,
    getIndividualAttendanceStats,
    getAttendanceByDateRange,
    markBulkAttendance
  };
};