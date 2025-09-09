import { Document } from "mongoose";
export interface IFee extends Document {
    studentName: string;
    academicYear: string;
    totalFeeAmount: number;
    paidAmount: number;
    pendingAmount: number;
    paymentDate: Date;
    paymentMethod: "Cash" | "Card" | "Online Payment" | "Cheque" | "Bank Transfer";
    remarks?: string;
}
export declare const Fee: import("mongoose").Model<IFee, {}, {}, {}, Document<unknown, {}, IFee, {}, {}> & IFee & Required<{
    _id: unknown;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=fee.model.d.ts.map