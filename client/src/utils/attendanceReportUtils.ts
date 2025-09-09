import { Student, Teacher, AttendanceRecord } from '../types';
import { formatDate } from './dateUtils';

export const downloadCSV = (data: any[], filename: string, headers: string[]) => {
  const csv = [
    headers.join(','),
    ...data.map(row => 
      headers.map(header => {
        const key = header.toLowerCase().replace(/\s+/g, '');
        const value = row[key];
        return typeof value === 'string' && value.includes(',') ? `"${value}"` : value || '';
      }).join(',')
    )
  ].join('\n');
  
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${filename}_${formatDate(new Date()).replace(/\//g, '-')}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.URL.revokeObjectURL(url);
};

export const generateAttendanceReport = (
  students: Student[],
  teachers: Teacher[],
  attendance: AttendanceRecord[],
  type: 'student' | 'teacher',
  reportType: 'daily' | 'monthly' | 'overall' | 'individual',
  options?: {
    selectedDate?: string;
    month?: number;
    year?: number;
    individualId?: string;
    dateRange?: { start: string; end: string };
  }
) => {
  const items = type === 'student' ? students : teachers;
  
  switch (reportType) {
    case 'daily':
      return generateDailyAttendanceReport(items, attendance, type, options?.selectedDate);
    case 'monthly':
      return generateMonthlyAttendanceReport(items, attendance, type, options?.month, options?.year);
    case 'overall':
      return generateOverallAttendanceReport(items, attendance, type);
    case 'individual':
      return generateIndividualAttendanceReport(items, attendance, type, options?.individualId);
    default:
      return generateOverallAttendanceReport(items, attendance, type);
  }
};

const generateDailyAttendanceReport = (
  items: (Student | Teacher)[],
  attendance: AttendanceRecord[],
  type: 'student' | 'teacher',
  selectedDate?: string
) => {
  const date = selectedDate || new Date().toISOString().split('T')[0];
  const dailyAttendance = attendance.filter(a => a.date === date);
  
  const reportData = items.map(item => {
    const attendanceRecord = dailyAttendance.find(a => 
      type === 'student' ? a.studentId === item.id : a.teacherId === item.id
    );
    
    const baseData = {
      name: item.name,
      date: formatDate(date),
      status: attendanceRecord?.status || 'Not Marked',
      remarks: attendanceRecord?.remarks || ''
    };
    
    if (type === 'student') {
      const student = item as Student;
      return {
        ...baseData,
        class: student.class,
        section: student.section,
        rollnumber: student.rollNumber
      };
    } else {
      const teacher = item as Teacher;
      return {
        ...baseData,
        subject: teacher.subject || 'N/A',
        qualification: teacher.qualification || 'N/A'
      };
    }
  });
  
  const headers = type === 'student' 
    ? ['Name', 'Class', 'Section', 'Roll Number', 'Date', 'Status', 'Remarks']
    : ['Name', 'Subject', 'Qualification', 'Date', 'Status', 'Remarks'];
  
  downloadCSV(reportData, `${type}_daily_attendance_${date}`, headers);
};

const generateMonthlyAttendanceReport = (
  items: (Student | Teacher)[],
  attendance: AttendanceRecord[],
  type: 'student' | 'teacher',
  month?: number,
  year?: number
) => {
  const currentDate = new Date();
  const targetMonth = month || currentDate.getMonth() + 1;
  const targetYear = year || currentDate.getFullYear();
  
  const monthlyAttendance = attendance.filter(a => {
    const recordDate = new Date(a.date);
    return recordDate.getMonth() + 1 === targetMonth && recordDate.getFullYear() === targetYear;
  });
  
  const reportData = items.map(item => {
    const itemAttendance = monthlyAttendance.filter(a => 
      type === 'student' ? a.studentId === item.id : a.teacherId === item.id
    );
    
    const totalDays = itemAttendance.length;
    const presentDays = itemAttendance.filter(a => a.status === 'present').length;
    const absentDays = totalDays - presentDays;
    const attendancePercentage = totalDays > 0 ? Math.round((presentDays / totalDays) * 100) : 0;
    
    const baseData = {
      name: item.name,
      month: `${targetMonth}/${targetYear}`,
      totaldays: totalDays,
      presentdays: presentDays,
      absentdays: absentDays,
      attendancepercentage: `${attendancePercentage}%`
    };
    
    if (type === 'student') {
      const student = item as Student;
      return {
        ...baseData,
        class: student.class,
        section: student.section,
        rollnumber: student.rollNumber
      };
    } else {
      const teacher = item as Teacher;
      return {
        ...baseData,
        subject: teacher.subject || 'N/A',
        monthlysalary: teacher.monthlySalary
      };
    }
  });
  
  const headers = type === 'student' 
    ? ['Name', 'Class', 'Section', 'Roll Number', 'Month', 'Total Days', 'Present Days', 'Absent Days', 'Attendance Percentage']
    : ['Name', 'Subject', 'Monthly Salary', 'Month', 'Total Days', 'Present Days', 'Absent Days', 'Attendance Percentage'];
  
  downloadCSV(reportData, `${type}_monthly_attendance_${targetMonth}_${targetYear}`, headers);
};

const generateOverallAttendanceReport = (
  items: (Student | Teacher)[],
  attendance: AttendanceRecord[],
  type: 'student' | 'teacher'
) => {
  const reportData = items.map(item => {
    const itemAttendance = attendance.filter(a => 
      type === 'student' ? a.studentId === item.id : a.teacherId === item.id
    );
    
    const totalDays = itemAttendance.length;
    const presentDays = itemAttendance.filter(a => a.status === 'present').length;
    const absentDays = totalDays - presentDays;
    const attendancePercentage = totalDays > 0 ? Math.round((presentDays / totalDays) * 100) : 0;
    
    // Get first and last attendance dates
    const sortedDates = itemAttendance.map(a => a.date).sort();
    const firstDate = sortedDates.length > 0 ? formatDate(sortedDates[0]) : 'N/A';
    const lastDate = sortedDates.length > 0 ? formatDate(sortedDates[sortedDates.length - 1]) : 'N/A';
    
    const baseData = {
      name: item.name,
      totaldays: totalDays,
      presentdays: presentDays,
      absentdays: absentDays,
      attendancepercentage: `${attendancePercentage}%`,
      firstattendance: firstDate,
      lastattendance: lastDate
    };
    
    if (type === 'student') {
      const student = item as Student;
      return {
        ...baseData,
        class: student.class,
        section: student.section,
        rollnumber: student.rollNumber,
        enrollmentdate: formatDate(student.enrollmentDate)
      };
    } else {
      const teacher = item as Teacher;
      return {
        ...baseData,
        subject: teacher.subject || 'N/A',
        qualification: teacher.qualification || 'N/A',
        monthlysalary: teacher.monthlySalary,
        joiningdate: formatDate(teacher.joiningDate)
      };
    }
  });
  
  const headers = type === 'student' 
    ? ['Name', 'Class', 'Section', 'Roll Number', 'Enrollment Date', 'Total Days', 'Present Days', 'Absent Days', 'Attendance Percentage', 'First Attendance', 'Last Attendance']
    : ['Name', 'Subject', 'Qualification', 'Monthly Salary', 'Joining Date', 'Total Days', 'Present Days', 'Absent Days', 'Attendance Percentage', 'First Attendance', 'Last Attendance'];
  
  downloadCSV(reportData, `${type}_overall_attendance_report`, headers);
};

const generateIndividualAttendanceReport = (
  items: (Student | Teacher)[],
  attendance: AttendanceRecord[],
  type: 'student' | 'teacher',
  individualId?: string
) => {
  if (!individualId) return;
  
  const individual = items.find(item => item.id === individualId);
  if (!individual) return;
  
  const individualAttendance = attendance.filter(a => 
    type === 'student' ? a.studentId === individualId : a.teacherId === individualId
  ).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  
  const reportData = individualAttendance.map(record => ({
    name: individual.name,
    date: formatDate(record.date),
    status: record.status,
    remarks: record.remarks || ''
  }));
  
  const headers = ['Name', 'Date', 'Status', 'Remarks'];
  
  downloadCSV(reportData, `${type}_individual_attendance_${individual.name.replace(/\s+/g, '_')}`, headers);
};

export const generateDetailedAttendanceReport = (
  students: Student[],
  teachers: Teacher[],
  attendance: AttendanceRecord[],
  type: 'student' | 'teacher'
) => {
  const items = type === 'student' ? students : teachers;
  
  // Create a comprehensive report with all attendance records
  const reportData: any[] = [];
  
  attendance
    .filter(a => type === 'student' ? a.studentId : a.teacherId)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .forEach(record => {
      const individual = items.find(item => 
        item.id === (type === 'student' ? record.studentId : record.teacherId)
      );
      
      if (individual) {
        const baseData = {
          name: individual.name,
          date: formatDate(record.date),
          status: record.status,
          remarks: record.remarks || ''
        };
        
        if (type === 'student') {
          const student = individual as Student;
          reportData.push({
            ...baseData,
            class: student.class,
            section: student.section,
            rollnumber: student.rollNumber
          });
        } else {
          const teacher = individual as Teacher;
          reportData.push({
            ...baseData,
            subject: teacher.subject || 'N/A',
            qualification: teacher.qualification || 'N/A'
          });
        }
      }
    });
  
  const headers = type === 'student' 
    ? ['Name', 'Class', 'Section', 'Roll Number', 'Date', 'Status', 'Remarks']
    : ['Name', 'Subject', 'Qualification', 'Date', 'Status', 'Remarks'];
  
  downloadCSV(reportData, `${type}_detailed_attendance_report`, headers);
};