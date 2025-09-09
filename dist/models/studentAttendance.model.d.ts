import { Document, Types } from "mongoose";
export interface IStudentAttendance extends Document {
    studentId: Types.ObjectId;
    date: Date;
    status: "present" | "absent";
    createdAt?: Date;
    updatedAt?: Date;
}
export declare const StudentAttendance: import("mongoose").Model<IStudentAttendance, {}, {}, {}, Document<unknown, {}, IStudentAttendance, {}, {}> & IStudentAttendance & Required<{
    _id: unknown;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=studentAttendance.model.d.ts.map