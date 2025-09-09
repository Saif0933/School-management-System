// import React from 'react';
// import { GraduationCap, Users } from 'lucide-react';

// interface ClassSectionFilterProps {
//   students: any[];
//   selectedClass: string;
//   selectedSection: string;
//   onClassChange: (className: string) => void;
//   onSectionChange: (section: string) => void;
// }

// export const ClassSectionFilter: React.FC<ClassSectionFilterProps> = ({
//   students,
//   selectedClass,
//   selectedSection,
//   onClassChange,
//   onSectionChange
// }) => {
//   // Get unique classes and sections
//   const classes = [...new Set(students.map(s => s.class))].sort();
//   const sections = selectedClass 
//     ? [...new Set(students.filter(s => s.class === selectedClass).map(s => s.section))].sort()
//     : [];

//   return (
//     <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
//       <div className="flex items-center space-x-2 mb-4">
//         <GraduationCap className="w-5 h-5 text-blue-600" />
//         <h3 className="text-lg font-semibold text-gray-800">Filter by Class & Section</h3>
//       </div>
      
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//         {/* Class Filter */}
//         <div>
//           <label htmlFor="class-filter" className="block text-sm font-medium text-gray-700 mb-2">
//             Select Class
//           </label>
//           <select
//             id="class-filter"
//             value={selectedClass}
//             onChange={(e) => {
//               onClassChange(e.target.value);
//               onSectionChange(''); // Reset section when class changes
//             }}
//             className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//           >
//             <option value="">All Classes</option>
//             {classes.map((className) => (
//               <option key={className} value={className}>
//                 Class {className}
//               </option>
//             ))}
//           </select>
//         </div>

//         {/* Section Filter */}
//         <div>
//           <label htmlFor="section-filter" className="block text-sm font-medium text-gray-700 mb-2">
//             Select Section
//           </label>
//           <select
//             id="section-filter"
//             value={selectedSection}
//             onChange={(e) => onSectionChange(e.target.value)}
//             disabled={!selectedClass}
//             className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
//           >
//             <option value="">All Sections</option>
//             {sections.map((section) => (
//               <option key={section} value={section}>
//                 Section {section}
//               </option>
//             ))}
//           </select>
//         </div>

//         {/* Summary */}
//         <div className="flex items-center justify-center bg-blue-50 rounded-lg p-4">
//           <div className="text-center">
//             <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
//             <p className="text-2xl font-bold text-blue-600">
//               {students.filter(s => 
//                 (!selectedClass || s.class === selectedClass) &&
//                 (!selectedSection || s.section === selectedSection)
//               ).length}
//             </p>
//             <p className="text-sm text-gray-600">
//               {selectedClass && selectedSection 
//                 ? `Class ${selectedClass} - ${selectedSection}`
//                 : selectedClass 
//                   ? `Class ${selectedClass}`
//                   : 'Total Students'
//               }
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };


import React from 'react';
import { GraduationCap, Users } from 'lucide-react';

interface ClassSectionFilterProps {
  students: any[];
  selectedClass: string;
  selectedSection: string;
  onClassChange: (className: string) => void;
  onSectionChange: (section: string) => void;
}

export const ClassSectionFilter: React.FC<ClassSectionFilterProps> = ({
  students,
  selectedClass,
  selectedSection,
  onClassChange,
  onSectionChange
}) => {
  // Get unique classes and sections
  const classes = [...new Set(students.map(s => s.class))].sort();
  const sections = selectedClass 
    ? [...new Set(students.filter(s => s.class === selectedClass).map(s => s.section))].sort()
    : [];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
      <div className="flex items-center space-x-2 mb-4">
        <GraduationCap className="w-5 h-5 text-blue-600" />
        <h3 className="text-lg font-semibold text-gray-800">Filter by Class & Section</h3>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Class Filter */}
        <div>
          <label htmlFor="class-filter" className="block text-sm font-medium text-gray-700 mb-2">
            Select Class
          </label>
          <select
            id="class-filter"
            value={selectedClass}
            onChange={(e) => {
              onClassChange(e.target.value);
              onSectionChange(''); // Reset section when class changes
            }}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">All Classes</option>
            {classes.map((className, index) => (
              <option key={`${className}-${index}`} value={className}>
                Class {className}
              </option>
            ))}
          </select>
        </div>

        {/* Section Filter */}
        <div>
          <label htmlFor="section-filter" className="block text-sm font-medium text-gray-700 mb-2">
            Select Section
          </label>
          <select
            id="section-filter"
            value={selectedSection}
            onChange={(e) => onSectionChange(e.target.value)}
            disabled={!selectedClass}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
          >
            <option value="">All Sections</option>
            {sections.map((section, index) => (
              <option key={`${section}-${index}`} value={section}>
                Section {section}
              </option>
            ))}
          </select>
        </div>

        {/* Summary */}
        <div className="flex items-center justify-center bg-blue-50 rounded-lg p-4">
          <div className="text-center">
            <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-blue-600">
              {students.filter(s => 
                (!selectedClass || s.class === selectedClass) &&
                (!selectedSection || s.section === selectedSection)
              ).length}
            </p>
            <p className="text-sm text-gray-600">
              {selectedClass && selectedSection 
                ? `Class ${selectedClass} - ${selectedSection}`
                : selectedClass 
                  ? `Class ${selectedClass}`
                  : 'Total Students'
              }
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
