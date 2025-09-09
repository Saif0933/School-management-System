// import React from 'react';
// import { 
//   Users, 
//   UserCheck, 
//   CreditCard, 
//   GraduationCap, 
//   Calendar, 
//   DollarSign,
//   BarChart3,
//   Menu,
//   X
// } from 'lucide-react';

// interface SidebarProps {
//   activeSection: string;
//   setActiveSection: (section: string) => void;
//   isOpen: boolean;
//   setIsOpen: (isOpen: boolean) => void;
// }

// const menuItems = [
//   { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
//   { id: 'students', label: 'Students', icon: GraduationCap },
//   { id: 'student-attendance', label: 'Student Attendance', icon: UserCheck },
//   { id: 'fees', label: 'Fee Management', icon: CreditCard },
//   { id: 'teachers', label: 'Teachers', icon: Users },
//   { id: 'teacher-attendance', label: 'Teacher Attendance', icon: Calendar },
//   { id: 'salaries', label: 'Salary Management', icon: DollarSign },
// ];

// export const Sidebar: React.FC<SidebarProps> = ({
//   activeSection, 
//   setActiveSection, 
//   isOpen, 
//   setIsOpen 
// }) => {
//   return (
//     <>
//       {/* Mobile overlay */}
//       {isOpen && (
//         <div 
//           className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
//           onClick={() => setIsOpen(false)}
//         />
//       )}
      
//       {/* Sidebar */}
//       <div className={`
//         fixed top-0 left-0 h-full bg-white shadow-xl z-50 transition-transform duration-300 ease-in-out
//         w-64 ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0
//       `}>
//         <div className="flex items-center justify-between p-6 border-b border-gray-200">
//           <h1 className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">School Manager</h1>
//           <button
//             type="button"
//             onClick={() => setIsOpen(false)}
//             className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors">
//             <X className="w-5 h-5" />
//           </button>
//         </div>
        
//         <nav className="p-4 space-y-2">
//           {menuItems.map((item) => {
//             const Icon = item.icon;
//             return (
//               <button
//                 type="button"
//                 key={item.id}
//                 onClick={() => {
//                   setActiveSection(item.id);
//                   setIsOpen(false);
//                 }}
//                 className={`
//                   w-full flex items-center space-x-3 p-3 rounded-lg transition-all duration-200
//                   ${activeSection === item.id 
//                     ? 'bg-blue-50 text-blue-700 border-l-4 border-blue-700' 
//                     : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
//                   }
//                 `}
//               >
//                 <Icon className="w-5 h-5" />
//                 <span className="font-medium">{item.label}</span>
//               </button>
//             );
//           })}
//         </nav>
//       </div>
      
//       {/* Mobile menu button */}
//       <button
//         type="button"
//         onClick={() => setIsOpen(true)}
//         className="lg:hidden fixed top-4 left-4 z-30 p-3 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow"
//       >
//         <Menu className="w-6 h-6" />
//       </button>
//     </>
//   );
// };


import { Link, useLocation } from 'react-router-dom';
import {
  Users,
  UserCheck,
  CreditCard,
  GraduationCap,
  Calendar,
  DollarSign,
  BarChart3,
  Menu,
  X
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

const menuItems = [
  { path: '/', label: 'Dashboard', icon: BarChart3 },
  { path: '/students', label: 'Students', icon: GraduationCap },
  { path: '/student-attendance', label: 'Student Attendance', icon: UserCheck },
  { path: '/fees', label: 'Fee Management', icon: CreditCard },
  { path: '/teachers', label: 'Teachers', icon: Users },
  { path: '/teacher-attendance', label: 'Teacher Attendance', icon: Calendar },
  { path: '/salaries', label: 'Salary Management', icon: DollarSign },
];

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, setIsOpen }) => {
  const location = useLocation();

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`
        fixed top-0 left-0 h-full bg-white shadow-xl z-50 transition-transform duration-300 ease-in-out
        w-64 ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0
      `}
      >
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h1 className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
            School Manager
          </h1>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="p-4 space-y-2">
          {menuItems.map(({ path, label, icon: Icon }) => (
            <Link
              key={path}
              to={path}
              onClick={() => setIsOpen(false)}
              className={`
                w-full flex items-center space-x-3 p-3 rounded-lg transition-all duration-200
                ${
                  location.pathname === path
                    ? 'bg-blue-50 text-blue-700 border-l-4 border-blue-700'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }
              `}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{label}</span>
            </Link>
          ))}
        </nav>
      </div>

      {/* Mobile menu button */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-30 p-3 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow"
      >
        <Menu className="w-6 h-6" />
      </button>
    </>
  );
};
