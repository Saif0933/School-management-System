// import React, { useState, useEffect } from 'react';
// import { Button } from '../UI/Button';
// import { Student, FeeRecord } from '../../types';
// import { getCurrentDate } from '../../utils/dateUtils';
// import axios from "axios";

// interface FeeFormProps {
//   students: Student[];
//   fee?: FeeRecord;
//   onSubmit: (fee: Omit<FeeRecord, 'id' | 'createdAt'>) => void;
//   onCancel: () => void;
// }

// export const FeeForm: React.FC<FeeFormProps> = ({ students, fee, onSubmit, onCancel }) => {
//   const [formData, setFormData] = useState({
//     studentId: '',
//     totalFee: 0,
//     paidAmount: 0,
//     pendingAmount: 0,
//     paymentDate: '',
//     paymentMethod: '',
//     remarks: '',
//     academicYear: new Date().getFullYear().toString()
//   });

//   useEffect(() => {
//     if (fee) {
//       setFormData({
//         studentId: fee.studentId,
//         totalFee: fee.totalFee,
//         paidAmount: fee.paidAmount,
//         pendingAmount: fee.pendingAmount,
//         paymentDate: fee.paymentDate || '',
//         paymentMethod: fee.paymentMethod || '',
//         remarks: fee.remarks || '',
//         academicYear: fee.academicYear
//       });
//     }
//   }, [fee]);

//   useEffect(() => {
//     const pending = formData.totalFee - formData.paidAmount;
//     setFormData(prev => ({
//       ...prev,
//       pendingAmount: Math.max(0, pending)
//     }));
//   }, [formData.totalFee, formData.paidAmount]);

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     onSubmit(formData);
//   };

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
//     const { name, value, type } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: type === 'number' ? parseFloat(value) || 0 : value
//     }));
    
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//   e.preventDefault();
//   try {
//     const response = await axios.post("http://localhost:5000/api/fees/create", formData);
//     console.log("Fee record created:", response.data);
//     onSubmit(response.data.data); // pass saved record back to parent
//   } catch (error) {
//     console.error("Error saving fee record:", error);
//     alert("Failed to save fee record");
//   }
// };

//   return (
//     <form onSubmit={handleSubmit} className="space-y-4">
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//         <div>
//           <label htmlFor="studentId" className="block text-sm font-medium text-gray-700 mb-1">
//             Student *
//           </label>
//           <select
//             id="studentId"
//             name="studentId"
//             value={formData.studentId}
//             onChange={handleChange}
//             required
//             className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//           >
//             <option value="">Select a student</option>
//             {students.map((student) => (
//               <option key={student.id} value={student.id}>
//                 {student.name} - {student.class} {student.section} (Roll: {student.rollNumber})
//               </option>
//             ))}
//           </select>
//         </div>
        
//         <div>
//           <label htmlFor="academicYear" className="block text-sm font-medium text-gray-700 mb-1">
//             Academic Year *
//           </label>
//           <input
//             type="text"
//             id="academicYear"
//             name="academicYear"
//             value={formData.academicYear}
//             onChange={handleChange}
//             required
//             placeholder="e.g., 2024-25"
//             className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//           />
//         </div>
        
//         <div>
//           <label htmlFor="totalFee" className="block text-sm font-medium text-gray-700 mb-1">
//             Total Fee Amount *
//           </label>
//           <input
//             type="number"
//             id="totalFee"
//             name="totalFee"
//             value={formData.totalFee}
//             onChange={handleChange}
//             required
//             min="0"
//             step="0.01"
//             className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//           />
//         </div>
        
//         <div>
//           <label htmlFor="paidAmount" className="block text-sm font-medium text-gray-700 mb-1">
//             Paid Amount
//           </label>
//           <input
//             type="number"
//             id="paidAmount"
//             name="paidAmount"
//             value={formData.paidAmount}
//             onChange={handleChange}
//             min="0"
//             step="0.01"
//             className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//           />
//         </div>
        
