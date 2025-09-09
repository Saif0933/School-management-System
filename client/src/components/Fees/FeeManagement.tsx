// import React, { useState } from 'react';
// import { Edit2, Trash2, Plus, Download, DollarSign } from 'lucide-react';
// import { Student, FeeRecord } from '../../types';
// import { Card } from '../UI/Card';
// import { Button } from '../UI/Button';
// import { Table } from '../UI/Table';
// import { Modal } from '../UI/Modal';
// import { FeeForm } from './FeeForm';
// import { formatDate } from '../../utils/dateUtils';

// interface FeeManagementProps {
//   students: Student[];
//   fees: FeeRecord[];
//   onAddFee: (fee: Omit<FeeRecord, 'id' | 'createdAt'>) => void;
//   onUpdateFee: (id: string, fee: Omit<FeeRecord, 'id' | 'createdAt'>) => void;
//   onDeleteFee: (id: string) => void;
// }

// export const FeeManagement: React.FC<FeeManagementProps> = ({
//   students,
//   fees,
//   onAddFee,
//   onUpdateFee,
//   onDeleteFee
// }) => {
//   const [showModal, setShowModal] = useState(false);
//   const [editingFee, setEditingFee] = useState<FeeRecord | undefined>();

//   const handleAddFee = () => {
//     setEditingFee(undefined);
//     setShowModal(true);
//   };

//   const handleEditFee = (fee: FeeRecord) => {
//     setEditingFee(fee);
//     setShowModal(true);
//   };

//   const handleSubmit = (feeData: Omit<FeeRecord, 'id' | 'createdAt'>) => {
//     if (editingFee) {
//       onUpdateFee(editingFee.id, feeData);
//     } else {
//       onAddFee(feeData);
//     }
//     setShowModal(false);
//   };

//   const getStudentName = (studentId: string) => {
//     const student = students.find(s => s.id === studentId);
//     return student ? student.fullName : 'Unknown Student';
//   };

//   const getStudentDetails = (studentId: string) => {
//     const student = students.find(s => s.id === studentId);
//     if (!student) return 'Unknown';
//     return `${student.class} - ${student.section}`;
//   };

//   const columns = [
//     { 
//       key: 'studentId', 
//       label: 'Student Name',
//       render: (studentId: string) => getStudentName(studentId)
//     },
//     { 
//       key: 'studentId', 
//       label: 'Class - Section',
//       render: (studentId: string) => getStudentDetails(studentId)
//     },
//     { 
//       key: 'totalFee', 
//       label: 'Total Fee',
//       render: (value: number) => `₹${value.toLocaleString()}`
//     },
//     { 
//       key: 'paidAmount', 
//       label: 'Paid Amount',
//       render: (value: number) => `₹${value.toLocaleString()}`
//     },
//     { 
//       key: 'pendingAmount', 
//       label: 'Pending Amount',
//       render: (value: number) => (
//         <span className={value > 0 ? 'text-red-600 font-medium' : 'text-green-600 font-medium'}>
//           ₹{value.toLocaleString()}
//         </span>
//       )
//     },
//     { key: 'academicYear', label: 'Academic Year' },
//     { 
//       key: 'paymentDate', 
//       label: 'Last Payment',
//       render: (value: string) => value ? formatDate(value) : 'No payment'
//     },
//     {
//       key: 'actions',
//       label: 'Actions',
//       render: (_: any, fee: FeeRecord) => (
//         <div className="flex space-x-2">
//           <button
//             title="Edit Fee Record"
//             onClick={() => handleEditFee(fee)}
//             className="p-1 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded"
//           >
//             <Edit2 className="w-4 h-4" />
//           </button>
//           <button
//             title="Delete Fee Record"
//             onClick={() => onDeleteFee(fee.id)}
//             className="p-1 text-red-600 hover:text-red-800 hover:bg-red-50 rounded"
//           >
//             <Trash2 className="w-4 h-4" />
//           </button>
//         </div>
//       )
//     }
//   ];

//   const totalPending = fees.reduce((sum, fee) => sum + fee.pendingAmount, 0);
//   const totalCollected = fees.reduce((sum, fee) => sum + fee.paidAmount, 0);

//   return (
//     <>
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
//         <Card>
//           <div className="flex items-center justify-between">
//             <div>
//               <p className="text-sm font-medium text-gray-600">Total Collected</p>
//               <p className="text-2xl font-bold text-green-600">₹{totalCollected.toLocaleString()}</p>
//             </div>
//             <div className="p-3 bg-green-50 rounded-full">
//               <DollarSign className="w-6 h-6 text-green-600" />
//             </div>
//           </div>
//         </Card>

//         <Card>
//           <div className="flex items-center justify-between">
//             <div>
//               <p className="text-sm font-medium text-gray-600">Total Pending</p>
//               <p className="text-2xl font-bold text-red-600">₹{totalPending.toLocaleString()}</p>
//             </div>
//             <div className="p-3 bg-red-50 rounded-full">
//               <DollarSign className="w-6 h-6 text-red-600" />
//             </div>
//           </div>
//         </Card>

//         <Card>
//           <div className="flex items-center justify-between">
//             <div>
//               <p className="text-sm font-medium text-gray-600">Total Students</p>
//               <p className="text-2xl font-bold text-blue-600">{fees.length}</p>
//             </div>
//             <div className="p-3 bg-blue-50 rounded-full">
//               <DollarSign className="w-6 h-6 text-blue-600" />
//             </div>
//           </div>
//         </Card>
//       </div>

