import { Document, Types } from "mongoose";
export interface ITeacherAttendance extends Document {
    teacherId: Types.ObjectId;
    date: Date;
    status: "present" | "absent";
    createdAt?: Date;
    updatedAt?: Date;
}
export declare const TeacherAttendance: import("mongoose").Model<ITeacherAttendance, {}, {}, {}, Document<unknown, {}, ITeacherAttendance, {}, {}> & ITeacherAttendance & Required<{
    _id: unknown;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=teacherAttendance.model.d.ts.map