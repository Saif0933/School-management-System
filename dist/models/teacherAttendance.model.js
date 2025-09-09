// src/models/teacherAttendance.model.ts
import { Schema, model, Document, Types } from "mongoose";
// 2️⃣ Define schema
const teacherAttendanceSchema = new Schema({
    teacherId: {
        type: Schema.Types.ObjectId,
        ref: "Teacher",
        required: true,
    },
    date: {
        type: Date,
        required: true,
    },
    status: {
        type: String,
        enum: ["present", "absent"],
        required: true,
    },
}, {
    timestamps: true,
});
// 3️⃣ Ensure no duplicate attendance for the same teacher on the same date
teacherAttendanceSchema.index({ teacherId: 1, date: 1 }, { unique: true });
// 4️⃣ Export model
export const TeacherAttendance = model("TeacherAttendance", teacherAttendanceSchema);
//# sourceMappingURL=teacherAttendance.model.js.map