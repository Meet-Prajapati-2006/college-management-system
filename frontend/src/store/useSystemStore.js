import { create } from 'zustand';

export const useSystemStore = create((set) => ({
  students: [
    { id: '#ST001', name: 'Eleanor Shellstrop', course: 'Philosophy', gpa: 3.8, date: 'Oct 24, 2023', status: 'Active' },
    { id: '#ST002', name: 'Chidi Anagonye', course: 'Ethics & Morals', gpa: 4.0, date: 'Oct 23, 2023', status: 'Active' },
    { id: '#ST003', name: 'Tahani Al-Jamil', course: 'Event Management', gpa: 3.5, date: 'Oct 23, 2023', status: 'Pending' },
    { id: '#ST004', name: 'Jason Mendoza', course: 'Performing Arts', gpa: 2.1, date: 'Oct 21, 2023', status: 'Inactive' },
    { id: '#ST005', name: 'Michael', course: 'Architecture', gpa: 3.9, date: 'Oct 18, 2023', status: 'Active' },
    { id: '#ST006', name: 'Janet', course: 'Information Tech', gpa: 4.0, date: 'Oct 15, 2023', status: 'Active' },
  ],
  faculty: [
    { id: '#FAC101', name: 'Dr. Robert Ford', department: 'Computer Science', courses: 3, status: 'Active' },
    { id: '#FAC102', name: 'Prof. Ada Lovelace', department: 'Mathematics', courses: 2, status: 'Active' },
    { id: '#FAC103', name: 'Grace Hopper', department: 'Computer Science', courses: 4, status: 'On Leave' },
    { id: '#FAC104', name: 'Alan Turing', department: 'Logic & Computing', courses: 1, status: 'Active' },
    { id: '#FAC105', name: 'Marie Curie', department: 'Physics & Chemistry', courses: 5, status: 'Active' },
  ],
  courses: [
    { id: '#CRS201', title: 'Data Structures and Algorithms', department: 'Computer Science', credits: 4, studentsEnrolled: 120, status: 'Active' },
    { id: '#CRS202', title: 'Advanced Calculus', department: 'Mathematics', credits: 3, studentsEnrolled: 85, status: 'Active' },
    { id: '#CRS203', title: 'Modern Physics', department: 'Physics', credits: 4, studentsEnrolled: 60, status: 'Active' },
    { id: '#CRS204', title: 'Introduction to Philosophy', department: 'Arts & Hum.', credits: 3, studentsEnrolled: 200, status: 'Active' },
    { id: '#CRS205', title: 'Business Management', department: 'Business', credits: 3, studentsEnrolled: 150, status: 'Pending Approval' },
    { id: '#CRS206', title: 'Historical Ethics', department: 'Arts & Hum.', credits: 2, studentsEnrolled: 0, status: 'Archived' },
  ],
  attendance: [
    { date: '2023-10-24', status: 'Completed', present: 4541, absent: 280, total: 4821 },
    { date: '2023-10-23', status: 'Completed', present: 4600, absent: 221, total: 4821 },
    { date: '2023-10-22', status: 'Completed', present: 4580, absent: 241, total: 4821 },
    { date: '2023-10-21', status: 'Completed', present: 4500, absent: 321, total: 4821 },
    { date: '2023-10-20', status: 'Completed', present: 4400, absent: 421, total: 4821 },
  ]
}));
