import React, { useState } from 'react';
import { Users, Calendar, CreditCard, TrendingUp, Download, Eye, Edit2, Trash2 } from 'lucide-react';
import { Student, AttendanceRecord, FeeRecord } from '../../types';
import { Card } from '../UI/Card';
import { Button } from '../UI/Button';
import { Table } from '../UI/Table';
import { ClassSectionFilter } from './ClassSectionFilter';
import { formatDate } from '../../utils/dateUtils';

interface ClassSectionViewProps {
  students: Student[];
  attendance: AttendanceRecord[];
  fees: FeeRecord[];
  onViewStudent: (student: Student) => void;
  onEditStudent: (student: Student) => void;
  onDeleteStudent: (id: string) => void;
}

export const ClassSectionView: React.FC<ClassSectionViewProps> = ({
  students,
  attendance,
  fees,
  onViewStudent,
  onEditStudent,
  onDeleteStudent
}) => {
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedSection, setSelectedSection] = useState('');

  // Filter students based on selected class and section
  const filteredStudents = students.filter(student => 
    (!selectedClass || student.class === selectedClass) &&
    (!selectedSection || student.section === selectedSection)
  );

  // Calculate statistics for filtered students
  const calculateStats = () => {
    const totalStudents = filteredStudents.length;
    const today = new Date().toISOString().split('T')[0];
    
    const todayAttendance = attendance.filter(a => 
      a.date === today && 
      filteredStudents.some(s => s.id === a.studentId)
    );
    
    const presentToday = todayAttendance.filter(a => a.status === 'present').length;
    const absentToday = todayAttendance.filter(a => a.status === 'absent').length;
    const notMarkedToday = totalStudents - todayAttendance.length;
    
    const totalFees = fees
      .filter(f => filteredStudents.some(s => s.id === f.studentId))
      .reduce((sum, fee) => sum + fee.totalFee, 0);
    
    const totalPaid = fees
      .filter(f => filteredStudents.some(s => s.id === f.studentId))
      .reduce((sum, fee) => sum + fee.paidAmount, 0);
    
    const totalPending = fees
      .filter(f => filteredStudents.some(s => s.id === f.studentId))
      .reduce((sum, fee) => sum + fee.pendingAmount, 0);

    // Overall attendance calculation
    const studentAttendance = attendance.filter(a => 
      filteredStudents.some(s => s.id === a.studentId)
    );
    const totalAttendanceRecords = studentAttendance.length;
    const totalPresent = studentAttendance.filter(a => a.status === 'present').length;
    const overallAttendanceRate = totalAttendanceRecords > 0 
      ? Math.round((totalPresent / totalAttendanceRecords) * 100) 
      : 0;

    return {
      totalStudents,
      presentToday,
      absentToday,
      notMarkedToday,
      totalFees,
      totalPaid,
      totalPending,
      overallAttendanceRate
    };
  };

  const stats = calculateStats();

  // Get individual student statistics
  const getStudentStats = (student: Student) => {
    const studentAttendance = attendance.filter(a => a.studentId === student.id);
    const totalDays = studentAttendance.length;
    const presentDays = studentAttendance.filter(a => a.status === 'present').length;
    const attendanceRate = totalDays > 0 ? Math.round((presentDays / totalDays) * 100) : 0;
    
    const studentFee = fees.find(f => f.studentId === student.id);
    const feeStatus = studentFee 
      ? studentFee.pendingAmount === 0 ? 'Paid' : 'Pending'
      : 'No Record';
    
    return { attendanceRate, feeStatus, totalDays, presentDays };
  };

  const columns = [
    { key: 'rollNumber', label: 'Roll No.' },
    { key: 'name', label: 'Student Name' },
    { 
      key: 'attendance', 
      label: 'Attendance Rate',
      render: (_: any, student: Student) => {
        const stats = getStudentStats(student);
        return (
          <div className="flex items-center space-x-2">
            <span className={`font-medium ${
              stats.attendanceRate >= 80 ? 'text-green-600' :
              stats.attendanceRate >= 60 ? 'text-yellow-600' : 'text-red-600'
            }`}>
              {stats.attendanceRate}%
            </span>
            <span className="text-xs text-gray-500">
              ({stats.presentDays}/{stats.totalDays})
            </span>
          </div>
        );
      }
    },
    { 
      key: 'feeStatus', 
      label: 'Fee Status',
      render: (_: any, student: Student) => {
        const stats = getStudentStats(student);
        const studentFee = fees.find(f => f.studentId === student.id);
        return (
          <div>
            <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
              stats.feeStatus === 'Paid' ? 'bg-green-100 text-green-800' :
              stats.feeStatus === 'Pending' ? 'bg-red-100 text-red-800' :
              'bg-gray-100 text-gray-800'
            }`}>
              {stats.feeStatus}
            </span>
            {studentFee && studentFee.pendingAmount > 0 && (
              <div className="text-xs text-red-600 mt-1">
                ₹{studentFee.pendingAmount.toLocaleString()} pending
              </div>
            )}
          </div>
        );
      }
    },
    { key: 'parentContact', label: 'Parent Contact' },
    { 
      key: 'enrollmentDate', 
      label: 'Enrollment Date',
      render: (value: string) => formatDate(value)
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (_: any, student: Student) => (
        <div className="flex space-x-2">
          <button
            onClick={() => onViewStudent(student)}
            className="p-1 text-green-600 hover:text-green-800 hover:bg-green-50 rounded"
            title="View Profile"
          >
            <Eye className="w-4 h-4" />
          </button>
          <button
            onClick={() => onEditStudent(student)}
            className="p-1 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded"
            title="Edit Student"
          >
            <Edit2 className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDeleteStudent(student.id)}
            className="p-1 text-red-600 hover:text-red-800 hover:bg-red-50 rounded"
            title="Delete Student"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      )
    }
  ];

  const handleDownloadClassReport = () => {
    const reportData = filteredStudents.map(student => {
      const studentStats = getStudentStats(student);
      const studentFee = fees.find(f => f.studentId === student.id);
      
      return {
        rollNumber: student.rollNumber,
        name: student.name,
        class: student.class,
        section: student.section,
        attendanceRate: `${studentStats.attendanceRate}%`,
        totalDays: studentStats.totalDays,
        presentDays: studentStats.presentDays,
        absentDays: studentStats.totalDays - studentStats.presentDays,
        totalFee: studentFee?.totalFee || 0,
        paidAmount: studentFee?.paidAmount || 0,
        pendingAmount: studentFee?.pendingAmount || 0,
        parentContact: student.parentContact || '',
        enrollmentDate: formatDate(student.enrollmentDate)
      };
    });

    const csv = [
      'Roll Number,Name,Class,Section,Attendance Rate,Total Days,Present Days,Absent Days,Total Fee,Paid Amount,Pending Amount,Parent Contact,Enrollment Date',
      ...reportData.map(row => 
        `${row.rollNumber},${row.name},${row.class},${row.section},${row.attendanceRate},${row.totalDays},${row.presentDays},${row.absentDays},${row.totalFee},${row.paidAmount},${row.pendingAmount},${row.parentContact},${row.enrollmentDate}`
      )
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const fileName = selectedClass && selectedSection 
      ? `class_${selectedClass}_section_${selectedSection}_report`
      : selectedClass 
        ? `class_${selectedClass}_report`
        : 'all_students_report';
    a.download = `${fileName}_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Class and Section Filter */}
      <ClassSectionFilter
        students={students}
        selectedClass={selectedClass}
        selectedSection={selectedSection}
        onClassChange={setSelectedClass}
        onSectionChange={setSelectedSection}
      />

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-blue-50 border-blue-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-blue-700">Total Students</p>
              <p className="text-3xl font-bold text-blue-900">{stats.totalStudents}</p>
              <p className="text-xs text-blue-600 mt-1">
                {selectedClass && selectedSection 
                  ? `Class ${selectedClass} - ${selectedSection}`
                  : selectedClass 
                    ? `Class ${selectedClass}`
                    : 'All Classes'
                }
              </p>
            </div>
            <Users className="w-8 h-8 text-blue-600" />
          </div>
        </Card>

        <Card className="bg-green-50 border-green-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-green-700">Present Today</p>
              <p className="text-3xl font-bold text-green-900">{stats.presentToday}</p>
              <p className="text-xs text-green-600 mt-1">
                {stats.totalStudents > 0 
                  ? `${Math.round((stats.presentToday / stats.totalStudents) * 100)}% attendance`
                  : 'No students'
                }
              </p>
            </div>
            <Calendar className="w-8 h-8 text-green-600" />
          </div>
        </Card>

        <Card className="bg-red-50 border-red-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-red-700">Absent Today</p>
              <p className="text-3xl font-bold text-red-900">{stats.absentToday}</p>
              <p className="text-xs text-red-600 mt-1">
                {stats.notMarkedToday > 0 && `${stats.notMarkedToday} not marked`}
              </p>
            </div>
            <Calendar className="w-8 h-8 text-red-600" />
          </div>
        </Card>

        <Card className="bg-purple-50 border-purple-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-purple-700">Overall Attendance</p>
              <p className="text-3xl font-bold text-purple-900">{stats.overallAttendanceRate}%</p>
              <p className="text-xs text-purple-600 mt-1">Class average</p>
            </div>
            <TrendingUp className="w-8 h-8 text-purple-600" />
          </div>
        </Card>
      </div>

      {/* Fee Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-yellow-50 border-yellow-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-yellow-700">Total Fees</p>
              <p className="text-2xl font-bold text-yellow-900">₹{stats.totalFees.toLocaleString()}</p>
            </div>
            <CreditCard className="w-6 h-6 text-yellow-600" />
          </div>
        </Card>

        <Card className="bg-green-50 border-green-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-green-700">Fees Collected</p>
              <p className="text-2xl font-bold text-green-900">₹{stats.totalPaid.toLocaleString()}</p>
            </div>
            <CreditCard className="w-6 h-6 text-green-600" />
          </div>
        </Card>

        <Card className="bg-red-50 border-red-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-red-700">Pending Fees</p>
              <p className="text-2xl font-bold text-red-900">₹{stats.totalPending.toLocaleString()}</p>
            </div>
            <CreditCard className="w-6 h-6 text-red-600" />
          </div>
        </Card>
      </div>

      {/* Students Table */}
      <Card
        title={`Students ${selectedClass ? `- Class ${selectedClass}` : ''}${selectedSection ? ` Section ${selectedSection}` : ''}`}
        action={
          <Button
            variant="outline"
            size="sm"
            onClick={handleDownloadClassReport}
            disabled={filteredStudents.length === 0}
          >
            <Download className="w-4 h-4 mr-2" />
            Download Report
          </Button>
        }
      >
        {filteredStudents.length > 0 ? (
          <Table columns={columns} data={filteredStudents} />
        ) : (
          <div className="text-center py-12">
            <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-medium text-gray-900 mb-2">No Students Found</h3>
            <p className="text-gray-500">
              {selectedClass || selectedSection 
                ? 'No students found for the selected class and section.'
                : 'No students have been added yet.'
              }
            </p>
          </div>
        )}
      </Card>
    </div>
  );
};