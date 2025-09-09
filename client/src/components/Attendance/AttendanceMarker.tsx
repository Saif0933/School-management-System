// import React, { useState } from 'react';
// import { Check, X, Calendar, Users, BarChart3, CheckCircle, XCircle, Download, FileText, Calendar as CalendarIcon, User } from 'lucide-react';
// import { Student, Teacher, AttendanceRecord } from '../../types';
// import { Card } from '../UI/Card';
// import { Button } from '../UI/Button';
// import { getCurrentDate, formatDate } from '../../utils/dateUtils';
// import { AttendanceStats } from './AttendanceStats';
// import { ClassSectionFilter } from '../ClassSection/ClassSectionFilter';
// import { generateAttendanceReport, generateDetailedAttendanceReport } from '../../utils/attendanceReportUtils';

// interface AttendanceMarkerProps {
//   students?: Student[];
//   teachers?: Teacher[];
//   attendance: AttendanceRecord[];
//   onMarkAttendance: (attendance: Omit<AttendanceRecord, 'id'>) => void;
//   type: 'student' | 'teacher';
// }

// export const AttendanceMarker: React.FC<AttendanceMarkerProps> = ({
//   students = [],
//   teachers = [],
//   attendance,
//   onMarkAttendance,
//   type
// }) => {
//   const [selectedDate, setSelectedDate] = useState(getCurrentDate());
//   const [attendanceData, setAttendanceData] = useState<Record<string, 'present' | 'absent'>>({});
//   const [showDownloadMenu, setShowDownloadMenu] = useState(false);
//   const [selectedClass, setSelectedClass] = useState('');
//   const [selectedSection, setSelectedSection] = useState('');

//   const items = type === 'student' ? students : teachers;
  
//   // Filter items based on class and section (only for students)
//   const filteredItems = type === 'student' 
//     ? (items as Student[]).filter(student => 
//         (!selectedClass || student.class === selectedClass) &&
//         (!selectedSection || student.section === selectedSection)
//       )
//     : items;

//   const todayAttendance = attendance.filter(a => a.date === selectedDate);

//   // Get individual attendance count for each item
//   const getIndividualAttendanceCount = (itemId: string) => {
//     const itemAttendance = attendance.filter(a => 
//       type === 'student' ? a.studentId === itemId : a.teacherId === itemId
//     );
//     const totalDays = itemAttendance.length;
//     const presentDays = itemAttendance.filter(a => a.status === 'present').length;
//     const absentDays = totalDays - presentDays;
//     const attendancePercentage = totalDays > 0 ? (presentDays / totalDays) * 100 : 0;
    
//     return {
//       totalDays,
//       presentDays,
//       absentDays,
//       percentage: Math.round(attendancePercentage)
//     };
//   };

//   // Calculate progress statistics
//   const getProgressStats = () => {
//     const totalItems = filteredItems.length;
//     const markedToday = todayAttendance.filter(a => 
//       filteredItems.some(item => 
//         item.id === (type === 'student' ? a.studentId : a.teacherId)
//       )
//     ).length;
//     const presentToday = todayAttendance.filter(a => 
//       a.status === 'present' && 
//       filteredItems.some(item => 
//         item.id === (type === 'student' ? a.studentId : a.teacherId)
//       )
//     ).length;
//     const absentToday = todayAttendance.filter(a => 
//       a.status === 'absent' && 
//       filteredItems.some(item => 
//         item.id === (type === 'student' ? a.studentId : a.teacherId)
//       )
//     ).length;
//     const pendingToday = totalItems - markedToday;
//     const newlyMarked = Object.keys(attendanceData).length;
    
//     return {
//       totalItems,
//       markedToday,
//       presentToday,
//       absentToday,
//       pendingToday,
//       newlyMarked,
//       progressPercentage: totalItems > 0 ? (markedToday / totalItems) * 100 : 0
//     };
//   };

//   const progressStats = getProgressStats();

//   React.useEffect(() => {
//     const existingAttendance: Record<string, 'present' | 'absent'> = {};
//     todayAttendance.forEach(record => {
//       const key = type === 'student' ? record.studentId : record.teacherId;
//       if (key && filteredItems.some(item => item.id === key)) {
//         existingAttendance[key] = record.status;
//       }
//     });
//     setAttendanceData(existingAttendance);
//   }, [selectedDate, todayAttendance, type, filteredItems]);

//   const handleAttendanceChange = (itemId: string, status: 'present' | 'absent') => {
//     setAttendanceData(prev => ({
//       ...prev,
//       [itemId]: status
//     }));
//   };

//   const handleSubmit = () => {
//     let savedCount = 0;
//     Object.entries(attendanceData).forEach(([itemId, status]) => {
//       const existingRecord = todayAttendance.find(a => 
//         type === 'student' ? a.studentId === itemId : a.teacherId === itemId
//       );
      
