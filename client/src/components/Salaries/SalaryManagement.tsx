// import { DollarSign, Download, Edit2, Plus, Trash2 } from 'lucide-react';
// import React, { useState } from 'react';
// import { SalaryRecord, Teacher } from '../../types';
// import { formatDate } from '../../utils/dateUtils';
// import { Button } from '../UI/Button';
// import { Card } from '../UI/Card';
// import { Modal } from '../UI/Modal';
// import { Table } from '../UI/Table';
// import { SalaryForm } from './SalaryForm';

// interface SalaryManagementProps {
//   teachers: Teacher[];
//   salaries: SalaryRecord[];
//   onAddSalary: (salary: Omit<SalaryRecord, 'id' | 'createdAt'>) => void;
//   onUpdateSalary: (id: string, salary: Omit<SalaryRecord, 'id' | 'createdAt'>) => void;
//   onDeleteSalary: (id: string) => void;
// }

// export const SalaryManagement: React.FC<SalaryManagementProps> = ({
//   teachers,
//   salaries,
//   onAddSalary,
//   onUpdateSalary,
//   onDeleteSalary
// }) => {
//   const [showModal, setShowModal] = useState(false);
//   const [editingSalary, setEditingSalary] = useState<SalaryRecord | undefined>();

//   const handleAddSalary = () => {
//     setEditingSalary(undefined);
//     setShowModal(true);
//   };

//   const handleEditSalary = (salary: SalaryRecord) => {
//     setEditingSalary(salary);
//     setShowModal(true);
//   };

//   const handleSubmit = (salaryData: Omit<SalaryRecord, 'id' | 'createdAt'>) => {
//     if (editingSalary) {
//       onUpdateSalary(editingSalary.id, salaryData);
//     } else {
//       onAddSalary(salaryData);
//     }
//     setShowModal(false);
//   };

//   const getTeacherName = (teacherId: string) => {
//     const teacher = teachers.find(t => t.id === teacherId);
//     return teacher ? teacher.fullName : 'Unknown Teacher';
//   };

//   const columns = [
//     { 
//       key: 'teacherId', 
//       label: 'Teacher Name',
//       render: (teacherId: string) => getTeacherName(teacherId)
//     },
//     { 
//       key: 'amount', 
//       label: 'Amount',
//       render: (value: number) => `₹${value.toLocaleString()}`
//     },
//     { key: 'month', label: 'Month' },
//     { key: 'year', label: 'Year' },
//     { 
//       key: 'paymentDate', 
//       label: 'Payment Date',
//       render: (value: string) => formatDate(value)
//     },
//     { key: 'paymentMethod', label: 'Payment Method' },
//     {
//       key: 'actions',
//       label: 'Actions',
//       render: (_: any, salary: SalaryRecord) => (
//         <div className="flex space-x-2">
//           <button
//             title='Edit Salary Record'
//             type="button"
//             onClick={() => handleEditSalary(salary)}
//             className="p-1 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded"
//           >
//             <Edit2 className="w-4 h-4" />
//           </button>
//           <button
//             title='Delete Salary Record'
//             type="button"
//             onClick={() => onDeleteSalary(salary.id)}
//             className="p-1 text-red-600 hover:text-red-800 hover:bg-red-50 rounded"
//           >
//             <Trash2 className="w-4 h-4" />
//           </button>
//         </div>
//       )
//     }
//   ];

//   const totalPaid = salaries.reduce((sum, salary) => sum + salary.amount, 0);
//   const monthlyTotal = teachers.reduce((sum, teacher) => sum + teacher.monthlySalary, 0);
//   const pendingTotal = Math.max(0, monthlyTotal - totalPaid);

//   return (
//     <>
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
//         <Card>
//           <div className="flex items-center justify-between">
//             <div>
//               <p className="text-sm font-medium text-gray-600">Total Paid</p>
//               <p className="text-2xl font-bold text-green-600">₹{totalPaid.toLocaleString()}</p>
//             </div>
//             <div className="p-3 bg-green-50 rounded-full">
//               <DollarSign className="w-6 h-6 text-green-600" />
//             </div>
//           </div>
//         </Card>

//         <Card>
//           <div className="flex items-center justify-between">
//             <div>
//               <p className="text-sm font-medium text-gray-600">Monthly Total</p>
//               <p className="text-2xl font-bold text-blue-600">₹{monthlyTotal.toLocaleString()}</p>
//             </div>
//             <div className="p-3 bg-blue-50 rounded-full">
//               <DollarSign className="w-6 h-6 text-blue-600" />
//             </div>
//           </div>
//         </Card>

//         <Card>
//           <div className="flex items-center justify-between">
//             <div>
//               <p className="text-sm font-medium text-gray-600">Pending</p>
//               <p className="text-2xl font-bold text-red-600">₹{pendingTotal.toLocaleString()}</p>
//             </div>
//             <div className="p-3 bg-red-50 rounded-full">
//               <DollarSign className="w-6 h-6 text-red-600" />
//             </div>
//           </div>
//         </Card>
//       </div>

//       <Card
//         title="Salary Records"
//         action={
//           <div className="flex space-x-2">
//             <Button
//               variant="outline"
//               size="sm"
//               onClick={() => {/* TODO: Implement salary report */}}
//             >
//               <Download className="w-4 h-4 mr-2" />
//               Export
//             </Button>
//             <Button size="sm" onClick={handleAddSalary}>
//               <Plus className="w-4 h-4 mr-2" />
//               Add Salary Record
//             </Button>
//           </div>
//         }
//       >
//         <Table columns={columns} data={salaries} />
//       </Card>

