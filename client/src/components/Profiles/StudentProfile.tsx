import React, { useState } from 'react';
import {
  User,
  Calendar,
  Phone,
  MapPin,
  GraduationCap,
  CreditCard,
  TrendingUp,
  Clock,
  Mail,
  BookOpen,
  Award,
  Download,
  Edit2,
  ArrowLeft
} from 'lucide-react';
import { Student, AttendanceRecord, FeeRecord } from '../../types';
import { Card } from '../UI/Card';
import { Button } from '../UI/Button';
import { formatDate } from '../../utils/dateUtils';

interface StudentProfileProps {
  student: Student;
  attendance: AttendanceRecord[];
  fees: FeeRecord[];
  onBack: () => void;
  onEdit: (student: Student) => void;
}

export const StudentProfile: React.FC<StudentProfileProps> = ({
  student,
  attendance,
  fees,
  onBack,
  onEdit
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'attendance' | 'fees' | 'academic'>('overview');

  // Calculate attendance statistics
  const studentAttendance = attendance.filter(a => a.studentId === student.id);
  const totalDays = studentAttendance.length;
  const presentDays = studentAttendance.filter(a => a.status === 'present').length;
  const absentDays = totalDays - presentDays;
  const attendancePercentage = totalDays > 0 ? Math.round((presentDays / totalDays) * 100) : 0;

  // Calculate fee statistics
  const studentFees = fees.filter(f => f.studentId === student.id);
  const totalFees = studentFees.reduce((sum, fee) => sum + fee.totalFee, 0);
  const totalPaid = studentFees.reduce((sum, fee) => sum + fee.paidAmount, 0);
  const totalPending = studentFees.reduce((sum, fee) => sum + fee.pendingAmount, 0);

  // Recent attendance (last 10 records)
  const recentAttendance = studentAttendance
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 10);

  // Monthly attendance for current year
  const currentYear = new Date().getFullYear();
  const monthlyStats = Array.from({ length: 12 }, (_, month) => {
    const monthAttendance = studentAttendance.filter(a => {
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

  const tabs = [
    { id: 'overview', label: 'Overview', icon: User },
    { id: 'attendance', label: 'Attendance', icon: Calendar },
    { id: 'fees', label: 'Fees', icon: CreditCard },
    { id: 'academic', label: 'Academic', icon: BookOpen }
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
                  <p className="font-medium text-gray-900">{student.name}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <GraduationCap className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-500">Class & Section</p>
                  <p className="font-medium text-gray-900">{student.class} - {student.section}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Award className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-500">Roll Number</p>
                  <p className="font-medium text-gray-900">{student.rollNumber}</p>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Calendar className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-500">Date of Birth</p>
                  <p className="font-medium text-gray-900">
                    {student.dateOfBirth ? formatDate(student.dateOfBirth) : 'Not provided'}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-500">Parent Contact</p>
                  <p className="font-medium text-gray-900">
                    {student.parentContact || 'Not provided'}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Clock className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-500">Enrollment Date</p>
                  <p className="font-medium text-gray-900">{formatDate(student.enrollmentDate)}</p>
                </div>
              </div>
            </div>
          </div>
          
          {student.address && (
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-gray-400 mt-1" />
                <div>
                  <p className="text-sm text-gray-500">Address</p>
                  <p className="font-medium text-gray-900">{student.address}</p>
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

        {/* Fee Summary */}
        <Card title="Fee Summary">
          <div className="space-y-4">
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-gray-500">Total Fees</span>
                <span className="font-medium">₹{totalFees.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-500">Paid Amount</span>
                <span className="font-medium text-green-600">₹{totalPaid.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-500">Pending Amount</span>
                <span className="font-medium text-red-600">₹{totalPending.toLocaleString()}</span>
              </div>
            </div>
            
            {totalFees > 0 && (
              <div className="pt-3 border-t border-gray-200">
                <div className="flex justify-between text-sm mb-2">
                  <span>Payment Progress</span>
                  <span>{Math.round((totalPaid / totalFees) * 100)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-green-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${(totalPaid / totalFees) * 100}%` }}
                  />
                </div>
              </div>
            )}
          </div>
        </Card>

        {/* Quick Actions */}
        <Card title="Quick Actions">
          <div className="space-y-3">
            <Button 
              variant="outline" 
              className="w-full justify-start"
              onClick={() => onEdit(student)}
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

  const renderFees = () => (
    <div className="space-y-6">
      {/* Fee Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <div className="text-center">
            <p className="text-3xl font-bold text-blue-600">₹{totalFees.toLocaleString()}</p>
            <p className="text-sm text-gray-500 mt-1">Total Fees</p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <p className="text-3xl font-bold text-green-600">₹{totalPaid.toLocaleString()}</p>
            <p className="text-sm text-gray-500 mt-1">Amount Paid</p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <p className="text-3xl font-bold text-red-600">₹{totalPending.toLocaleString()}</p>
            <p className="text-sm text-gray-500 mt-1">Amount Pending</p>
          </div>
        </Card>
      </div>

      {/* Fee Records */}
      <Card title="Fee Records">
        <div className="space-y-4">
          {studentFees.map((fee, index) => (
            <div key={index} className="p-4 border border-gray-200 rounded-lg">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h4 className="font-medium text-gray-900">Academic Year {fee.academicYear}</h4>
                  <p className="text-sm text-gray-500">
                    {fee.paymentDate ? `Last payment: ${formatDate(fee.paymentDate)}` : 'No payments yet'}
                  </p>
                </div>
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                  fee.pendingAmount === 0 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-red-100 text-red-800'
                }`}>
                  {fee.pendingAmount === 0 ? 'Paid' : 'Pending'}
                </span>
              </div>
              
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div>
                  <p className="text-gray-500">Total Fee</p>
                  <p className="font-medium">₹{fee.totalFee.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-gray-500">Paid Amount</p>
                  <p className="font-medium text-green-600">₹{fee.paidAmount.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-gray-500">Pending</p>
                  <p className="font-medium text-red-600">₹{fee.pendingAmount.toLocaleString()}</p>
                </div>
              </div>
              
              {fee.paymentMethod && (
                <div className="mt-3 pt-3 border-t border-gray-100">
                  <p className="text-sm text-gray-500">
                    Payment Method: <span className="font-medium">{fee.paymentMethod}</span>
                  </p>
                </div>
              )}
              
              {fee.remarks && (
                <div className="mt-2">
                  <p className="text-sm text-gray-600 italic">{fee.remarks}</p>
                </div>
              )}
            </div>
          ))}
          
          {studentFees.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              No fee records found for this student.
            </div>
          )}
        </div>
      </Card>
    </div>
  );

  const renderAcademic = () => (
    <div className="space-y-6">
      <Card title="Academic Information">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-500">Current Class</p>
              <p className="text-2xl font-bold text-gray-900">{student.class}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Section</p>
              <p className="text-xl font-medium text-gray-900">{student.section}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Roll Number</p>
              <p className="text-xl font-medium text-gray-900">{student.rollNumber}</p>
            </div>
          </div>
          
          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-500">Enrollment Date</p>
              <p className="text-lg font-medium text-gray-900">{formatDate(student.enrollmentDate)}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Academic Year</p>
              <p className="text-lg font-medium text-gray-900">
                {studentFees.length > 0 ? studentFees[0].academicYear : 'Not specified'}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Student ID</p>
              <p className="text-lg font-medium text-gray-900 font-mono">{student.id}</p>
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
            <CreditCard className="w-8 h-8 text-purple-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-purple-600">
              {totalFees > 0 ? Math.round((totalPaid / totalFees) * 100) : 0}%
            </p>
            <p className="text-sm text-gray-600">Fee Payment</p>
          </div>
          
          <div className="text-center p-4 bg-orange-50 rounded-lg">
            <Clock className="w-8 h-8 text-orange-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-orange-600">
              {Math.floor((new Date().getTime() - new Date(student.enrollmentDate).getTime()) / (1000 * 60 * 60 * 24))}
            </p>
            <p className="text-sm text-gray-600">Days Enrolled</p>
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
            <h1 className="text-3xl font-bold text-gray-900">{student.name}</h1>
            <p className="text-gray-600">Class {student.class} - {student.section} | Roll No: {student.rollNumber}</p>
          </div>
        </div>
        
        <div className="flex space-x-3">
          <Button variant="outline" onClick={() => onEdit(student)}>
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
        {activeTab === 'fees' && renderFees()}
        {activeTab === 'academic' && renderAcademic()}
      </div>
    </div>
  );
};