//       if (!existingRecord) {
//         onMarkAttendance({
//           ...(type === 'student' ? { studentId: itemId } : { teacherId: itemId }),
//           date: selectedDate,
//           status
//         });
//         savedCount++;
//       }
//     });
    
//     // Clear newly marked attendance after saving
//     setAttendanceData(prev => {
//       const updated = { ...prev };
//       Object.keys(updated).forEach(key => {
//         const isExisting = todayAttendance.some(a => 
//           type === 'student' ? a.studentId === key : a.teacherId === key
//         );
//         if (!isExisting) {
//           delete updated[key];
//         }
//       });
//       return updated;
//     });
//   };

//   const handleMarkAllPresent = () => {
//     const newAttendanceData: Record<string, 'present' | 'absent'> = {};
//     filteredItems.forEach(item => {
//       const isAlreadyMarked = todayAttendance.some(a => 
//         type === 'student' ? a.studentId === item.id : a.teacherId === item.id
//       );
//       if (!isAlreadyMarked) {
//         newAttendanceData[item.id] = 'present';
//       }
//     });
//     setAttendanceData(prev => ({ ...prev, ...newAttendanceData }));
//   };

//   const handleMarkAllAbsent = () => {
//     const newAttendanceData: Record<string, 'present' | 'absent'> = {};
//     filteredItems.forEach(item => {
//       const isAlreadyMarked = todayAttendance.some(a => 
//         type === 'student' ? a.studentId === item.id : a.teacherId === item.id
//       );
//       if (!isAlreadyMarked) {
//         newAttendanceData[item.id] = 'absent';
//       }
//     });
//     setAttendanceData(prev => ({ ...prev, ...newAttendanceData }));
//   };

//   const handleClearSelection = () => {
//     const clearedData: Record<string, 'present' | 'absent'> = {};
//     // Keep only existing records for filtered items
//     todayAttendance.forEach(record => {
//       const key = type === 'student' ? record.studentId : record.teacherId;
//       if (key && filteredItems.some(item => item.id === key)) {
//         clearedData[key] = record.status;
//       }
//     });
//     setAttendanceData(clearedData);
//   };

//   // Download handlers
//   const handleDownloadDaily = () => {
//     generateAttendanceReport(students, teachers, attendance, type, 'daily', { selectedDate });
//     setShowDownloadMenu(false);
//   };

//   const handleDownloadMonthly = () => {
//     const currentDate = new Date();
//     generateAttendanceReport(students, teachers, attendance, type, 'monthly', {
//       month: currentDate.getMonth() + 1,
//       year: currentDate.getFullYear()
//     });
//     setShowDownloadMenu(false);
//   };

//   const handleDownloadOverall = () => {
//     generateAttendanceReport(students, teachers, attendance, type, 'overall');
//     setShowDownloadMenu(false);
//   };

//   const handleDownloadDetailed = () => {
//     generateDetailedAttendanceReport(students, teachers, attendance, type);
//     setShowDownloadMenu(false);
//   };

//   return (
//     <div className="space-y-6">
//       {/* Attendance Statistics */}
//       <AttendanceStats
//         students={students}
//         teachers={teachers}
//         attendance={attendance}
//         type={type}
//         selectedDate={selectedDate}
//       />

//       {/* Class and Section Filter for Students */}
//       {type === 'student' && (
//         <ClassSectionFilter
//           students={students}
//           selectedClass={selectedClass}
//           selectedSection={selectedSection}
//           onClassChange={setSelectedClass}
//           onSectionChange={setSelectedSection}
//         />
//       )}

//       {/* Main Attendance Marking Card */}
//       <Card 
//         title={`${type === 'student' ? 'Student' : 'Teacher'} Attendance - ${formatDate(selectedDate)}${
//           type === 'student' && (selectedClass || selectedSection) 
//             ? ` (${selectedClass ? `Class ${selectedClass}` : ''}${selectedSection ? ` Section ${selectedSection}` : ''})`
//             : ''
//         }`}
//         action={
//           <div className="relative">
//             <Button
//               variant="outline"
//               size="sm"
//               onClick={() => setShowDownloadMenu(!showDownloadMenu)}
//               className="flex items-center space-x-2"
//             >
//               <Download className="w-4 h-4" />
//               <span>Download Reports</span>
//             </Button>
            
//             {/* Download Menu */}
//             {showDownloadMenu && (
//               <div className="absolute right-0 top-full mt-2 w-64 bg-white rounded-lg shadow-xl border border-gray-200 z-50">
//                 <div className="p-2">
//                   <div className="text-sm font-medium text-gray-700 px-3 py-2 border-b border-gray-100">
//                     Attendance Reports
//                   </div>
                  
//                   <button
//                     type='button'
//                     onClick={handleDownloadDaily}
//                     className="w-full flex items-center space-x-3 px-3 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700 rounded-md transition-colors"
//                   >
//                     <CalendarIcon className="w-4 h-4" />
//                     <div className="text-left">
//                       <div className="font-medium">Daily Report</div>
//                       <div className="text-xs text-gray-500">Attendance for {formatDate(selectedDate)}</div>
//                     </div>
//                   </button>
                  
