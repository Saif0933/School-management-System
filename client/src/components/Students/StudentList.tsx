import React, { useState } from 'react';
import { Edit2, Trash2, Plus, Download, Eye, Filter } from 'lucide-react';
import { Student, AttendanceRecord, FeeRecord } from '../../types';
import { Card } from '../UI/Card';
import { Button } from '../UI/Button';
import { Table } from '../UI/Table';
import { Modal } from '../UI/Modal';
import { StudentForm } from './StudentForm';
import { StudentProfile } from '../Profiles/StudentProfile';
import { ClassSectionView } from '../ClassSection/ClassSectionView';
import { formatDate } from '../../utils/dateUtils';
import { generateStudentReport } from '../../utils/reportUtils';

interface StudentListProps {
  students: Student[];
  attendance: AttendanceRecord[];
  fees: FeeRecord[];
  onAddStudent: (student: Omit<Student, 'id' | 'createdAt'>) => void;
  onUpdateStudent: (id: string, student: Omit<Student, 'id' | 'createdAt'>) => void;
  onDeleteStudent: (id: string) => void;
}

export const StudentList: React.FC<StudentListProps> = ({
  students,
  attendance,
  fees,
  onAddStudent,
  onUpdateStudent,
  onDeleteStudent
}) => {
  const [showModal, setShowModal] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | undefined>();
  const [viewingStudent, setViewingStudent] = useState<Student | undefined>();
  const [viewMode, setViewMode] = useState<'list' | 'class-section'>('list');

  const handleAddStudent = () => {
    setEditingStudent(undefined);
    setShowModal(true);
    console.log()
  };

  const handleEditStudent = (student: Student) => {
    setEditingStudent(student);
    setShowModal(true);
  };

  const handleViewStudent = (student: Student) => {
    setViewingStudent(student);
  };

  const handleSubmit = (studentData: Omit<Student, 'id' | 'createdAt'>) => {
    if (editingStudent) {
      onUpdateStudent(editingStudent.id, studentData);
    } else {
      onAddStudent(studentData);
    }
    setShowModal(false);
  };

  const handleDownloadReport = () => {
    generateStudentReport(students, attendance, fees);
  };

  // If viewing a student profile, show the profile component
  if (viewingStudent) {
    return (
      <StudentProfile
        student={viewingStudent}
        attendance={attendance}
        fees={fees}
        onBack={() => setViewingStudent(undefined)}
        onEdit={(student) => {
          setViewingStudent(undefined);
          handleEditStudent(student);
        }}
      />
    );
  }

  // If in class-section view mode, show the class-section component
  if (viewMode === 'class-section') {
    return (
      <div className="space-y-6">
        {/* View Mode Toggle */}
        <Card>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h2 className="text-xl font-bold text-gray-800">Student Management</h2>
              <div className="flex bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setViewMode('list')}
                  className="px-4 py-2 text-sm font-medium rounded-md transition-colors text-gray-600 hover:text-gray-900"
                >
                  List View
                </button>
                <button
                  onClick={() => setViewMode('class-section')}
                  className="px-4 py-2 text-sm font-medium rounded-md transition-colors bg-white text-blue-600 shadow-sm"
                >
                  Class & Section View
                </button>
              </div>
            </div>
            <Button size="sm" onClick={handleAddStudent}>
              <Plus className="w-4 h-4 mr-2" />
              Add Student
            </Button>
          </div>
        </Card>

        <ClassSectionView
          students={students}
          attendance={attendance}
          fees={fees}
          onViewStudent={handleViewStudent}
          onEditStudent={handleEditStudent}
          onDeleteStudent={onDeleteStudent}
        />
      </div>
    );
  }

  const columns = [
    { key: 'name', label: 'Name' },
    { key: 'rollNumber', label: 'Roll Number' },
    { key: 'class', label: 'Class' },
    { key: 'section', label: 'Section' },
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
            onClick={() => handleViewStudent(student)}
            className="p-1 text-green-600 hover:text-green-800 hover:bg-green-50 rounded"
            title="View Profile"
          >
            <Eye className="w-4 h-4" />
          </button>
          <button
            onClick={() => handleEditStudent(student)}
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

  return (
    <>
      {/* View Mode Toggle */}
      <Card className="mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <h2 className="text-xl font-bold text-gray-800">Student Management</h2>
            <div className="flex bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setViewMode('list')}
                className="px-4 py-2 text-sm font-medium rounded-md transition-colors bg-white text-blue-600 shadow-sm"
              >
                List View
              </button>
              <button
                onClick={() => setViewMode('class-section')}
                className="px-4 py-2 text-sm font-medium rounded-md transition-colors text-gray-600 hover:text-gray-900"
              >
                <Filter className="w-4 h-4 mr-2 inline" />
                Class & Section View
              </button>
            </div>
          </div>
          <div className="flex space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleDownloadReport}
            >
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
            <Button size="sm" onClick={handleAddStudent}>
              <Plus className="w-4 h-4 mr-2" />
              Add Student
            </Button>
          </div>
        </div>
      </Card>

      <Card title="All Students">
        <Table columns={columns} data={students} />
      </Card>

      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={editingStudent ? 'Edit Student' : 'Add New Student'}
        size="lg"
      >
        <StudentForm
          student={editingStudent}
          onSubmit={handleSubmit}
          onCancel={() => setShowModal(false)}
        />
      </Modal>
    </>
  );
};