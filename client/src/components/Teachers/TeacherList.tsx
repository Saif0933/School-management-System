import React, { useState } from 'react';
import { Edit2, Trash2, Plus, Download, Eye } from 'lucide-react';
import { Teacher, AttendanceRecord, SalaryRecord } from '../../types';
import { Card } from '../UI/Card';
import { Button } from '../UI/Button';
import { Table } from '../UI/Table';
import { Modal } from '../UI/Modal';
import { TeacherForm } from './TeacherForm';
import { TeacherProfile } from '../Profiles/TeacherProfile';
import { formatDate } from '../../utils/dateUtils';
import { generateTeacherReport } from '../../utils/reportUtils';
import { TeacherTable } from '../UI/TeacherTable';

interface TeacherListProps {
  teachers: Teacher[];
  attendance: AttendanceRecord[];
  salaries: SalaryRecord[];
  onAddTeacher: (teacher: Omit<Teacher, 'id' | 'createdAt'>) => void;
  onUpdateTeacher: (id: string, teacher: Omit<Teacher, 'id' | 'createdAt'>) => void;
  onDeleteTeacher: (id: string) => void;
}

export const TeacherList: React.FC<TeacherListProps> = ({
  teachers,
  attendance,
  salaries,
  onAddTeacher,
  onUpdateTeacher,
  onDeleteTeacher
}) => {
  const [showModal, setShowModal] = useState(false);
  const [editingTeacher, setEditingTeacher] = useState<Teacher | undefined>();
  const [viewingTeacher, setViewingTeacher] = useState<Teacher | undefined>();

  const handleAddTeacher = () => {
    setEditingTeacher(undefined);
    setShowModal(true);
  };

  const handleEditTeacher = (teacher: Teacher) => {
    setEditingTeacher(teacher);
    setShowModal(true);
  };

  const handleViewTeacher = (teacher: Teacher) => {
    setViewingTeacher(teacher);
  };

  const handleSubmit = (teacherData: Omit<Teacher, 'id' | 'createdAt'>) => {
    if (editingTeacher) {
      onUpdateTeacher(editingTeacher.id, teacherData);
    } else {
      onAddTeacher(teacherData);
    }
    setShowModal(false);
  };

  const handleDownloadReport = () => {
    generateTeacherReport(teachers, attendance, salaries);
  };

  // If viewing a teacher profile, show the profile component
  if (viewingTeacher) {
    return (
      <TeacherProfile
        teacher={viewingTeacher}
        attendance={attendance}
        salaries={salaries}
        onBack={() => setViewingTeacher(undefined)}
        onEdit={(teacher) => {
          setViewingTeacher(undefined);
          handleEditTeacher(teacher);
        }}
      />
    );
  }

  const columns = [
    { key: 'name', label: 'Name' },
    { key: 'subject', label: 'Subject' },
    { key: 'qualification', label: 'Qualification' },
    { key: 'contact', label: 'Contact' },
    { key: 'email', lable: 'email' },
    { 
      key: 'monthlySalary', 
      label: 'Monthly Salary',
      render: (value: number) => `₹${value?.toFixed()}`
    },
    { 
      key: 'joiningDate', 
      label: 'Joining Date',
      render: (value: string) => formatDate(value)
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (_: any, teacher: Teacher) => (
        <div className="flex space-x-2">
          <button
            onClick={() => handleViewTeacher(teacher)}
            className="p-1 text-green-600 hover:text-green-800 hover:bg-green-50 rounded"
            title="View Profile"
          >
            <Eye className="w-4 h-4" />
          </button>
          <button
            onClick={() => handleEditTeacher(teacher)}
            className="p-1 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded"
            title="Edit Teacher"
          >
            <Edit2 className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDeleteTeacher(teacher.id)}
            className="p-1 text-red-600 hover:text-red-800 hover:bg-red-50 rounded"
            title="Delete Teacher"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      )
    }
  ];

  return (
    <>
      <Card
        title="Teachers"
        action={
          <div className="flex space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleDownloadReport}
            >
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
            <Button size="sm" onClick={handleAddTeacher}>
              <Plus className="w-4 h-4 mr-2" />
              Add Teacher
            </Button>
          </div>
        }
      >
        <TeacherTable columns={columns} data={teachers} />
      </Card>

      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={editingTeacher ? 'Edit Teacher' : 'Add New Teacher'}
        size="lg"
      >
        <TeacherForm
          teacher={editingTeacher}
          onSubmit={handleSubmit}
          onCancel={() => setShowModal(false)}
        />
      </Modal>
    </>
  );
};