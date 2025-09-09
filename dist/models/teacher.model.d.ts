import { Document } from "mongoose";
export interface ITeacher extends Document {
    fullName: string;
    subject: string;
    qualifications: string;
    contactNumber: string;
    joiningDate: Date;
    monthlySalary: number;
    email: string;
    address: string;
    createdAt?: Date;
    updatedAt?: Date;
}
export declare const Teacher: import("mongoose").Model<ITeacher, {}, {}, {}, Document<unknown, {}, ITeacher, {}, {}> & ITeacher & Required<{
    _id: unknown;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=teacher.model.d.ts.map