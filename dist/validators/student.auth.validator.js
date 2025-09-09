// src/validators/student.auth.validator.ts
import { z } from "zod";
export const studentSchema = z.object({
    fullName: z
        .string("Student name is required")
        .trim()
        .min(2, "Student name must be at least 2 characters")
        .max(100, "Student name must not exceed 100 characters"),
    rollNumber: z
        .number("Roll number is required")
        .min(1, "Roll number must be at least 1"),
    className: z
        .number("Class is required")
        .min(1, "Class must be at least 1"),
    section: z
        .string("Section is required")
        .trim()
        .min(1, "Section is required")
        .max(100, "Section must not exceed 100 characters"),
    dateOfBirth: z
        .string()
        .refine((val) => !isNaN(Date.parse(val)), {
        message: "Invalid date format for date of birth",
    }),
    parentContact: z
        .string("Parent contact is required")
        .regex(/^\d{10}$/, "Parent contact must be exactly 10 digits"),
    address: z
        .string("Address is required")
        .trim()
        .min(5, "Address must be at least 5 characters"),
    enrollmentDate: z
        .string("Enrollment date is required")
        .refine((val) => !isNaN(Date.parse(val)), {
        message: "Invalid date format for enrollment date",
    }),
});
//# sourceMappingURL=student.auth.validator.js.map