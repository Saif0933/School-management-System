import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Student } from "../../types";
import { getCurrentDate } from "../../utils/dateUtils";
import { Button } from "../UI/Button";

// Zod schema for form validation
const studentSchema = z.object({
  fullName: z.string().min(2, "Name is required"),
  rollNumber: z.string().min(1, "Roll number is required"),
  className: z.string().min(1, "Class is required"),
  section: z.string().min(1, "Section is required"),
  dateOfBirth: z.string().optional(),
  parentContact: z
    .string()
    .min(10, "Parent contact is required")
    .regex(/^[0-9]{10}$/, { message: "Parent contact must be a 10-digit number" }),
  address: z.string().optional(), 
  enrollmentDate: z.string().min(1, "Enrollment date is required"),
});

type StudentFormData = z.infer<typeof studentSchema>;

interface StudentFormProps {
  student?: Student;
  onSubmit: (student: Omit<Student, "id" | "createdAt">) => void;
  onCancel: () => void;
}

export const StudentForm: React.FC<StudentFormProps> = ({
  student,
  onSubmit,
  onCancel,
}) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<StudentFormData>({
    resolver: zodResolver(studentSchema),
    defaultValues: {
      fullName: "",
      className: "",
      section: "",
      rollNumber: "",
      dateOfBirth: "",
      parentContact: "",
      address: "",
      enrollmentDate: getCurrentDate(),
    },
  });

  useEffect(() => {
    if (student) {
      reset(student);
    }
  }, [student, reset]);

  const onFormSubmit = async (data: StudentFormData) => {
    console.log("Creating student with data:", data);
    const response = await axios.post("http://localhost:5000/api/students/create", data);
    console.log("Student created:", response.data);
    onSubmit(data);
  };

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Name */}
        <div>
          <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-1">
            Full Name *
          </label>
          <input
            {...register("fullName")}
            type="text"
            id="fullName"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          {errors.fullName && <p className="text-red-500 text-sm">{errors.fullName.message}</p>}
        </div>

        {/* Roll Number */}
        <div>
          <label htmlFor="rollNumber" className="block text-sm font-medium text-gray-700 mb-1">
            Roll Number *
          </label>
          <input
            {...register("rollNumber")}
            type="text"
            id="rollNumber"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          {errors.rollNumber && <p className="text-red-500 text-sm">{errors.rollNumber.message}</p>}
        </div>

        {/* Class */}
        <div>
          <label htmlFor="className" className="block text-sm font-medium text-gray-700 mb-1">
            Class *
          </label>
          <input
            {...register("className")}
            type="text"
            id="className"
            placeholder="e.g., 10th, 12th"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          {errors.className && <p className="text-red-500 text-sm">{errors.className.message}</p>}
        </div>

        {/* Section */}
        <div>
          <label htmlFor="section" className="block text-sm font-medium text-gray-700 mb-1">
            Section *
          </label>
          <input
            {...register("section")}
            type="text"
            id="section"
            placeholder="e.g., A, B, C"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          {errors.section && <p className="text-red-500 text-sm">{errors.section.message}</p>}
        </div>

        {/* Date of Birth */}
        <div>
          <label htmlFor="dateOfBirth" className="block text-sm font-medium text-gray-700 mb-1">
            Date of Birth
          </label>
          <input
            {...register("dateOfBirth")}
            type="date"
            id="dateOfBirth"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          {errors.dateOfBirth && <p className="text-red-500 text-sm">{errors.dateOfBirth.message}</p>}
        </div>

        {/* Parent Contact */}
        <div>
          <label htmlFor="parentContact" className="block text-sm font-medium text-gray-700 mb-1">
            Parent Contact
          </label>
          <input
            {...register("parentContact")}
            type="tel"
            id="parentContact"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          {errors.parentContact && <p className="text-red-500 text-sm">{errors.parentContact.message}</p>}
        </div>

        {/* Enrollment Date */}
        <div>
          <label htmlFor="enrollmentDate" className="block text-sm font-medium text-gray-700 mb-1">
            Enrollment Date *
          </label>
          <input
            {...register("enrollmentDate")}
            type="date"
            id="enrollmentDate"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          {errors.enrollmentDate && (
            <p className="text-red-500 text-sm">{errors.enrollmentDate.message}</p>
          )}
        </div>
      </div>

      {/* Address */}
      <div>
        <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">
          Address
        </label>
        <textarea
          {...register("address")}
          id="address"
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        {errors.address && <p className="text-red-500 text-sm">{errors.address.message}</p>}
      </div>

      <div className="flex justify-end space-x-3 pt-4">
        <Button variant="secondary" type="button" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Saving..." : student ? "Update Student" : "Add Student"}
        </Button>
      </div>
    </form>
  );
};

