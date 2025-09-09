// import React, { useState, useEffect } from 'react';
// import { Button } from '../UI/Button';
// import { Teacher, SalaryRecord } from '../../types';
// import { getCurrentDate } from '../../utils/dateUtils';
// import axios from "axios";

// interface SalaryFormProps {
//   teachers: Teacher[];
//   salary?: SalaryRecord;
//   onSubmit: (salary: Omit<SalaryRecord, 'id' | 'createdAt'>) => void;
//   onCancel: () => void;
// }

// export const SalaryForm: React.FC<SalaryFormProps> = ({ teachers, salary, onSubmit, onCancel }) => {
//   const [formData, setFormData] = useState({
//     teacherId: '',
//     amount: 0,
//     paymentDate: getCurrentDate(),
//     month: new Date().toLocaleString('default', { month: 'long' }),
//     year: new Date().getFullYear().toString(),
//     paymentMethod: '',
//     remarks: ''
//   });

//   useEffect(() => {
//     if (salary) {
//       setFormData({
//         teacherId: salary.teacherId,
//         amount: salary.amount,
//         paymentDate: salary.paymentDate,
//         month: salary.month,
//         year: salary.year,
//         paymentMethod: salary.paymentMethod || '',
//         remarks: salary.remarks || ''
//       });
//     }
//   }, [salary]);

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

//   const handleTeacherChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
//     const teacherId = e.target.value;
//     const teacher = teachers.find(t => t.id === teacherId);
//     setFormData(prev => ({
//       ...prev,
//       teacherId,
//       amount: teacher ? teacher.monthlySalary : 0
//     }));
//   };

//   const months = [
//     'January', 'February', 'March', 'April', 'May', 'June',
//     'July', 'August', 'September', 'October', 'November', 'December'
//   ];

//   const currentYear = new Date().getFullYear();
//   const years = Array.from({ length: 5 }, (_, i) => currentYear - 2 + i);
  

//   return (
//     <form onSubmit={handleSubmit} className="space-y-4">
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//         <div>
//           <label htmlFor="teacherId" className="block text-sm font-medium text-gray-700 mb-1">
//             Teacher *
//           </label>
//           <select
//             id="teacherId"
//             name="teacherId"
//             value={formData.teacherId}
//             onChange={handleTeacherChange}
//             required
//             className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//           >
//             <option value="">Select a teacher</option>
//             {teachers.map((teacher) => (
//               <option key={teacher.id} value={teacher.id}>
//                 {teacher.fullName} - ₹{teacher.monthlySalary.toLocaleString()}/month
//               </option>
//             ))}
//           </select>
//         </div>
        
//         <div>
//           <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-1">
//             Salary Amount *
//           </label>
//           <input
//             type="number"
//             id="amount"
//             name="amount"
//             value={formData.amount}
//             onChange={handleChange}
//             required
//             min="0"
//             step="0.01"
//             className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//           />
//         </div>
        
//         <div>
//           <label htmlFor="month" className="block text-sm font-medium text-gray-700 mb-1">
//             Month *
//           </label>
//           <select
//             id="month"
//             name="month"
//             value={formData.month}
//             onChange={handleChange}
//             required
//             className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//           >
//             {months.map((month) => (
//               <option key={month} value={month}>
//                 {month}
//               </option>
//             ))}
//           </select>
//         </div>
        
//         <div>
//           <label htmlFor="year" className="block text-sm font-medium text-gray-700 mb-1">
//             Year *
//           </label>
//           <select
//             id="year"
//             name="year"
//             value={formData.year}
//             onChange={handleChange}
//             required
//             className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//           >
//             {years.map((year) => (
//               <option key={year} value={year.toString()}>
//                 {year}
//               </option>
//             ))}
//           </select>
//         </div>
        
//         <div>
//           <label htmlFor="paymentDate" className="block text-sm font-medium text-gray-700 mb-1">
//             Payment Date *
//           </label>
//           <input
//             type="date"
//             id="paymentDate"
//             name="paymentDate"
//             value={formData.paymentDate}
//             onChange={handleChange}
//             required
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
//           {salary ? 'Update Salary Record' : 'Add Salary Record'}
//         </Button>
//       </div>
//     </form>
//   );
// };




