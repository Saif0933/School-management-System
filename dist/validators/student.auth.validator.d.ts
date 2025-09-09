import { z } from "zod";
export declare const studentSchema: z.ZodObject<{
    fullName: z.ZodString;
    rollNumber: z.ZodNumber;
    className: z.ZodNumber;
    section: z.ZodString;
    dateOfBirth: z.ZodString;
    parentContact: z.ZodString;
    address: z.ZodString;
    enrollmentDate: z.ZodString;
}, z.core.$strip>;
export type StudentInput = z.infer<typeof studentSchema>;
//# sourceMappingURL=student.auth.validator.d.ts.map