//       <Card
//         title="Fee Records"
//         action={
//           <div className="flex space-x-2">
//             <Button
//               variant="outline"
//               size="sm"
//               onClick={() => {/* TODO: Implement fee report */}}
//             >
//               <Download className="w-4 h-4 mr-2" />
//               Export
//             </Button>
//             <Button size="sm" onClick={handleAddFee}>
//               <Plus className="w-4 h-4 mr-2" />
//               Add Fee Record
//             </Button>
//           </div>
//         }
//       >
//         <Table columns={columns} data={fees} />
//       </Card>

//       <Modal
//         isOpen={showModal}
//         onClose={() => setShowModal(false)}
//         title={editingFee ? 'Edit Fee Record' : 'Add New Fee Record'}
//         size="lg"
//       >
//         <FeeForm
//           students={students}
//           fee={editingFee}
//           onSubmit={handleSubmit}
//           onCancel={() => setShowModal(false)}
//         />
//       </Modal>
//     </>
//   );
// };





import { DollarSign, Download, Edit2, Plus, Trash2 } from 'lucide-react';
import React, { useState } from 'react';
import { FeeRecord, Student } from '../../types';
import { formatDate } from '../../utils/dateUtils';
import { Button } from '../UI/Button';
import { Card } from '../UI/Card';
import { FeeRecordTable } from '../UI/feeRecord';
import { Modal } from '../UI/Modal';
import { FeeForm } from './FeeForm';

interface FeeManagementProps {
  students: Student[];
  fees: FeeRecord[];
  onAddFee: (fee: Omit<FeeRecord, 'id' | 'createdAt'>) => void;
  onUpdateFee: (id: string, fee: Omit<FeeRecord, 'id' | 'createdAt'>) => void;
  onDeleteFee: (id: string) => void;
}

export const FeeManagement: React.FC<FeeManagementProps> = ({
  students,
  fees,
  onAddFee,
  onUpdateFee,
  onDeleteFee
}) => {
  const [showModal, setShowModal] = useState(false);
  const [editingFee, setEditingFee] = useState<FeeRecord | undefined>();

  const handleAddFee = () => {
    setEditingFee(undefined);
    setShowModal(true);
  };

  const handleEditFee = (fee: FeeRecord) => {
    setEditingFee(fee);
    setShowModal(true);
  };

  const handleSubmit = (feeData: Omit<FeeRecord, 'id' | 'createdAt'>) => {
    if (editingFee) {
      onUpdateFee(editingFee.id, feeData);
    } else {
      onAddFee(feeData);
    }
    setShowModal(false);
  };

  const getStudentName = (studentId: string) => {
    const student = students.find(s => s.id === studentId);
    return student ? student.fullName : 'Unknown Student';
  };

  const getStudentDetails = (studentId: string) => {
    const student = students.find(s => s.id === studentId);
    if (!student) return 'Unknown';
    return `${student.class} - ${student.section}`;
  };

  const columns = [
    { 
      key: 'studentId', 
      label: 'Student Name',
      render: (studentId: string) => getStudentName(studentId)
    },
    { 
      key: 'studentId', 
      label: 'Class - Section',
      render: (studentId: string) => getStudentDetails(studentId)
    },
    { 
      key: 'totalFee', 
      label: 'Total Fee',
      render: (value?: number) => `₹${value != null ? value.toLocaleString() : "0"}`
    },
    { 
      key: 'paidAmount', 
      label: 'Paid Amount',
      render: (value?: number) => `₹${value != null ? value.toLocaleString() : "0"}`
    },
    { 
      key: 'pendingAmount', 
      label: 'Pending Amount',
      render: (value?: number) => (
        <span className={value && value > 0 ? 'text-red-600 font-medium' : 'text-green-600 font-medium'}>
          ₹{value != null ? value.toLocaleString() : "0"}
        </span>
      )
    },
    { key: 'academicYear', label: 'Academic Year' },
    { 
      key: 'paymentDate', 
      label: 'Last Payment',
      render: (value?: string) => value ? formatDate(value) : 'No payment'
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (_: any, fee: FeeRecord) => (
        <div className="flex space-x-2">
          <button
            title="Edit Fee Record"
            onClick={() => handleEditFee(fee)}
            className="p-1 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded"
          >
            <Edit2 className="w-4 h-4" />
          </button>
          <button
            title="Delete Fee Record"
            onClick={() => onDeleteFee(fee.id)}
            className="p-1 text-red-600 hover:text-red-800 hover:bg-red-50 rounded"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      )
    }
  ];

  const totalPending = fees.reduce((sum, fee) => sum + (fee.pendingAmount || 0), 0);
  const totalCollected = fees.reduce((sum, fee) => sum + (fee.paidAmount || 0), 0);

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Collected</p>
              <p className="text-2xl font-bold text-green-600">₹{totalCollected.toLocaleString()}</p>
            </div>
            <div className="p-3 bg-green-50 rounded-full">
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Pending</p>
              <p className="text-2xl font-bold text-red-600">₹{totalPending.toLocaleString()}</p>
            </div>
            <div className="p-3 bg-red-50 rounded-full">
              <DollarSign className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Students</p>
              <p className="text-2xl font-bold text-blue-600">{fees.length}</p>
            </div>
            <div className="p-3 bg-blue-50 rounded-full">
              <DollarSign className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </Card>
      </div>

      <Card
        title="Fee Records"
        action={
          <div className="flex space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => {/* TODO: Implement fee report */}}
            >
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
            <Button size="sm" onClick={handleAddFee}>
              <Plus className="w-4 h-4 mr-2" />
              Add Fee Record
            </Button>
          </div>
        }
      >
        <FeeRecordTable columns={columns} data={fees} />
      </Card>

      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={editingFee ? 'Edit Fee Record' : 'Add New Fee Record'}
        size="lg"
      >
        <FeeForm
          students={students}
          fee={editingFee}
          onSubmit={handleSubmit}
          onCancel={() => setShowModal(false)}
        />
      </Modal>
    </>
  );
};
