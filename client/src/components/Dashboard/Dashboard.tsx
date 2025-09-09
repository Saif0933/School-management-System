import React from 'react';
import { Users, GraduationCap, DollarSign, AlertCircle, Calendar, TrendingUp } from 'lucide-react';
import { Card } from '../UI/Card';
import { DashboardStats } from '../../types';
import { getCurrentDate } from '../../utils/dateUtils';

interface DashboardProps {
  stats: DashboardStats;
}

export const Dashboard: React.FC<DashboardProps> = ({ stats }) => {
  const attendanceRate = stats.totalStudents > 0 
    ? Math.round((stats.presentStudents / stats.totalStudents) * 100) 
    : 0;
  
  const teacherAttendanceRate = stats.totalTeachers > 0 
    ? Math.round((stats.presentTeachers / stats.totalTeachers) * 100) 
    : 0;

  const statCards = [
    {
      title: 'Total Students',
      value: stats.totalStudents,
      icon: GraduationCap,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200'
    },
    {
      title: 'Total Teachers',
      value: stats.totalTeachers,
      icon: Users,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200'
    },
    {
      title: 'Student Attendance Today',
      value: `${stats.presentStudents}/${stats.totalStudents}`,
      subtitle: `${attendanceRate}% present`,
      icon: Calendar,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-200'
    },
    {
      title: 'Teacher Attendance Today',
      value: `${stats.presentTeachers}/${stats.totalTeachers}`,
      subtitle: `${teacherAttendanceRate}% present`,
      icon: TrendingUp,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
      borderColor: 'border-indigo-200'
    },
    {
      title: 'Pending Fees',
      value: `₹${stats.totalFeesPending.toLocaleString()}`,
      icon: AlertCircle,
      color: 'text-red-600',
      bgColor: 'bg-red-50',
      borderColor: 'border-red-200'
    },
    {
      title: 'Pending Salaries',
      value: `₹${stats.totalSalariesPending.toLocaleString()}`,
      icon: DollarSign,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-200'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Today's Date Banner */}
      <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold mb-2">School Management Dashboard</h2>
            <p className="text-blue-100">Today: {new Date().toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}</p>
          </div>
          <Calendar className="w-12 h-12 text-blue-200" />
        </div>
      </Card>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className={`hover:shadow-lg transition-all duration-200 ${stat.bgColor} ${stat.borderColor} border-2`}>
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-700 mb-1">{stat.title}</p>
                  <p className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</p>
                  {stat.subtitle && (
                    <p className="text-sm text-gray-600">{stat.subtitle}</p>
                  )}
                </div>
                <div className={`p-4 rounded-full ${stat.bgColor} border-2 ${stat.borderColor}`}>
                  <Icon className={`w-8 h-8 ${stat.color}`} />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Attendance Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Student Attendance Overview" className="border-blue-200">
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-700">Today's Attendance</span>
              <span className="text-lg font-bold text-blue-600">{attendanceRate}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div 
                className="bg-gradient-to-r from-blue-500 to-blue-600 h-3 rounded-full transition-all duration-500"
                style={{ width: `${attendanceRate}%` }}
              ></div>
            </div>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-2xl font-bold text-green-600">{stats.presentStudents}</p>
                <p className="text-xs text-gray-500">Present</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-red-600">{stats.totalStudents - stats.presentStudents}</p>
                <p className="text-xs text-gray-500">Absent</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-600">{stats.totalStudents}</p>
                <p className="text-xs text-gray-500">Total</p>
              </div>
            </div>
          </div>
        </Card>

        <Card title="Teacher Attendance Overview" className="border-green-200">
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-700">Today's Attendance</span>
              <span className="text-lg font-bold text-green-600">{teacherAttendanceRate}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div 
                className="bg-gradient-to-r from-green-500 to-green-600 h-3 rounded-full transition-all duration-500"
                style={{ width: `${teacherAttendanceRate}%` }}
              ></div>
            </div>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-2xl font-bold text-green-600">{stats.presentTeachers}</p>
                <p className="text-xs text-gray-500">Present</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-red-600">{stats.totalTeachers - stats.presentTeachers}</p>
                <p className="text-xs text-gray-500">Absent</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-600">{stats.totalTeachers}</p>
                <p className="text-xs text-gray-500">Total</p>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Recent Activities and Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Recent Activities">
          <div className="space-y-4">
            <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <div>
                <p className="text-sm font-medium text-gray-900">Attendance marked for today</p>
                <p className="text-xs text-gray-500">{getCurrentDate()}</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg border border-green-200">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <div>
                <p className="text-sm font-medium text-gray-900">Fee payment received</p>
                <p className="text-xs text-gray-500">15 minutes ago</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
              <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
              <div>
                <p className="text-sm font-medium text-gray-900">New student admission</p>
                <p className="text-xs text-gray-500">1 hour ago</p>
              </div>
            </div>
          </div>
        </Card>

        <Card title="Quick Actions">
          <div className="grid grid-cols-2 gap-4">
            <button className="p-4 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors text-left border border-blue-200 hover:border-blue-300">
              <GraduationCap className="w-8 h-8 text-blue-600 mb-2" />
              <p className="font-medium text-gray-900">Add Student</p>
              <p className="text-sm text-gray-600">Register new student</p>
            </button>
            <button className="p-4 bg-green-50 hover:bg-green-100 rounded-lg transition-colors text-left border border-green-200 hover:border-green-300">
              <Users className="w-8 h-8 text-green-600 mb-2" />
              <p className="font-medium text-gray-900">Add Teacher</p>
              <p className="text-sm text-gray-600">Register new teacher</p>
            </button>
            <button className="p-4 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors text-left border border-purple-200 hover:border-purple-300">
              <Calendar className="w-8 h-8 text-purple-600 mb-2" />
              <p className="font-medium text-gray-900">Mark Attendance</p>
              <p className="text-sm text-gray-600">Today's attendance</p>
            </button>
            <button className="p-4 bg-orange-50 hover:bg-orange-100 rounded-lg transition-colors text-left border border-orange-200 hover:border-orange-300">
              <DollarSign className="w-8 h-8 text-orange-600 mb-2" />
              <p className="font-medium text-gray-900">Generate Report</p>
              <p className="text-sm text-gray-600">Download reports</p>
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
};