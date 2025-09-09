// import React, { useState, useEffect } from 'react';
// import { Button } from '../UI/Button';
// import { Teacher } from '../../types';
// import { getCurrentDate } from '../../utils/dateUtils';
// import axios from 'axios';

// interface TeacherFormProps {
//   teacher?: Teacher;
//   onSubmit: (teacher: Omit<Teacher, 'id' | 'createdAt'>) => void;
//   onCancel: () => void;
// }

// export const TeacherForm: React.FC<TeacherFormProps> = ({ teacher, onSubmit, onCancel }) => {
//   const [formData, setFormData] = useState({
//     fullName: '',
//     subject: '',
//     qualifications: '',
//     contactNumber: '',
//     email: '',
//     address: '',
//     joiningDate: getCurrentDate(),
//     monthlySalary: 0
//   });

//   useEffect(() => {
//     if (teacher) {
//       setFormData({
//         fullName: teacher.fullName,
//         subject: teacher.subject || '',
//         qualifications: teacher.qualifications || '',
//         contactNumber: teacher.contactNumber || '',
//         address: teacher.address || '',
//         email: teacher.email || '',
//         joiningDate: teacher.joiningDate,
//         monthlySalary: teacher.monthlySalary
//       });
//     }
//   }, [teacher]);

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     onSubmit(formData);
//   };

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
//     const { name, value, type } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: type === 'number' ? parseFloat(value) || 0 : value
//     }));
//   };

//   return (
//     <form onSubmit={handleSubmit} className="space-y-4">
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//         <div>
//           <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
//             Full Name *
//           </label>
//           <input
//             type="text"
//             placeholder='Enter full name'
//             id="fullName"
//             name="fullName"
//             value={formData.fullName}
//             onChange={handleChange}
//             required
//             className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//           />
//         </div>
        
//         <div>
//           <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">
//             Subject *
//           </label>
//           <input
//             type="text"
//             id="subject"
//             name="subject"
//             value={formData.subject}
//             onChange={handleChange}
//             className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//           />
//         </div>
        
//         <div>
//           <label htmlFor="qualifications" className="block text-sm font-medium text-gray-700 mb-1">
//             Qualifications *
//           </label>
//           <input
//             type="text"
//             placeholder='Enter qualifications'
//             id="qualifications"
//             name="qualifications"
//             value={formData.qualifications}
//             onChange={handleChange}
//             className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//           />
//         </div>
        
//         <div>
//           <label htmlFor="contact" className="block text-sm font-medium text-gray-700 mb-1">
//             Contact Number *
//           </label>
//           <input
//             type="tel"
//             placeholder='Enter contact number'
//             id="contactNumber"
//             name="contactNumber"
//             value={formData.contactNumber}
//             onChange={handleChange}
//             className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//           />
//         </div>
        
//         <div>
//           <label htmlFor="joiningDate" className="block text-sm font-medium text-gray-700 mb-1">
//             Joining Date *
//           </label>
//           <input
//             type="date"
//             id="joiningDate"
//             name="joiningDate"
//             value={formData.joiningDate}
//             onChange={handleChange}
//             required
//             className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//           />
//         </div>
        
//         <div>
//           <label htmlFor="monthlySalary" className="block text-sm font-medium text-gray-700 mb-1">
//             Monthly Salary *
//           </label>
//           <input
//             type="number"
//             id="monthlySalary"
//             name="monthlySalary"
//             value={formData.monthlySalary}
//             onChange={handleChange}
//             required
//             min="0"
//             step="0.01"
//             className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//           />
//         </div>
//       </div>


//       <div>
//           <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
//             Email *
//           </label>
//           <input
//             type="email"
//             id="email"
//             name="email"
//             value={formData.email}
//             onChange={handleChange}
//             required
//             min="0"
//             step="0.01"
//             className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//           />
//         </div>

//       <div>
//         <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">
//           Address
//         </label>
//         <textarea
//           id="address"
//           name="address"
//           value={formData.address}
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
//           {teacher ? 'Update Teacher' : 'Add Teacher'}
//         </Button>
//       </div>
//     </form>
//   );
// };




import React, { useState, useEffect } from "react";
import { Button } from "../UI/Button";
import { Teacher } from "../../types";
import { getCurrentDate } from "../../utils/dateUtils";
import axios from "axios";

interface TeacherFormProps {
  teacher?: Teacher;
  onSubmit: (teacher: Teacher) => void; // send back saved teacher from backend
  onCancel: () => void;
}

export const TeacherForm: React.FC<TeacherFormProps> = ({ teacher, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    fullName: "",
    subject: "",
    qualifications: "",
    contactNumber: "",
    email: "",
    address: "",
    joiningDate: getCurrentDate(),
    monthlySalary: 0,
  });

  useEffect(() => {
    if (teacher) {
      setFormData({
        fullName: teacher.fullName,
        subject: teacher.subject || "",
        qualifications: teacher.qualifications || "",
        contactNumber: teacher.contactNumber || "",
        address: teacher.address || "",
        email: teacher.email || "",
        joiningDate: teacher.joiningDate,
        monthlySalary: teacher.monthlySalary,
      });
    }
  }, [teacher]);

  // ✅ Save to backend
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      let response;
      if (teacher?._id) {
        // Update teacher
        response = await axios.put(
          `http://localhost:5000/api/teachers/${teacher._id}`,
          formData
        );
      } else {
        // Create teacher
        response = await axios.post(
          "http://localhost:5000/api/teachers/create",
          formData
        );
      }
      onSubmit(response.data.data); // return saved teacher
    } catch (error: any) {
      console.error("❌ Error saving teacher:", error.response?.data || error.message);
      alert(error.response?.data?.message || "Something went wrong");
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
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
        {/* Full Name */}
        <div>
          <label
            htmlFor="fullName"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Full Name *
          </label>
          <input
            type="text"
            placeholder="Enter full name"
            id="fullName"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* Subject */}
        <div>
          <label
            htmlFor="subject"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Subject *
          </label>
          <input
            type="text"
            id="subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* Qualifications */}
        <div>
          <label
            htmlFor="qualifications"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Qualifications *
          </label>
          <input
            type="text"
            placeholder="Enter qualifications"
            id="qualifications"
            name="qualifications"
            value={formData.qualifications}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* Contact Number */}
        <div>
          <label
            htmlFor="contactNumber"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Contact Number *
          </label>
          <input
            type="tel"
            placeholder="Enter contact number"
            id="contactNumber"
            name="contactNumber"
            value={formData.contactNumber}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* Joining Date */}
        <div>
          <label
            htmlFor="joiningDate"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Joining Date *
          </label>
          <input
            type="date"
            id="joiningDate"
            name="joiningDate"
            value={formData.joiningDate}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* Monthly Salary */}
        <div>
          <label
            htmlFor="monthlySalary"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Monthly Salary *
          </label>
          <input
            type="number"
            id="monthlySalary"
            name="monthlySalary"
            value={formData.monthlySalary}
            onChange={handleChange}
            required
            min="0"
            step="0.01"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Email */}
      <div>
        <label
          htmlFor="email"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Email *
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      {/* Address */}
      <div>
        <label
          htmlFor="address"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Address
        </label>
        <textarea
          id="address"
          name="address"
          value={formData.address}
          onChange={handleChange}
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      {/* Buttons */}
      <div className="flex justify-end space-x-3 pt-4">
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">
          {teacher ? "Update Teacher" : "Add Teacher"}
        </Button>
      </div>
    </form>
  );
};