//       <Modal
//         isOpen={showModal}
//         onClose={() => setShowModal(false)}
//         title={editingSalary ? 'Edit Salary Record' : 'Add New Salary Record'}
//         size="lg"
//       >
//         <SalaryForm
//           teachers={teachers}
//           salary={editingSalary}
//           onSubmit={handleSubmit}
//           onCancel={() => setShowModal(false)}
//         />
//       </Modal>
//     </>
//   );
// };

import { DollarSign, Download, Edit2, Plus, Trash2 } from 'lucide-react';
import React, { useState } from 'react';
import { SalaryRecord, Teacher } from '../../types';
import { formatDate } from '../../utils/dateUtils';
import { Button } from '../UI/Button';
import { Card } from '../UI/Card';
import { Modal } from '../UI/Modal';
import { Table } from '../UI/Table';
import { SalaryForm } from './SalaryForm';

interface SalaryManagementProps {
  teachers: Teacher[];
  salaries: SalaryRecord[];
  onAddSalary: (salary: Omit<SalaryRecord, 'id' | 'createdAt'>) => void;
  onUpdateSalary: (id: string, salary: Omit<SalaryRecord, 'id' | 'createdAt'>) => void;
  onDeleteSalary: (id: string) => void;
}

export const SalaryManagement: React.FC<SalaryManagementProps> = ({
  teachers,
  salaries,
  onAddSalary,
  onUpdateSalary,
  onDeleteSalary
}) => {
  const [showModal, setShowModal] = useState(false);
  const [editingSalary, setEditingSalary] = useState<SalaryRecord | undefined>();

  const handleAddSalary = () => {
    setEditingSalary(undefined);
    setShowModal(true);
  };

  const handleEditSalary = (salary: SalaryRecord) => {
    setEditingSalary(salary);
    setShowModal(true);
  };

  const handleSubmit = (salaryData: Omit<SalaryRecord, 'id' | 'createdAt'>) => {
    if (editingSalary) {
      onUpdateSalary(editingSalary.id, salaryData);
    } else {
      onAddSalary(salaryData);
    }
    setShowModal(false);
  };

  const getTeacherName = (teacherId: string) => {
    const teacher = teachers.find(t => t.id === teacherId);
    return teacher ? teacher.fullName : 'Unknown Teacher';
  };

  const columns = [
    { 
      key: 'teacherId', 
      label: 'Teacher Name',
      render: (teacherId: string) => getTeacherName(teacherId)
    },
    { 
      key: 'amount',  // ✅ if your API uses "total", change this to 'total'
      label: 'Amount',
      render: (value: number) =>
        typeof value === 'number' ? `₹${value.toLocaleString()}` : '₹0'
    },
    { key: 'month', label: 'Month' },
    { key: 'year', label: 'Year' },
    { 
      key: 'paymentDate', 
      label: 'Payment Date',
      render: (value: string) => value ? formatDate(value) : '—'
    },
    { key: 'paymentMethod', label: 'Payment Method' },
    {
      key: 'actions',
      label: 'Actions',
      render: (_: any, salary: SalaryRecord) => (
        <div className="flex space-x-2">
          <button
            title='Edit Salary Record'
            type="button"
            onClick={() => handleEditSalary(salary)}
            className="p-1 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded"
          >
            <Edit2 className="w-4 h-4" />
          </button>
          <button
            title='Delete Salary Record'
            type="button"
            onClick={() => onDeleteSalary(salary.id)}
            className="p-1 text-red-600 hover:text-red-800 hover:bg-red-50 rounded"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      )
    }
  ];

  // ✅ safe reduce (prevents crash if amount is undefined)
  const totalPaid = salaries.reduce((sum, salary) => sum + (salary.amount ?? 0), 0);
  const monthlyTotal = teachers.reduce((sum, teacher) => sum + (teacher.monthlySalary ?? 0), 0);
  const pendingTotal = Math.max(0, monthlyTotal - totalPaid);

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Paid</p>
              <p className="text-2xl font-bold text-green-600">₹{totalPaid.toLocaleString()}</p>
            </div>
            <div className="p-3 bg-green-50 rounded-full">
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Monthly Total</p>
              <p className="text-2xl font-bold text-blue-600">₹{monthlyTotal.toLocaleString()}</p>
            </div>
            <div className="p-3 bg-blue-50 rounded-full">
              <DollarSign className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Pending</p>
              <p className="text-2xl font-bold text-red-600">₹{pendingTotal.toLocaleString()}</p>
            </div>
            <div className="p-3 bg-red-50 rounded-full">
              <DollarSign className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </Card>
      </div>

      <Card
        title="Salary Records"
        action={
          <div className="flex space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => {/* TODO: Implement salary report */}}
            >
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
            <Button size="sm" onClick={handleAddSalary}>
              <Plus className="w-4 h-4 mr-2" />
              Add Salary Record
            </Button>
          </div>
        }
      >
        <Table columns={columns} data={salaries} />
      </Card>

      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={editingSalary ? 'Edit Salary Record' : 'Add New Salary Record'}
        size="lg"
      >
        <SalaryForm
          teachers={teachers}
          salary={editingSalary}
          onSubmit={handleSubmit}
          onCancel={() => setShowModal(false)}
        />
      </Modal>
    </>
  );
};
