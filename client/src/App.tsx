// import { useState } from 'react';
// import { Sidebar } from './components/Layout/Sidebar';
// import { Header } from './components/Layout/Header';
// import { Dashboard } from './components/Dashboard/Dashboard';
// import { StudentList } from './components/Students/StudentList';
// import { TeacherList } from './components/Teachers/TeacherList';
// import { AttendanceMarker } from './components/Attendance/AttendanceMarker';
// import { FeeManagement } from './components/Fees/FeeManagement';
// import { SalaryManagement } from './components/Salaries/SalaryManagement';
// import { useSchoolData } from './hooks/useSchoolData';

// function App() {
//   const [activeSection, setActiveSection] = useState('dashboard');
//   const [sidebarOpen, setSidebarOpen] = useState(false);
  
//   const {
//     students,
//     teachers,
//     attendance,
//     fees,
//     salaries,
//     addStudent,
//     updateStudent,
//     deleteStudent,
//     addTeacher,
//     updateTeacher,
//     deleteTeacher,
//     markAttendance,
//     addFee,
//     updateFee,
//     deleteFee,
//     addSalary,
//     updateSalary,
//     deleteSalary,
//     getDashboardStats
//   } = useSchoolData();

//   const getSectionTitle = () => {
//     const titles: Record<string, string> = {
//       dashboard: 'Dashboard',
//       students: 'Student Management',
//       'student-attendance': 'Student Attendance',
//       fees: 'Fee Management',
//       teachers: 'Teacher Management',
//       'teacher-attendance': 'Teacher Attendance',
//       salaries: 'Salary Management'
//     };
//     return titles[activeSection] || 'School Management System';
//   };

//   const renderContent = () => {
//     switch (activeSection) {
//       case 'dashboard':
//         return <Dashboard stats={getDashboardStats()} />;
      
//       case 'students':
//         return (
//           <StudentList
//             students={students}
//             attendance={attendance}
//             fees={fees}
//             onAddStudent={addStudent}
//             onUpdateStudent={updateStudent}
//             onDeleteStudent={deleteStudent}
//           />
//         );
      
//       case 'student-attendance':
//         return (
//           <AttendanceMarker
//             students={students}
//             attendance={attendance}
//             onMarkAttendance={markAttendance}
//             type="student"
//           />
//         );
      
//       case 'fees':
//         return (
//           <FeeManagement
//             students={students}
//             fees={fees}
//             onAddFee={addFee}
//             onUpdateFee={updateFee}
//             onDeleteFee={deleteFee}
//           />
//         );
      
//       case 'teachers':
//         return (
//           <TeacherList
//             teachers={teachers}
//             attendance={attendance}
//             salaries={salaries}
//             onAddTeacher={addTeacher}
//             onUpdateTeacher={updateTeacher}
//             onDeleteTeacher={deleteTeacher}
//           />
//         );
      
//       case 'teacher-attendance':
//         return (
//           <AttendanceMarker
//             teachers={teachers}
//             attendance={attendance}
//             onMarkAttendance={markAttendance}
//             type="teacher"
//           />
//         );
      
//       case 'salaries':
//         return (
//           <SalaryManagement
//             teachers={teachers}
//             salaries={salaries}
//             onAddSalary={addSalary}
//             onUpdateSalary={updateSalary}
//             onDeleteSalary={deleteSalary}
//           />
//         );
      
//       default:
//         return <Dashboard stats={getDashboardStats()} />;
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-50">
//       <Sidebar
//         activeSection={activeSection}
//         setActiveSection={setActiveSection}
//         isOpen={sidebarOpen}
//         setIsOpen={setSidebarOpen}
//       />
      
//       <div className="lg:ml-64 min-h-screen">
//         <Header title={getSectionTitle()} />
        
//         <main className="p-6">
//           {renderContent()}
//         </main>
//       </div>
//     </div>
//   );
// }

// export default App; 


import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Sidebar } from './components/Layout/Sidebar';
import { Header } from './components/Layout/Header';
import { Dashboard } from './components/Dashboard/Dashboard';
import { StudentList } from './components/Students/StudentList';
import { TeacherList } from './components/Teachers/TeacherList';
import {AttendancePage} from './components/Allattendance_Page/AttendancePage';
import { FeeManagement } from './components/Fees/FeeManagement';
import { SalaryManagement } from './components/Salaries/SalaryManagement';
import { useSchoolData } from './hooks/useSchoolData';


function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const {
    students,
    teachers,
    attendance,
    fees,
    salaries,
    addStudent,
    updateStudent,
    deleteStudent,
    addTeacher,
    updateTeacher,
    deleteTeacher,
    AttendancePage,
    addFee,
    updateFee,
    deleteFee,
    addSalary,
    updateSalary,
    deleteSalary,
    getDashboardStats
  } = useSchoolData();

  // Dynamic page title
  const getSectionTitle = () => {
    const titles: Record<string, string> = {
      '/': 'Dashboard',
      '/students': 'Student Management',
      '/student-attendance': 'Student Attendance',
      '/fees': 'Fee Management',
      '/teachers': 'Teacher Management',
      '/teacher-attendance': 'Teacher Attendance',
      '/salaries': 'Salary Management',
    };
    return titles[location.pathname] || 'School Management System';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

      <div className="lg:ml-64 min-h-screen">
        <Header title={getSectionTitle()} />

        <main className="p-6">
          <Routes>
            <Route path="/" element={<Dashboard stats={getDashboardStats()} />} />
            <Route
              path="/students"
              element={
                <StudentList
                  students={students}
                  attendance={attendance}
                  fees={fees}
                  onAddStudent={addStudent}
                  onUpdateStudent={updateStudent}
                  onDeleteStudent={deleteStudent}
                />
              }
            />
            <Route
              path="/student-attendance"
              element={
                <AttendancePage
                  students={students}
                  attendance={attendance}
                  onMarkAttendance={AttendancePage}
                  type="student"
                />
              }
            />
            <Route
              path="/fees"
              element={
                <FeeManagement
                  students={students}
                  fees={fees}
                  onAddFee={addFee}
                  onUpdateFee={updateFee}
                  onDeleteFee={deleteFee}
                />
              }
            />
            <Route
              path="/teachers"
              element={
                <TeacherList
                  teachers={teachers}
                  attendance={attendance}
                  salaries={salaries}
                  onAddTeacher={addTeacher}
                  onUpdateTeacher={updateTeacher}
                  onDeleteTeacher={deleteTeacher}
                />
              }
            />
            <Route
              path="/teacher-attendance"
              element={
                <AttendancePage
                  teachers={teachers}
                  attendance={attendance}
                  onMarkAttendance={AttendancePage}
                  type="teacher"
                />
              }
            />
            <Route
              path="/salaries"
              element={
                <SalaryManagement
                  teachers={teachers}
                  salaries={salaries}
                  onAddSalary={addSalary}
                  onUpdateSalary={updateSalary}
                  onDeleteSalary={deleteSalary}
                />
              }
            />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppLayout />
    </Router>
  );
}