//                   <button
//                     type='button'
//                     onClick={handleDownloadMonthly}
//                     className="w-full flex items-center space-x-3 px-3 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-green-700 rounded-md transition-colors"
//                   >
//                     <BarChart3 className="w-4 h-4" />
//                     <div className="text-left">
//                       <div className="font-medium">Monthly Report</div>
//                       <div className="text-xs text-gray-500">Current month summary</div>
//                     </div>
//                   </button>
                  
//                   <button
//                     type='button'
//                     onClick={handleDownloadOverall}
//                     className="w-full flex items-center space-x-3 px-3 py-2 text-sm text-gray-700 hover:bg-purple-50 hover:text-purple-700 rounded-md transition-colors"
//                   >
//                     <FileText className="w-4 h-4" />
//                     <div className="text-left">
//                       <div className="font-medium">Overall Report</div>
//                       <div className="text-xs text-gray-500">Complete attendance summary</div>
//                     </div>
//                   </button>
                  
//                   <button
//                     type='button'
//                     onClick={handleDownloadDetailed}
//                     className="w-full flex items-center space-x-3 px-3 py-2 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-700 rounded-md transition-colors"
//                   >
//                     <User className="w-4 h-4" />
//                     <div className="text-left">
//                       <div className="font-medium">Detailed Report</div>
//                       <div className="text-xs text-gray-500">All attendance records</div>
//                     </div>
//                   </button>
//                 </div>
//               </div>
//             )}
            
//             {/* Overlay to close menu */}
//             {showDownloadMenu && (
//               <div 
//                 className="fixed inset-0 z-40" 
//                 onClick={() => setShowDownloadMenu(false)}
//               />
//             )}
//           </div>
//         }
//       >
//         <div className="space-y-6">
//           {/* Date Selection and Quick Actions */}
//           <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between space-y-4 lg:space-y-0 lg:space-x-4">
//             <div className="flex items-center space-x-4">
//               <div>
//                 <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-1">
//                   Select Date
//                 </label>
//                 <input
//                   type="date"
//                   id="date"
//                   value={selectedDate}
//                   onChange={(e) => setSelectedDate(e.target.value)}
//                   className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                 />
//               </div>
//               <div className="flex items-center space-x-2 text-sm text-gray-600">
//                 <Calendar className="w-4 h-4" />
//                 <span>{formatDate(selectedDate)}</span>
//               </div>
//             </div>

//             {/* Quick Action Buttons */}
//             <div className="flex flex-wrap gap-2">
//               <Button
//                 variant="outline"
//                 size="sm"
//                 onClick={handleMarkAllPresent}
//                 disabled={progressStats.pendingToday === 0}
//                 className="text-green-600 border-green-300 hover:bg-green-50"
//               >
//                 <CheckCircle className="w-4 h-4 mr-1" />
//                 Mark All Present
//               </Button>
//               <Button
//                 variant="outline"
//                 size="sm"
//                 onClick={handleMarkAllAbsent}
//                 disabled={progressStats.pendingToday === 0}
//                 className="text-red-600 border-red-300 hover:bg-red-50"
//               >
//                 <XCircle className="w-4 h-4 mr-1" />
//                 Mark All Absent
//               </Button>
//               <Button
//                 variant="secondary"
//                 size="sm"
//                 onClick={handleClearSelection}
//                 disabled={progressStats.newlyMarked === 0}
//               >
//                 Clear Selection
//               </Button>
//             </div>
//           </div>

//           {/* Progress Indicator */}
//           {progressStats.totalItems > 0 && (
//             <div className="bg-gray-100 rounded-lg p-4">
//               <div className="flex justify-between items-center mb-2">
//                 <span className="text-sm font-medium text-gray-700">Attendance Progress</span>
//                 <span className="text-sm text-gray-600">
//                   {progressStats.markedToday} of {progressStats.totalItems} marked
//                 </span>
//               </div>
//               <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
//                 <div 
//                   className="bg-gradient-to-r from-blue-500 to-blue-600 h-3 rounded-full transition-all duration-500"
//                   style={{ width: `${progressStats.progressPercentage}%` }}
//                 ></div>
//               </div>
//               <div className="flex justify-between text-xs text-gray-600">
//                 <span>{Math.round(progressStats.progressPercentage)}% Complete</span>
//                 <span>{progressStats.pendingToday} Pending</span>
//               </div>
//               {progressStats.newlyMarked > 0 && (
//                 <div className="mt-2 text-sm text-blue-600 font-medium">
//                   {progressStats.newlyMarked} new attendance records ready to save
//                 </div>
//               )}
//             </div>
//           )}

