import React from 'react';
import { Users, Check, X, TrendingUp, Calendar, BarChart3 } from 'lucide-react';
import { Card } from '../UI/Card';
import { AttendanceRecord, Student, Teacher } from '../../types';

interface AttendanceStatsProps {
  students?: Student[];
  teachers?: Teacher[];
  attendance: AttendanceRecord[];
  type: 'student' | 'teacher';
  selectedDate: string;
}

export const AttendanceStats: React.FC<AttendanceStatsProps> = ({
  students = [],
  teachers = [],
  attendance,
  type,
  selectedDate
}) => {
  const items = type === 'student' ? students : teachers;
  
  // Calculate comprehensive attendance statistics
  const calculateStats = () => {
    const totalItems = items.length;
    
    // Today's attendance
    const todayAttendance = attendance.filter(a => a.date === selectedDate);
    const todayPresent = todayAttendance.filter(a => a.status === 'present').length;
    const todayAbsent = todayAttendance.filter(a => a.status === 'absent').length;
    const todayPending = totalItems - todayAttendance.length;
    
    // Overall statistics
    const typeAttendance = attendance.filter(a => 
      type === 'student' ? a.studentId : a.teacherId
    );
    const totalPresent = typeAttendance.filter(a => a.status === 'present').length;
    const totalAbsent = typeAttendance.filter(a => a.status === 'absent').length;
    const totalRecords = typeAttendance.length;
    
    // Calculate attendance rate
    const attendanceRate = totalRecords > 0 ? (totalPresent / totalRecords) * 100 : 0;
    const todayRate = totalItems > 0 ? (todayPresent / totalItems) * 100 : 0;
    
    // Monthly statistics
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    const monthlyAttendance = typeAttendance.filter(a => {
      const recordDate = new Date(a.date);
      return recordDate.getMonth() === currentMonth && recordDate.getFullYear() === currentYear;
    });
    const monthlyPresent = monthlyAttendance.filter(a => a.status === 'present').length;
    const monthlyTotal = monthlyAttendance.length;
    const monthlyRate = monthlyTotal > 0 ? (monthlyPresent / monthlyTotal) * 100 : 0;
    
    return {
      totalItems,
      todayPresent,
      todayAbsent,
      todayPending,
      todayRate,
      totalPresent,
      totalAbsent,
      totalRecords,
      attendanceRate,
      monthlyRate,
      monthlyPresent,
      monthlyTotal
    };
  };

  const stats = calculateStats();

  const statCards = [
    {
      title: `Total ${type === 'student' ? 'Students' : 'Teachers'}`,
      value: stats.totalItems,
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200'
    },
    {
      title: 'Present Today',
      value: stats.todayPresent,
      subtitle: `${Math.round(stats.todayRate)}% of total`,
      icon: Check,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200'
    },
    {
      title: 'Absent Today',
      value: stats.todayAbsent,
      subtitle: `${stats.todayPending} pending`,
      icon: X,
      color: 'text-red-600',
      bgColor: 'bg-red-50',
      borderColor: 'border-red-200'
    },
    {
      title: 'Overall Rate',
      value: `${Math.round(stats.attendanceRate)}%`,
      subtitle: `${stats.totalPresent}/${stats.totalRecords} present`,
      icon: TrendingUp,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-200'
    },
    {
      title: 'Monthly Rate',
      value: `${Math.round(stats.monthlyRate)}%`,
      subtitle: `${stats.monthlyPresent}/${stats.monthlyTotal} this month`,
      icon: Calendar,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
      borderColor: 'border-indigo-200'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
      {statCards.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <Card key={index} className={`${stat.bgColor} ${stat.borderColor} border-2 hover:shadow-md transition-shadow`}>
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-700 mb-1">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                {stat.subtitle && (
                  <p className="text-xs text-gray-600 mt-1">{stat.subtitle}</p>
                )}
              </div>
              <div className={`p-3 rounded-full ${stat.bgColor} border ${stat.borderColor}`}>
                <Icon className={`w-6 h-6 ${stat.color}`} />
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
};