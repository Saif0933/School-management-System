import React, { useState } from "react";

type Student = {
  id: number;
  name: string;
  roll: number;
  section: string;
  status: "present" | "absent" | null;
};

const AttendancePage: React.FC = () => {
  const [date, setDate] = useState<string>(new Date().toISOString().split("T")[0]);

  const [students, setStudents] = useState<Student[]>([
    { id: 1, name: "Saif", roll: 57, section: "A", status: null },
    { id: 2, name: "Ravi", roll: 43, section: "B", status: null },
    { id: 3, name: "Amit", roll: 89, section: "A", status: null },
  ]);

  // ✅ Mark attendance by button
  const markAttendance = (id: number, status: "present" | "absent") => {
    setStudents((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status } : s))
    );
  };

  // ✅ Mark attendance by details (name, roll, section)
  const markAttendanceByDetails = (
    name: string,
    roll: number,
    section: string,
    status: "present" | "absent"
  ) => {
    setStudents((prev) =>
      prev.map((s) =>
        s.name === name && s.roll === roll && s.section === section
          ? { ...s, status }
          : s
      )
    );
  };

  // ✅ Download report as CSV
  const downloadReport = () => {
    const header = "Name,Roll,Section,Status,Date\n";
    const rows = students
      .map(
        (s) =>
          `${s.name},${s.roll},${s.section},${s.status || "Pending"},${date}`
      )
      .join("\n");
    const csvContent = header + rows;

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `attendance_${date}.csv`);
    link.click();
  };

  // ✅ Count Present / Absent
  const presentCount = students.filter((s) => s.status === "present").length;
  const absentCount = students.filter((s) => s.status === "absent").length;
  const total = students.length;

  return (
    <div className="p-4 space-y-4">
      <h2 className="text-xl font-bold">
        Student Attendance - {new Date(date).toLocaleDateString()}
      </h2>

      {/* Date Picker */}
      <div>
        <label className="font-medium mr-2">Select Date:</label>
        <input
        title="date"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="border px-2 py-1 rounded"
        />
      </div>

      {/* Download Report */}
      <button
        onClick={downloadReport}
        className="bg-blue-600 text-white px-4 py-2 rounded shadow"
      >
        Download Report
      </button>

      {/* Student List */}
      <div className="space-y-2">
        {students.map((s) => (
          <div
            key={s.id}
            className="flex justify-between items-center border p-3 rounded shadow-sm"
          >
            <div>
              <p className="font-semibold">
                {s.name} | Roll: {s.roll} | Section: {s.section}
              </p>
              <p className="text-sm">
                Status:{" "}
                <span
                  className={
                    s.status === "present"
                      ? "text-green-600"
                      : s.status === "absent"
                      ? "text-red-600"
                      : "text-gray-500"
                  }
                >
                  {s.status || "Pending"}
                </span>
              </p>
            </div>
            <div className="space-x-2">
              <button
                className={`px-3 py-1 rounded ${
                  s.status === "present"
                    ? "bg-green-600 text-white"
                    : "bg-gray-200"
                }`}
                onClick={() => markAttendance(s.id, "present")}
              >
                Present
              </button>
              <button
                className={`px-3 py-1 rounded ${
                  s.status === "absent" ? "bg-red-600 text-white" : "bg-gray-200"
                }`}
                onClick={() => markAttendance(s.id, "absent")}
              >
                Absent
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="mt-4 font-medium">
         Present: {presentCount} | Absent: {absentCount} | Total: {total}
      </div>
    </div>
  );
};

export default AttendancePage;