//           {/* Attendance List */}
//           <div className="space-y-3">
//             {filteredItems.map((item) => {
//               const itemId = item.id;
//               const status = attendanceData[itemId];
//               const isMarked = todayAttendance.some(a => 
//                 type === 'student' ? a.studentId === itemId : a.teacherId === itemId
//               );
//               const isNewlyMarked = !isMarked && status;
//               const individualStats = getIndividualAttendanceCount(itemId);

//               return (
//                 <div
//                   key={itemId}
//                   className={`flex items-center justify-between p-4 border rounded-lg transition-all duration-200 ${
//                     isMarked 
//                       ? 'bg-gray-50 border-gray-300' 
//                       : isNewlyMarked
//                         ? status === 'present'
//                           ? 'bg-green-50 border-green-300 shadow-sm'
//                           : 'bg-red-50 border-red-300 shadow-sm'
//                         : 'border-gray-200 hover:bg-gray-50 hover:border-gray-300'
//                   }`}
//                 >
//                   <div className="flex-1">
//                     <div className="flex items-center justify-between">
//                       <div>
//                         <div className="flex items-center space-x-2">
//                           <h4 className="font-medium text-gray-900">{item.name}</h4>
//                           {isMarked && (
//                             <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
//                               Already marked
//                             </span>
//                           )}
//                           {isNewlyMarked && (
//                             <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
//                               status === 'present' 
//                                 ? 'bg-green-100 text-green-800' 
//                                 : 'bg-red-100 text-red-800'
//                             }`}>
//                               {status === 'present' ? 'Present' : 'Absent'} (New)
//                             </span>
//                           )}
//                         </div>
//                         {type === 'student' && (
//                           <p className="text-sm text-gray-600">
//                             Class: {(item as Student).class} - {(item as Student).section} | 
//                             Roll: {(item as Student).rollNumber}
//                           </p>
//                         )}
//                         {type === 'teacher' && (item as Teacher).subject && (
//                           <p className="text-sm text-gray-600">Subject: {(item as Teacher).subject}</p>
//                         )}
//                       </div>
                      
//                       {/* Individual Attendance Stats */}
//                       <div className="text-right">
//                         <div className="flex items-center space-x-4 text-sm">
//                           <div className="text-center">
//                             <p className={`font-bold ${
//                               individualStats.percentage >= 80 ? 'text-green-600' :
//                               individualStats.percentage >= 60 ? 'text-yellow-600' : 'text-red-600'
//                             }`}>
//                               {individualStats.percentage}%
//                             </p>
//                             <p className="text-xs text-gray-500">Rate</p>
//                           </div>
//                           <div className="text-center">
//                             <p className="font-medium text-green-600">{individualStats.presentDays}</p>
//                             <p className="text-xs text-gray-500">Present</p>
//                           </div>
//                           <div className="text-center">
//                             <p className="font-medium text-red-600">{individualStats.absentDays}</p>
//                             <p className="text-xs text-gray-500">Absent</p>
//                           </div>
//                           <div className="text-center">
//                             <p className="font-medium text-gray-600">{individualStats.totalDays}</p>
//                             <p className="text-xs text-gray-500">Total</p>
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
                  
//                   {/* Attendance Buttons */}
//                   <div className="flex space-x-2 ml-4">
//                     <button
//                       type="button"
//                       onClick={() => handleAttendanceChange(itemId, 'present')}
//                       disabled={isMarked}
//                       className={`flex items-center space-x-1 px-4 py-2 rounded-lg transition-all duration-200 font-medium ${
//                         status === 'present'
//                           ? 'bg-green-500 text-white shadow-md transform scale-105'
//                           : 'bg-gray-100 text-gray-600 hover:bg-green-50 hover:text-green-600 hover:border-green-200 border'
//                       } ${isMarked ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-sm'}`}
//                     >
//                       <Check className="w-4 h-4" />
//                       <span>Present</span>
//                     </button>
//                     <button
//                       type="button"
//                       onClick={() => handleAttendanceChange(itemId, 'absent')}
//                       disabled={isMarked}
//                       className={`flex items-center space-x-1 px-4 py-2 rounded-lg transition-all duration-200 font-medium ${
//                         status === 'absent'
//                           ? 'bg-red-500 text-white shadow-md transform scale-105'
//                           : 'bg-gray-100 text-gray-600 hover:bg-red-50 hover:text-red-600 hover:border-red-200 border'
//                       } ${isMarked ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-sm'}`}
//                     >
//                       <X className="w-4 h-4" />
//                       <span>Absent</span>
//                     </button>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>

//           {/* Save Button */}
//           {filteredItems.length > 0 && progressStats.newlyMarked > 0 && (
//             <div className="flex justify-between items-center pt-6 border-t bg-blue-50 -mx-6 -mb-6 px-6 py-4">
//               <div className="text-sm text-blue-700">
//                 <strong>{progressStats.newlyMarked}</strong> attendance records ready to save
//               </div>
//               <Button onClick={handleSubmit} className="bg-blue-600 hover:bg-blue-700 shadow-md">
//                 <BarChart3 className="w-4 h-4 mr-2" />
//                 Save Attendance ({progressStats.newlyMarked})
//               </Button>
//             </div>
//           )}

