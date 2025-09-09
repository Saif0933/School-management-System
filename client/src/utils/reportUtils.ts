import { Student, Teacher, AttendanceRecord, FeeRecord, SalaryRecord } from '../types';
import { formatDate } from './dateUtils';

export const downloadCSV = (data: any[], filename: string, headers: string[]) => {
  const csv = [
    headers.join(','),
    ...data.map(row => 
      headers.map(header => {
        const value = row[header.toLowerCase().replace(' ', '')];
        return typeof value === 'string' && value.includes(',') ? `"${value}"` : value;
      }).join(',')
    )
  ].join('\n');
  
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${filename}_${formatDate(new Date()).replace(/\//g, '-')}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.URL.revokeObjectURL(url);
};

export const generateStudentReport = (
  students: Student[], 
  attendance: AttendanceRecord[], 
  fees: FeeRecord[]
) => {
  const reportData = students.map(student => {
    const studentAttendance = attendance.filter(a => a.studentId === student.id);
    const studentFees = fees.find(f => f.studentId === student.id);
    
    return {
      name: student.name,
      class: student.class,
      section: student.section,
      rollnumber: student.rollNumber,
      totaldays: studentAttendance.length,
      presentdays: studentAttendance.filter(a => a.status === 'present').length,
      absentdays: studentAttendance.filter(a => a.status === 'absent').length,
      totalfee: studentFees?.totalFee || 0,
      paidamount: studentFees?.paidAmount || 0,
      pendingamount: studentFees?.pendingAmount || 0
    };
  });
  
  downloadCSV(
    reportData, 
    'student_report',
    ['Name', 'Class', 'Section', 'Roll Number', 'Total Days', 'Present Days', 'Absent Days', 'Total Fee', 'Paid Amount', 'Pending Amount']
  );
};

export const generateTeacherReport = (
  teachers: Teacher[], 
  attendance: AttendanceRecord[], 
  salaries: SalaryRecord[]
) => {
  const reportData = teachers.map(teacher => {
    const teacherAttendance = attendance.filter(a => a.teacherId === teacher.id);
    const teacherSalaries = salaries.filter(s => s.teacherId === teacher.id);
    const totalPaid = teacherSalaries.reduce((sum, s) => sum + s.amount, 0);
    
    return {
      name: teacher.name,
      subject: teacher.subject || 'N/A',
      monthlysalary: teacher.monthlySalary,
      totaldays: teacherAttendance.length,
      presentdays: teacherAttendance.filter(a => a.status === 'present').length,
      absentdays: teacherAttendance.filter(a => a.status === 'absent').length,
      totalpaid: totalPaid,
      pendingsalary: Math.max(0, teacher.monthlySalary - totalPaid)
    };
  });
  
  downloadCSV(
    reportData, 
    'teacher_report',
    ['Name', 'Subject', 'Monthly Salary', 'Total Days', 'Present Days', 'Absent Days', 'Total Paid', 'Pending Salary']
  );
};