import React, { useState, useEffect } from 'react';
import { Button } from '../UI/Button';
import { Teacher, SalaryRecord } from '../../types';
import { getCurrentDate } from '../../utils/dateUtils';
import axios from "axios";

interface SalaryFormProps {
  teachers: Teacher[];
  salary?: SalaryRecord;
  onSubmit: (salary: Omit<SalaryRecord, 'id' | 'createdAt'>) => void;
  onCancel: () => void;
}

export const SalaryForm: React.FC<SalaryFormProps> = ({ teachers, salary, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    teacherId: '',
    amount: 0,
    paymentDate: getCurrentDate(),
    month: new Date().toLocaleString('default', { month: 'long' }),
    year: new Date().getFullYear().toString(),
    paymentMethod: '',
    remarks: ''
  });

  useEffect(() => {
    if (salary) {
      setFormData({
        teacherId: salary.teacherId,
        amount: salary.amount,
        paymentDate: salary.paymentDate,
        month: salary.month,
        year: salary.year,
        paymentMethod: salary.paymentMethod || '',
        remarks: salary.remarks || ''
      });
    }
  }, [salary]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? parseFloat(value) || 0 : value
    }));
  };

  const handleTeacherChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const teacherId = e.target.value;
    const teacher = teachers.find(t => t.id === teacherId);
    setFormData(prev => ({
      ...prev,
      teacherId,
      amount: teacher ? teacher.monthlySalary : 0
    }));
  };

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 5 }, (_, i) => currentYear - 2 + i);

  // ✅ Final merged handleSubmit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await axios.post("http://localhost:5000/api/salaries/create", formData);
      console.log("Salary record created:", response.data);
      onSubmit(formData); // still call parent callback
    } catch (error) {
      console.error("Error saving salary record:", error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="teacherId" className="block text-sm font-medium text-gray-700 mb-1">
            Teacher *
          </label>
          <select
            id="teacherId"
            name="teacherId"
            value={formData.teacherId}
            onChange={handleTeacherChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">Select a teacher</option>
            {teachers.map((teacher) => (
              <option key={teacher.id} value={teacher.id}>
                {teacher.fullName} - ₹{teacher.monthlySalary.toLocaleString()}/month
              </option>
            ))}
          </select>
        </div>
        
        <div>
          <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-1">
            Salary Amount *
          </label>
          <input
            type="number"
            id="amount"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
            required
            min="0"
            step="0.01"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        
        <div>
          <label htmlFor="month" className="block text-sm font-medium text-gray-700 mb-1">
            Month *
          </label>
          <select
            id="month"
            name="month"
            value={formData.month}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {months.map((month) => (
              <option key={month} value={month}>
                {month}
              </option>
            ))}
          </select>
        </div>
        
        <div>
          <label htmlFor="year" className="block text-sm font-medium text-gray-700 mb-1">
            Year *
          </label>
          <select
            id="year"
            name="year"
            value={formData.year}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {years.map((year) => (
              <option key={year} value={year.toString()}>
                {year}
              </option>
            ))}
          </select>
        </div>
        
        <div>
          <label htmlFor="paymentDate" className="block text-sm font-medium text-gray-700 mb-1">
            Payment Date *
          </label>
          <input
            type="date"
            id="paymentDate"
            name="paymentDate"
            value={formData.paymentDate}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        
        <div>
          <label htmlFor="paymentMethod" className="block text-sm font-medium text-gray-700 mb-1">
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
            <option value="online_payment">Online Payment</option>
          </select>
        </div>
      </div>
      
      <div>
        <label htmlFor="remarks" className="block text-sm font-medium text-gray-700 mb-1">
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
      
      <div className="flex justify-end space-x-3 pt-4">
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">
          {salary ? 'Update Salary Record' : 'Add Salary Record'}
        </Button>
      </div>
    </form>
  );
};