//           {/* Empty State */}
//           {filteredItems.length === 0 && (
//             <div className="text-center py-12">
//               <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
//               <h3 className="text-xl font-medium text-gray-900 mb-2">
//                 No {type === 'student' ? 'Students' : 'Teachers'} Found
//               </h3>
//               <p className="text-gray-500 max-w-md mx-auto">
//                 {type === 'student' && (selectedClass || selectedSection)
//                   ? 'No students found for the selected class and section.'
//                   : `Please add some ${type === 'student' ? 'students' : 'teachers'} first to mark attendance. 
//                      You can add them from the ${type === 'student' ? 'Students' : 'Teachers'} section.`
//                 }
//               </p>
//             </div>
//           )}
//         </div>
//       </Card>
//     </div>
//   );
// };



import React, { useState, useMemo, useEffect } from 'react';
import { Check, X, Calendar, Users, BarChart3, CheckCircle, XCircle, Download, FileText, Calendar as CalendarIcon, User } from 'lucide-react';
import { Student, Teacher, AttendanceRecord } from '../../types';
import { Card } from '../UI/Card';
import { Button } from '../UI/Button';
import { getCurrentDate, formatDate } from '../../utils/dateUtils';
import { AttendanceStats } from './AttendanceStats';
import { ClassSectionFilter } from '../ClassSection/ClassSectionFilter';
import { generateAttendanceReport, generateDetailedAttendanceReport } from '../../utils/attendanceReportUtils';

interface AttendanceMarkerProps {
  students?: Student[];
  teachers?: Teacher[];
  attendance: AttendanceRecord[];
  onMarkAttendance: (attendance: Omit<AttendanceRecord, 'id'>) => void;
  type: 'student' | 'teacher';
}