//         <div>
//           <label htmlFor="pendingAmount" className="block text-sm font-medium text-gray-700 mb-1">
//             Pending Amount
//           </label>
//           <input
//             type="number"
//             id="pendingAmount"
//             name="pendingAmount"
//             value={formData.pendingAmount}
//             readOnly
//             className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 cursor-not-allowed"
//           />
//         </div>
        
//         <div>
//           <label htmlFor="paymentDate" className="block text-sm font-medium text-gray-700 mb-1">
//             Payment Date
//           </label>
//           <input
//             type="date"
//             id="paymentDate"
//             name="paymentDate"
//             value={formData.paymentDate}
//             onChange={handleChange}
//             className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//           />
//         </div>
        
//         <div>
//           <label htmlFor="paymentMethod" className="block text-sm font-medium text-gray-700 mb-1">
//             Payment Method
//           </label>
//           <select
//             id="paymentMethod"
//             name="paymentMethod"
//             value={formData.paymentMethod}
//             onChange={handleChange}
//             className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//           >
//             <option value="">Select payment method</option>
//             <option value="cash">Cash</option>
//             <option value="bank_transfer">Bank Transfer</option>
//             <option value="cheque">Cheque</option>
//             <option value="online">Online Payment</option>
//             <option value="card">Card</option>
//           </select>
//         </div>
//       </div>
      
//       <div>
//         <label htmlFor="remarks" className="block text-sm font-medium text-gray-700 mb-1">
//           Remarks
//         </label>
//         <textarea
//           id="remarks"
//           name="remarks"
//           value={formData.remarks}
//           onChange={handleChange}
//           rows={3}
//           className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//         />
//       </div>
      
//       <div className="flex justify-end space-x-3 pt-4">
//         <Button variant="secondary" onClick={onCancel}>
//           Cancel
//         </Button>
//         <Button type="submit">
//           {fee ? 'Update Fee Record' : 'Add Fee Record'}
//         </Button>
//       </div>
//     </form>
//   );
// };



// src/components/Fee/FeeForm.tsx
import React, { useState, useEffect } from "react";
import { Button } from "../UI/Button";
import { Student, FeeRecord } from "../../types";
import axios from "axios";

interface FeeFormProps {
  students: Student[];
  fee?: FeeRecord;
  onSubmit: (fee: Omit<FeeRecord, "id" | "createdAt">) => void;
  onCancel: () => void;
}

