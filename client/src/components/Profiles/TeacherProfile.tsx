import React, { useState } from 'react';
import { 
  User, 
  Calendar, 
  Phone, 
  MapPin, 
  BookOpen, 
  DollarSign, 
  TrendingUp, 
  Clock,
  Mail,
  GraduationCap,
  // Award,
  Download,
  Edit2,
  ArrowLeft,
  Briefcase
} from 'lucide-react';
import { Teacher, AttendanceRecord, SalaryRecord } from '../../types';
import { Card } from '../UI/Card';
import { Button } from '../UI/Button';
import { formatDate } from '../../utils/dateUtils';

interface TeacherProfileProps {
  teacher: Teacher;
  attendance: AttendanceRecord[];
  salaries: SalaryRecord[];
  onBack: () => void;
  onEdit: (teacher: Teacher) => void;
}

export const TeacherProfile: React.FC<TeacherProfileProps> = ({
  teacher,
  attendance,
  salaries,
  onBack,
  onEdit
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'attendance' | 'salary' | 'professional'>('overview');

  // Calculate attendance statistics
  const teacherAttendance = attendance.filter(a => a.teacherId === teacher.id);
  const totalDays = teacherAttendance.length;
  const presentDays = teacherAttendance.filter(a => a.status === 'present').length;
  const absentDays = totalDays - presentDays;
  const attendancePercentage = totalDays > 0 ? Math.round((presentDays / totalDays) * 100) : 0;

  // Calculate salary statistics
  const teacherSalaries = salaries.filter(s => s.teacherId === teacher.id);
  const totalPaid = teacherSalaries.reduce((sum, salary) => sum + salary.amount, 0);
  const currentYear = new Date().getFullYear();
  const currentYearSalaries = teacherSalaries.filter(s => parseInt(s.year) === currentYear);
  const monthsPaid = currentYearSalaries.length;
  const pendingSalary = Math.max(0, teacher.monthlySalary * 12 - currentYearSalaries.reduce((sum, s) => sum + s.amount, 0));

  // Recent attendance (last 10 records)
  const recentAttendance = teacherAttendance
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 10);

  // Monthly attendance for current year
  const monthlyStats = Array.from({ length: 12 }, (_, month) => {
    const monthAttendance = teacherAttendance.filter(a => {
      const date = new Date(a.date);
      return date.getFullYear() === currentYear && date.getMonth() === month;
    });
    const monthPresent = monthAttendance.filter(a => a.status === 'present').length;
    const monthTotal = monthAttendance.length;
    const monthPercentage = monthTotal > 0 ? Math.round((monthPresent / monthTotal) * 100) : 0;
    
    return {
      month: new Date(currentYear, month).toLocaleString('default', { month: 'short' }),
      present: monthPresent,
      total: monthTotal,
      percentage: monthPercentage
    };
  });

  // Calculate years of service
  const yearsOfService = Math.floor((new Date().getTime() - new Date(teacher.joiningDate).getTime()) / (1000 * 60 * 60 * 24 * 365));

  const tabs = [
    { id: 'overview', label: 'Overview', icon: User },
    { id: 'attendance', label: 'Attendance', icon: Calendar },
    { id: 'salary', label: 'Salary', icon: DollarSign },
    { id: 'professional', label: 'Professional', icon: Briefcase }
  ];

  const renderOverview = () => (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Personal Information */}
      <div className="lg:col-span-2 space-y-6">
        <Card title="Personal Information">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <User className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-500">Full Name</p>
                  <p className="font-medium text-gray-900">{teacher.name}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <BookOpen className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-500">Subject</p>
                  <p className="font-medium text-gray-900">{teacher.subject || 'Not specified'}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <GraduationCap className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-500">Qualification</p>
                  <p className="font-medium text-gray-900">{teacher.qualification || 'Not specified'}</p>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-500">Contact Number</p>
                  <p className="font-medium text-gray-900">
                    {teacher.contact || 'Not provided'}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Clock className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-500">Joining Date</p>
                  <p className="font-medium text-gray-900">{formatDate(teacher.joiningDate)}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <DollarSign className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-500">Monthly Salary</p>
                  <p className="font-medium text-gray-900">₹{teacher.monthlySalary.toLocaleString()}</p>
                </div>
              </div>
            </div>
          </div>
          
          {teacher.address && (
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-gray-400 mt-1" />
                <div>
                  <p className="text-sm text-gray-500">Address</p>
                  <p className="font-medium text-gray-900">{teacher.address}</p>
                </div>
              </div>
            </div>
          )}
        </Card>

        {/* Recent Activity */}
        <Card title="Recent Activity">
          <div className="space-y-4">
            {recentAttendance.slice(0, 5).map((record, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full ${
                    record.status === 'present' ? 'bg-green-500' : 'bg-red-500'
                  }`} />
                  <div>
                    <p className="font-medium text-gray-900">
                      {record.status === 'present' ? 'Present' : 'Absent'}
                    </p>
                    <p className="text-sm text-gray-500">{formatDate(record.date)}</p>
                  </div>
                </div>
                {record.remarks && (
                  <p className="text-sm text-gray-600 italic">{record.remarks}</p>
                )}
              </div>
            ))}
            {recentAttendance.length === 0 && (
              <p className="text-gray-500 text-center py-4">No attendance records found</p>
            )}
          </div>
        </Card>
      </div>

      {/* Statistics Sidebar */}
      <div className="space-y-6">
        {/* Attendance Summary */}
        <Card title="Attendance Summary">
          <div className="space-y-4">
            <div className="text-center">
              <div className={`text-4xl font-bold mb-2 ${
                attendancePercentage >= 80 ? 'text-green-600' :
                attendancePercentage >= 60 ? 'text-yellow-600' : 'text-red-600'
              }`}>
                {attendancePercentage}%
              </div>
              <p className="text-sm text-gray-500">Overall Attendance</p>
            </div>
            
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-2xl font-bold text-green-600">{presentDays}</p>
                <p className="text-xs text-gray-500">Present</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-red-600">{absentDays}</p>
                <p className="text-xs text-gray-500">Absent</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-600">{totalDays}</p>
                <p className="text-xs text-gray-500">Total</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Salary Summary */}
        <Card title="Salary Summary">
          <div className="space-y-4">
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-gray-500">Monthly Salary</span>
                <span className="font-medium">₹{teacher.monthlySalary.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-500">Total Paid ({currentYear})</span>
                <span className="font-medium text-green-600">₹{currentYearSalaries.reduce((sum, s) => sum + s.amount, 0).toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-500">Pending Amount</span>
                <span className="font-medium text-red-600">₹{pendingSalary.toLocaleString()}</span>
              </div>
            </div>
            
            <div className="pt-3 border-t border-gray-200">
              <div className="flex justify-between text-sm mb-2">
                <span>Months Paid ({currentYear})</span>
                <span>{monthsPaid}/12</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-green-500 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${(monthsPaid / 12) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </Card>

        {/* Professional Info */}
        <Card title="Professional Info">
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-sm text-gray-500">Years of Service</span>
              <span className="font-medium">{yearsOfService} years</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-500">Employee ID</span>
              <span className="font-medium font-mono">{teacher.id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-500">Department</span>
              <span className="font-medium">{teacher.subject || 'General'}</span>
            </div>
          </div>
        </Card>

        {/* Quick Actions */}
        <Card title="Quick Actions">
          <div className="space-y-3">
            <Button 
              variant="outline" 
              className="w-full justify-start"
              onClick={() => onEdit(teacher)}
            >
              <Edit2 className="w-4 h-4 mr-2" />
              Edit Profile
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Download className="w-4 h-4 mr-2" />
              Download Report
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Mail className="w-4 h-4 mr-2" />
              Send Notice
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );

  const renderAttendance = () => (
    <div className="space-y-6">
      {/* Monthly Attendance Chart */}
      <Card title="Monthly Attendance Overview">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {monthlyStats.map((month, index) => (
            <div key={index} className="text-center p-4 bg-gray-50 rounded-lg">
              <p className="text-sm font-medium text-gray-700">{month.month}</p>
              <p className={`text-2xl font-bold mt-2 ${
                month.percentage >= 80 ? 'text-green-600' :
                month.percentage >= 60 ? 'text-yellow-600' : 
                month.total === 0 ? 'text-gray-400' : 'text-red-600'
              }`}>
                {month.total === 0 ? '-' : `${month.percentage}%`}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                {month.present}/{month.total}
              </p>
            </div>
          ))}
        </div>
      </Card>

      {/* Detailed Attendance Records */}
      <Card title="Attendance History">
        <div className="space-y-3">
          {recentAttendance.map((record, index) => (
            <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
              <div className="flex items-center space-x-4">
                <div className={`w-4 h-4 rounded-full ${
                  record.status === 'present' ? 'bg-green-500' : 'bg-red-500'
                }`} />
                <div>
                  <p className="font-medium text-gray-900">{formatDate(record.date)}</p>
                  <p className="text-sm text-gray-500">
                    {new Date(record.date).toLocaleDateString('en-US', { weekday: 'long' })}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                  record.status === 'present' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-red-100 text-red-800'
                }`}>
                  {record.status === 'present' ? 'Present' : 'Absent'}
                </span>
                {record.remarks && (
                  <p className="text-sm text-gray-500 mt-1">{record.remarks}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );

  const renderSalary = () => (
    <div className="space-y-6">
      {/* Salary Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <div className="text-center">
            <p className="text-3xl font-bold text-blue-600">₹{teacher.monthlySalary.toLocaleString()}</p>
            <p className="text-sm text-gray-500 mt-1">Monthly Salary</p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <p className="text-3xl font-bold text-green-600">₹{totalPaid.toLocaleString()}</p>
            <p className="text-sm text-gray-500 mt-1">Total Paid</p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <p className="text-3xl font-bold text-purple-600">{monthsPaid}</p>
            <p className="text-sm text-gray-500 mt-1">Months Paid ({currentYear})</p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <p className="text-3xl font-bold text-red-600">₹{pendingSalary.toLocaleString()}</p>
            <p className="text-sm text-gray-500 mt-1">Pending Amount</p>
          </div>
        </Card>
      </div>

      {/* Salary Records */}
      <Card title="Salary History">
        <div className="space-y-4">
          {teacherSalaries
            .sort((a, b) => new Date(b.paymentDate).getTime() - new Date(a.paymentDate).getTime())
            .map((salary, index) => (
            <div key={index} className="p-4 border border-gray-200 rounded-lg">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h4 className="font-medium text-gray-900">{salary.month} {salary.year}</h4>
                  <p className="text-sm text-gray-500">
                    Payment Date: {formatDate(salary.paymentDate)}
                  </p>
                </div>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                  Paid
                </span>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <p className="text-gray-500">Amount</p>
                  <p className="font-medium text-green-600">₹{salary.amount.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-gray-500">Payment Method</p>
                  <p className="font-medium">{salary.paymentMethod || 'Not specified'}</p>
                </div>
                <div>
                  <p className="text-gray-500">Month</p>
                  <p className="font-medium">{salary.month}</p>
                </div>
                <div>
                  <p className="text-gray-500">Year</p>
                  <p className="font-medium">{salary.year}</p>
                </div>
              </div>
              
              {salary.remarks && (
                <div className="mt-3 pt-3 border-t border-gray-100">
                  <p className="text-sm text-gray-600 italic">{salary.remarks}</p>
                </div>
              )}
            </div>
          ))}
          
          {teacherSalaries.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              No salary records found for this teacher.
            </div>
          )}
        </div>
      </Card>
    </div>
  );

  const renderProfessional = () => (
    <div className="space-y-6">
      <Card title="Professional Information">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-500">Subject Specialization</p>
              <p className="text-2xl font-bold text-gray-900">{teacher.subject || 'Not specified'}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Qualification</p>
              <p className="text-xl font-medium text-gray-900">{teacher.qualification || 'Not specified'}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Employee ID</p>
              <p className="text-xl font-medium text-gray-900 font-mono">{teacher.id}</p>
            </div>
          </div>
          
          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-500">Joining Date</p>
              <p className="text-lg font-medium text-gray-900">{formatDate(teacher.joiningDate)}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Years of Service</p>
              <p className="text-lg font-medium text-gray-900">{yearsOfService} years</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Monthly Salary</p>
              <p className="text-lg font-medium text-gray-900">₹{teacher.monthlySalary.toLocaleString()}</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Performance Metrics */}
      <Card title="Performance Metrics">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <TrendingUp className="w-8 h-8 text-blue-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-blue-600">{attendancePercentage}%</p>
            <p className="text-sm text-gray-600">Attendance Rate</p>
          </div>
          
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <Calendar className="w-8 h-8 text-green-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-green-600">{presentDays}</p>
            <p className="text-sm text-gray-600">Days Present</p>
          </div>
          
          <div className="text-center p-4 bg-purple-50 rounded-lg">
            <DollarSign className="w-8 h-8 text-purple-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-purple-600">{monthsPaid}</p>
            <p className="text-sm text-gray-600">Months Paid ({currentYear})</p>
          </div>
          
          <div className="text-center p-4 bg-orange-50 rounded-lg">
            <Clock className="w-8 h-8 text-orange-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-orange-600">
              {Math.floor((new Date().getTime() - new Date(teacher.joiningDate).getTime()) / (1000 * 60 * 60 * 24))}
            </p>
            <p className="text-sm text-gray-600">Days of Service</p>
          </div>
        </div>
      </Card>

      {/* Career Timeline */}
      <Card title="Career Timeline">
        <div className="space-y-4">
          <div className="flex items-center space-x-4 p-4 bg-blue-50 rounded-lg">
            <div className="w-3 h-3 bg-blue-500 rounded-full" />
            <div>
              <p className="font-medium text-gray-900">Joined as {teacher.subject || 'Teacher'}</p>
              <p className="text-sm text-gray-500">{formatDate(teacher.joiningDate)}</p>
            </div>
          </div>
          
          {teacherSalaries.length > 0 && (
            <div className="flex items-center space-x-4 p-4 bg-green-50 rounded-lg">
              <div className="w-3 h-3 bg-green-500 rounded-full" />
              <div>
                <p className="font-medium text-gray-900">First Salary Payment</p>
                <p className="text-sm text-gray-500">
                  {formatDate(teacherSalaries.sort((a, b) => new Date(a.paymentDate).getTime() - new Date(b.paymentDate).getTime())[0].paymentDate)}
                </p>
              </div>
            </div>
          )}
          
          <div className="flex items-center space-x-4 p-4 bg-purple-50 rounded-lg">
            <div className="w-3 h-3 bg-purple-500 rounded-full" />
            <div>
              <p className="font-medium text-gray-900">Current Status</p>
              <p className="text-sm text-gray-500">Active Teacher - {yearsOfService} years of service</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="outline" onClick={onBack}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{teacher.name}</h1>
            <p className="text-gray-600">
              {teacher.subject ? `${teacher.subject} Teacher` : 'Teacher'} | 
              {teacher.qualification ? ` ${teacher.qualification}` : ''} | 
              {yearsOfService} years of service
            </p>
          </div>
        </div>
        
        <div className="flex space-x-3">
          <Button variant="outline" onClick={() => onEdit(teacher)}>
            <Edit2 className="w-4 h-4 mr-2" />
            Edit Profile
          </Button>
          <Button>
            <Download className="w-4 h-4 mr-2" />
            Download Report
          </Button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="border-b border-gray-200">
        <nav className="flex space-x-8">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                type="button"
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="min-h-[600px]">
        {activeTab === 'overview' && renderOverview()}
        {activeTab === 'attendance' && renderAttendance()}
        {activeTab === 'salary' && renderSalary()}
        {activeTab === 'professional' && renderProfessional()}
      </div>
    </div>
  );
};