export const AttendanceMarker: React.FC<AttendanceMarkerProps> = ({
  students = [],
  teachers = [],
  attendance,
  onMarkAttendance,
  type
}) => {
  const [selectedDate, setSelectedDate] = useState(getCurrentDate());
  const [attendanceData, setAttendanceData] = useState<Record<string, 'present' | 'absent'>>({});
  const [showDownloadMenu, setShowDownloadMenu] = useState(false);
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedSection, setSelectedSection] = useState('');

  const items = type === 'student' ? students : teachers;

  // ✅ Memoize filtered items
  const filteredItems = useMemo(() => {
    if (type === 'student') {
      return (items as Student[]).filter(student =>
        (!selectedClass || student.class === selectedClass) &&
        (!selectedSection || student.section === selectedSection)
      );
    }
    return items;
  }, [items, type, selectedClass, selectedSection]);

  // ✅ Memoize today's attendance (prevents new array each render)
  const todayAttendance = useMemo(
    () => attendance.filter(a => a.date === selectedDate),
    [attendance, selectedDate]
  );

  // For fast membership check
  const filteredItemIds = useMemo(
    () => new Set(filteredItems.map(i => i.id)),
    [filteredItems]
  );

  // Get individual attendance count for each item
  const getIndividualAttendanceCount = (itemId: string) => {
    const itemAttendance = attendance.filter(a =>
      type === 'student' ? a.studentId === itemId : a.teacherId === itemId
    );
    const totalDays = itemAttendance.length;
    const presentDays = itemAttendance.filter(a => a.status === 'present').length;
    const absentDays = totalDays - presentDays;
    const attendancePercentage = totalDays > 0 ? (presentDays / totalDays) * 100 : 0;

    return {
      totalDays,
      presentDays,
      absentDays,
      percentage: Math.round(attendancePercentage)
    };
  };

  // Calculate progress statistics
  const getProgressStats = () => {
    const totalItems = filteredItems.length;
    const markedToday = todayAttendance.filter(a =>
      filteredItemIds.has(type === 'student' ? (a.studentId as string) : (a.teacherId as string))
    ).length;
    const presentToday = todayAttendance.filter(a =>
      a.status === 'present' &&
      filteredItemIds.has(type === 'student' ? (a.studentId as string) : (a.teacherId as string))
    ).length;
    const absentToday = todayAttendance.filter(a =>
      a.status === 'absent' &&
      filteredItemIds.has(type === 'student' ? (a.studentId as string) : (a.teacherId as string))
    ).length;
    const pendingToday = totalItems - markedToday;
    const newlyMarked = Object.keys(attendanceData).length;

    return {
      totalItems,
      markedToday,
      presentToday,
      absentToday,
      pendingToday,
      newlyMarked,
      progressPercentage: totalItems > 0 ? (markedToday / totalItems) * 100 : 0
    };
  };

  const progressStats = getProgressStats();

  // ✅ Sync attendanceData from today's records ONLY when it actually changes
  useEffect(() => {
    const existingAttendance: Record<string, 'present' | 'absent'> = {};
    for (const record of todayAttendance) {
      const key = type === 'student' ? record.studentId : record.teacherId;
      if (key && filteredItemIds.has(key)) {
        existingAttendance[key] = record.status;
      }
    }

    // Deep compare to avoid unnecessary state updates
    setAttendanceData(prev => {
      const prevKeys = Object.keys(prev);
      const nextKeys = Object.keys(existingAttendance);
      if (prevKeys.length !== nextKeys.length) return existingAttendance;
      for (const k of prevKeys) {
        if (prev[k] !== existingAttendance[k]) return existingAttendance;
      }
      // No change -> return prev to avoid triggering a render
      return prev;
    });
  }, [todayAttendance, type, filteredItemIds]);

  const handleAttendanceChange = (itemId: string, status: 'present' | 'absent') => {
    setAttendanceData(prev => ({
      ...prev,
      [itemId]: status
    }));
  };

  const handleSubmit = () => {
    let savedCount = 0;
    Object.entries(attendanceData).forEach(([itemId, status]) => {
      const existingRecord = todayAttendance.find(a =>
        type === 'student' ? a.studentId === itemId : a.teacherId === itemId
      );

      if (!existingRecord) {
        onMarkAttendance({
          ...(type === 'student' ? { studentId: itemId } : { teacherId: itemId }),
          date: selectedDate,
          status
        });
        savedCount++;
      }
    });

    // Clear only the newly marked (not yet in todayAttendance)
    setAttendanceData(prev => {
      const updated = { ...prev };
      for (const key of Object.keys(updated)) {
        const isExisting = todayAttendance.some(a =>
          type === 'student' ? a.studentId === key : a.teacherId === key
        );
        if (!isExisting) delete updated[key];
      }
      return updated;
    });
  };

  const handleMarkAllPresent = () => {
    const newAttendanceData: Record<string, 'present' | 'absent'> = {};
    filteredItems.forEach(item => {
      const isAlreadyMarked = todayAttendance.some(a =>
        type === 'student' ? a.studentId === item.id : a.teacherId === item.id
      );
      if (!isAlreadyMarked) {
        newAttendanceData[item.id] = 'present';
      }
    });
    setAttendanceData(prev => ({ ...prev, ...newAttendanceData }));
  };

  const handleMarkAllAbsent = () => {
    const newAttendanceData: Record<string, 'present' | 'absent'> = {};
    filteredItems.forEach(item => {
      const isAlreadyMarked = todayAttendance.some(a =>
        type === 'student' ? a.studentId === item.id : a.teacherId === item.id
      );
      if (!isAlreadyMarked) {
        newAttendanceData[item.id] = 'absent';
      }
    });
    setAttendanceData(prev => ({ ...prev, ...newAttendanceData }));
  };

  const handleClearSelection = () => {
    const clearedData: Record<string, 'present' | 'absent'> = {};
    for (const record of todayAttendance) {
      const key = type === 'student' ? record.studentId : record.teacherId;
      if (key && filteredItemIds.has(key)) {
        clearedData[key] = record.status;
      }
    }
    setAttendanceData(clearedData);
  };

  // Download handlers
  const handleDownloadDaily = () => {
    generateAttendanceReport(students, teachers, attendance, type, 'daily', { selectedDate });
    setShowDownloadMenu(false);
  };

  const handleDownloadMonthly = () => {
    const currentDate = new Date();
    generateAttendanceReport(students, teachers, attendance, type, 'monthly', {
      month: currentDate.getMonth() + 1,
      year: currentDate.getFullYear()
    });
    setShowDownloadMenu(false);
  };

  const handleDownloadOverall = () => {
    generateAttendanceReport(students, teachers, attendance, type, 'overall');
    setShowDownloadMenu(false);
  };

  const handleDownloadDetailed = () => {
    generateDetailedAttendanceReport(students, teachers, attendance, type);
    setShowDownloadMenu(false);
  };

  return (
    <div className="space-y-6">
      {/* Attendance Statistics */}
      <AttendanceStats
        students={students}
        teachers={teachers}
        attendance={attendance}
        type={type}
        selectedDate={selectedDate}
      />

      {/* Class and Section Filter for Students */}
      {type === 'student' && (
        <ClassSectionFilter
          students={students}
          selectedClass={selectedClass}
          selectedSection={selectedSection}
          onClassChange={setSelectedClass}
          onSectionChange={setSelectedSection}
        />
      )}

      {/* Main Attendance Marking Card */}
      <Card
        title={`${type === 'student' ? 'Student' : 'Teacher'} Attendance - ${formatDate(selectedDate)}${
          type === 'student' && (selectedClass || selectedSection)
            ? ` (${selectedClass ? `Class ${selectedClass}` : ''}${selectedSection ? ` Section ${selectedSection}` : ''})`
            : ''
        }`}
        action={
          <div className="relative">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowDownloadMenu(!showDownloadMenu)}
              className="flex items-center space-x-2"
            >
              <Download className="w-4 h-4" />
              <span>Download Reports</span>
            </Button>

            {/* Download Menu */}
            {showDownloadMenu && (
              <div className="absolute right-0 top-full mt-2 w-64 bg-white rounded-lg shadow-xl border border-gray-200 z-50">
                <div className="p-2">
                  <div className="text-sm font-medium text-gray-700 px-3 py-2 border-b border-gray-100">
                    Attendance Reports
                  </div>

                  <button
                    type='button'
                    onClick={handleDownloadDaily}
                    className="w-full flex items-center space-x-3 px-3 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700 rounded-md transition-colors"
                  >
                    <CalendarIcon className="w-4 h-4" />
                    <div className="text-left">
                      <div className="font-medium">Daily Report</div>
                      <div className="text-xs text-gray-500">Attendance for {formatDate(selectedDate)}</div>
                    </div>
                  </button>

                  <button
                    type='button'
                    onClick={handleDownloadMonthly}
                    className="w-full flex items-center space-x-3 px-3 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-green-700 rounded-md transition-colors"
                  >
                    <BarChart3 className="w-4 h-4" />
                    <div className="text-left">
                      <div className="font-medium">Monthly Report</div>
                      <div className="text-xs text-gray-500">Current month summary</div>
                    </div>
                  </button>

                  <button
                    type='button'
                    onClick={handleDownloadOverall}
                    className="w-full flex items-center space-x-3 px-3 py-2 text-sm text-gray-700 hover:bg-purple-50 hover:text-purple-700 rounded-md transition-colors"
                  >
                    <FileText className="w-4 h-4" />
                    <div className="text-left">
                      <div className="font-medium">Overall Report</div>
                      <div className="text-xs text-gray-500">Complete attendance summary</div>
                    </div>
                  </button>

                  <button
                    type='button'
                    onClick={handleDownloadDetailed}
                    className="w-full flex items-center space-x-3 px-3 py-2 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-700 rounded-md transition-colors"
                  >
                    <User className="w-4 h-4" />
                    <div className="text-left">
                      <div className="font-medium">Detailed Report</div>
                      <div className="text-xs text-gray-500">All attendance records</div>
                    </div>
                  </button>
                </div>
              </div>
            )}

            {/* Overlay to close menu */}
            {showDownloadMenu && (
              <div
                className="fixed inset-0 z-40"
                onClick={() => setShowDownloadMenu(false)}
              />
            )}
          </div>
        }
      >
        <div className="space-y-6">
          {/* Date Selection and Quick Actions */}
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between space-y-4 lg:space-y-0 lg:space-x-4">
            <div className="flex items-center space-x-4">
              <div>
                <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-1">
                  Select Date
                </label>
                <input
                  type="date"
                  id="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Calendar className="w-4 h-4" />
                <span>{formatDate(selectedDate)}</span>
              </div>
            </div>

            {/* Quick Action Buttons */}
            <div className="flex flex-wrap gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleMarkAllPresent}
                disabled={progressStats.pendingToday === 0}
                className="text-green-600 border-green-300 hover:bg-green-50"
              >
                <CheckCircle className="w-4 h-4 mr-1" />
                Mark All Present
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={handleMarkAllAbsent}
                disabled={progressStats.pendingToday === 0}
                className="text-red-600 border-red-300 hover:bg-red-50"
              >
                <XCircle className="w-4 h-4 mr-1" />
                Mark All Absent
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={handleClearSelection}
                disabled={progressStats.newlyMarked === 0}
              >
                Clear Selection
              </Button>
            </div>
          </div>

          {/* Progress Indicator */}
          {progressStats.totalItems > 0 && (
            <div className="bg-gray-100 rounded-lg p-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-700">Attendance Progress</span>
                <span className="text-sm text-gray-600">
                  {progressStats.markedToday} of {progressStats.totalItems} marked
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
                <div
                  className="bg-gradient-to-r from-blue-500 to-blue-600 h-3 rounded-full transition-all duration-500"
                  style={{ width: `${progressStats.progressPercentage}%` }}
                />
              </div>
              <div className="flex justify-between text-xs text-gray-600">
                <span>{Math.round(progressStats.progressPercentage)}% Complete</span>
                <span>{progressStats.pendingToday} Pending</span>
              </div>
              {progressStats.newlyMarked > 0 && (
                <div className="mt-2 text-sm text-blue-600 font-medium">
                  {progressStats.newlyMarked} new attendance records ready to save
                </div>
              )}
            </div>
          )}

          {/* Attendance List */}
          <div className="space-y-3">
            {filteredItems.map((item) => {
              const itemId = item.id;
              const status = attendanceData[itemId];
              const isMarked = todayAttendance.some(a =>
                type === 'student' ? a.studentId === itemId : a.teacherId === itemId
              );
              const isNewlyMarked = !isMarked && status;
              const individualStats = getIndividualAttendanceCount(itemId);

              return (
                <div
                  key={itemId}
                  className={`flex items-center justify-between p-4 border rounded-lg transition-all duration-200 ${
                    isMarked
                      ? 'bg-gray-50 border-gray-300'
                      : isNewlyMarked
                        ? status === 'present'
                          ? 'bg-green-50 border-green-300 shadow-sm'
                          : 'bg-red-50 border-red-300 shadow-sm'
                        : 'border-gray-200 hover:bg-gray-50 hover:border-gray-300'
                  }`}
                >
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="flex items-center space-x-2">
                          <h4 className="font-medium text-gray-900">{item.name}</h4>
                          {isMarked && (
                            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                              Already marked
                            </span>
                          )}
                          {isNewlyMarked && (
                            <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                              status === 'present'
                                ? 'bg-green-100 text-green-800'
                                : 'bg-red-100 text-red-800'
                            }`}>
                              {status === 'present' ? 'Present' : 'Absent'} (New)
                            </span>
                          )}
                        </div>
                        {type === 'student' && (
                          <p className="text-sm text-gray-600">
                            Class: {(item as Student).class} - {(item as Student).section} |
                            Roll: {(item as Student).rollNumber}
                          </p>
                        )}
                        {type === 'teacher' && (item as Teacher).subject && (
                          <p className="text-sm text-gray-600">Subject: {(item as Teacher).subject}</p>
                        )}
                      </div>

                      {/* Individual Attendance Stats */}
                      <div className="text-right">
                        <div className="flex items-center space-x-4 text-sm">
                          <div className="text-center">
                            <p className={`font-bold ${
                              individualStats.percentage >= 80 ? 'text-green-600' :
                              individualStats.percentage >= 60 ? 'text-yellow-600' : 'text-red-600'
                            }`}>
                              {individualStats.percentage}%
                            </p>
                            <p className="text-xs text-gray-500">Rate</p>
                          </div>
                          <div className="text-center">
                            <p className="font-medium text-green-600">{individualStats.presentDays}</p>
                            <p className="text-xs text-gray-500">Present</p>
                          </div>
                          <div className="text-center">
                            <p className="font-medium text-red-600">{individualStats.absentDays}</p>
                            <p className="text-xs text-gray-500">Absent</p>
                          </div>
                          <div className="text-center">
                            <p className="font-medium text-gray-600">{individualStats.totalDays}</p>
                            <p className="text-xs text-gray-500">Total</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Attendance Buttons */}
                  <div className="flex space-x-2 ml-4">
                    <button
                      type="button"
                      onClick={() => handleAttendanceChange(itemId, 'present')}
                      disabled={isMarked}
                      className={`flex items-center space-x-1 px-4 py-2 rounded-lg transition-all duration-200 font-medium ${
                        status === 'present'
                          ? 'bg-green-500 text-white shadow-md transform scale-105'
                          : 'bg-gray-100 text-gray-600 hover:bg-green-50 hover:text-green-600 hover:border-green-200 border'
                      } ${isMarked ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-sm'}`}
                    >
                      <Check className="w-4 h-4" />
                      <span>Present</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleAttendanceChange(itemId, 'absent')}
                      disabled={isMarked}
                      className={`flex items-center space-x-1 px-4 py-2 rounded-lg transition-all duration-200 font-medium ${
                        status === 'absent'
                          ? 'bg-red-500 text-white shadow-md transform scale-105'
                          : 'bg-gray-100 text-gray-600 hover:bg-red-50 hover:text-red-600 hover:border-red-200 border'
                      } ${isMarked ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-sm'}`}
                    >
                      <X className="w-4 h-4" />
                      <span>Absent</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Save Button */}
          {filteredItems.length > 0 && progressStats.newlyMarked > 0 && (
            <div className="flex justify-between items-center pt-6 border-t bg-blue-50 -mx-6 -mb-6 px-6 py-4">
              <div className="text-sm text-blue-700">
                <strong>{progressStats.newlyMarked}</strong> attendance records ready to save
              </div>
              <Button onClick={handleSubmit} className="bg-blue-600 hover:bg-blue-700 shadow-md">
                <BarChart3 className="w-4 h-4 mr-2" />
                Save Attendance ({progressStats.newlyMarked})
              </Button>
            </div>
          )}

          {/* Empty State */}
          {filteredItems.length === 0 && (
            <div className="text-center py-12">
              <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-medium text-gray-900 mb-2">
                No {type === 'student' ? 'Students' : 'Teachers'} Found
              </h3>
              <p className="text-gray-500 max-w-md mx-auto">
                {type === 'student' && (selectedClass || selectedSection)
                  ? 'No students found for the selected class and section.'
                  : `Please add some ${type === 'student' ? 'students' : 'teachers'} first to mark attendance. 
                     You can add them from the ${type === 'student' ? 'Students' : 'Teachers'} section.`}
              </p>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};
