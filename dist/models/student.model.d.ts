import { Document } from "mongoose";
export interface IStudent extends Document {
    fullName: string;
    className: string;
    section: string;
    rollNumber: number;
    dateOfBirth?: Date;
    parentContact: {
        phone: string;
    };
    enrollmentDate: Date;
    address: string;
}
declare const Student: import("mongoose").Model<IStudent, {}, {}, {}, Document<unknown, {}, IStudent, {}, {}> & IStudent & Required<{
    _id: unknown;
}> & {
    __v: number;
}, any>;
export default Student;
//# sourceMappingURL=student.model.d.ts.map