export const FeeForm: React.FC<FeeFormProps> = ({
  students,
  fee,
  onSubmit,
  onCancel,
}) => {
  const [formData, setFormData] = useState({
    studentId: "",
    totalFee: 0,
    paidAmount: 0,
    pendingAmount: 0,
    paymentDate: "",
    paymentMethod: "",
    remarks: "",
    academicYear: new Date().getFullYear().toString(),
  });

  // 🔁 Normalize backend → frontend values
  const normalizePaymentMethod = (value: string) => {
    switch (value) {
      case "Cash":
        return "cash";
      case "Bank Transfer":
        return "bank_transfer";
      case "Cheque":
        return "cheque";
      case "Online Payment":
        return "online";
      case "Card":
        return "card";
      default:
        return "";
    }
  };

  const mapPaymentMethod = (value: string) => {
    switch (value) {
      case "cash":
        return "Cash";
      case "bank_transfer":
        return "Bank Transfer";
      case "cheque":
        return "Cheque";
      case "online":
        return "Online Payment";
      case "card":
        return "Card";
      default:
        return "";
    }
  };

  // 🔄 Load fee record for edit
  useEffect(() => {
    if (fee) {
      setFormData({
        studentId:
          fee.studentId || "",
        totalFee: fee.totalFee,
        paidAmount: fee.paidAmount,
        pendingAmount: fee.pendingAmount,
        paymentDate: fee.paymentDate
          ? new Date(fee.paymentDate).toISOString().split("T")[0]
          : "",
        paymentMethod: normalizePaymentMethod(fee.paymentMethod || ""),
        remarks: fee.remarks || "",
        academicYear: fee.academicYear,
      });
    }
  }, [fee, students]);

  // 🔄 Auto-calc pending
  useEffect(() => {
    const pending = formData.totalFee - formData.paidAmount;
    setFormData((prev) => ({
      ...prev,
      pendingAmount: Math.max(0, pending),
    }));
  }, [formData.totalFee, formData.paidAmount]);

  // ✅ Submit with backend field mapping
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const student = students.find(
      (s) => s.id === formData.studentId // use id as per Student type
    );

    if (!student) {
      alert("Please select a valid student");
      return;
    }

    const payload = {
      studentName: student.fullName,
      academicYear: formData.academicYear,
      totalFeeAmount: formData.totalFee,
      paidAmount: formData.paidAmount,
      pendingAmount: formData.pendingAmount,
      paymentDate: formData.paymentDate
        ? new Date(formData.paymentDate)
        : new Date(),
      paymentMethod: mapPaymentMethod(formData.paymentMethod),
      remarks: formData.remarks,
    };

    try {
      const response = await axios.post(
        "http://localhost:5000/api/fees/create",
        payload
      );
      console.log("Fee record created:", response.data);
      onSubmit(response.data.data);
    } catch (error) {
      console.error("Error saving fee record:", error);
      alert("Failed to save fee record");
    }
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "number" ? parseFloat(value) || 0 : value,
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Student */}
        <div>
          <label
            htmlFor="studentId"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Student *
          </label>
          <select
            id="studentId"
            name="studentId"
            value={formData.studentId}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">Select a student</option>
            {students.map((student) => (
              <option key={student.id} value={student.id}>
                {student.fullName} - {student.class} {student.section} (Roll:{" "}
                {student.rollNumber})
              </option>
            ))}
          </select>
        </div>

        {/* Academic Year */}
        <div>
          <label
            htmlFor="academicYear"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Academic Year *
          </label>
          <input
            type="text"
            id="academicYear"
            name="academicYear"
            value={formData.academicYear}
            onChange={handleChange}
            required
            placeholder="e.g., 2024-25"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* Total Fee */}
        <div>
          <label
            htmlFor="totalFee"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Total Fee Amount *
          </label>
          <input
            type="number"
            id="totalFee"
            name="totalFee"
            value={formData.totalFee}
            onChange={handleChange}
            required
            min="0"
            step="0.01"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* Paid */}
        <div>
          <label
            htmlFor="paidAmount"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Paid Amount
          </label>
          <input
            type="number"
            id="paidAmount"
            name="paidAmount"
            value={formData.paidAmount}
            onChange={handleChange}
            min="0"
            step="0.01"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* Pending */}
        <div>
          <label
            htmlFor="pendingAmount"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Pending Amount
          </label>
          <input
            type="number"
            id="pendingAmount"
            name="pendingAmount"
            value={formData.pendingAmount}
            readOnly
            className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 cursor-not-allowed"
          />
        </div>

        {/* Date */}
        <div>
          <label
            htmlFor="paymentDate"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Payment Date
          </label>
          <input
            type="date"
            id="paymentDate"
            name="paymentDate"
            value={formData.paymentDate}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* Method */}
        <div>
          <label
            htmlFor="paymentMethod"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Payment Method
          </label>
          <select
            id="paymentMethod"
            name="paymentMethod"
            value={formData.paymentMethod}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">Select payment method</option>
            <option value="cash">Cash</option>
            <option value="bank_transfer">Bank Transfer</option>
            <option value="cheque">Cheque</option>
            <option value="online">Online Payment</option>
            <option value="card">Card</option>
          </select>
        </div>
      </div>

      {/* Remarks */}
      <div>
        <label
          htmlFor="remarks"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Remarks
        </label>
        <textarea
          id="remarks"
          name="remarks"
          value={formData.remarks}
          onChange={handleChange}
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      {/* Actions */}
      <div className="flex justify-end space-x-3 pt-4">
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">
          {fee ? "Update Fee Record" : "Add Fee Record"}
        </Button>
      </div>
    </form>
  );
};
