import { Document, Types } from "mongoose";
export interface ITeacherSalary extends Document {
    teacherId: Types.ObjectId;
    amount: number;
    month: string;
    year: number;
    paymentDate: Date;
    paymentMethod: "Cash" | "Cheque" | "Bank Transfer" | "Online Payment";
    remarks: string;
    createdAt?: Date;
    updatedAt?: Date;
}
export declare const TeacherSalary: import("mongoose").Model<ITeacherSalary, {}, {}, {}, Document<unknown, {}, ITeacherSalary, {}, {}> & ITeacherSalary & Required<{
    _id: unknown;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=teacherSalary.model.d.ts.map