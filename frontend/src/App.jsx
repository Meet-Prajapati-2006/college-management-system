import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Auth & Shared
import Login from './pages/Login';
import AccessDeniedScreen from './pages/AccessDeniedScreen';

// Admin Module (Already modular)
import AdminLayout from './pages/admin/AdminLayout';
import AdminOverview from './pages/admin/AdminOverview';
import AdminStudents from './pages/admin/AdminStudents';
import AdminFaculty from './pages/admin/AdminFaculty';
import AdminCourses from './pages/admin/AdminCourses';
import AdminFees from './pages/admin/AdminFees';
import AdminAttendance from './pages/admin/AdminAttendance';

// Attendance Module (New)
import AttendanceLayout from './pages/attendance/AttendanceLayout';
import AttendanceOverview from './pages/attendance/AttendanceOverview';
import AttendanceMarking from './pages/attendance/AttendanceMarking';
import AttendanceLogs from './pages/attendance/AttendanceLogs';
import AttendanceReports from './pages/attendance/AttendanceReports';

// Student Info Module (New)
import StudentLayout from './pages/student/StudentLayout';
import StudentOverview from './pages/student/StudentOverview';
import StudentList from './pages/student/StudentList';
import StudentEnrollments from './pages/student/StudentEnrollments';
import StudentReports from './pages/student/StudentReports';

// Fee Module (Refactored)
import FeeModule from './pages/fee/FeeModule';
import FeeDashboard from './pages/fee/FeeDashboard';
import FeeRecords from './pages/fee/FeeRecords';
import Payments from './pages/fee/Payments';
import FeeReports from './pages/fee/FeeReports';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        
        {/* Admin Module Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<AdminOverview />} />
          <Route path="students" element={<AdminStudents />} />
          <Route path="faculty" element={<AdminFaculty />} />
          <Route path="courses" element={<AdminCourses />} />
          <Route path="fees" element={<AdminFees />} />
          <Route path="attendance" element={<AdminAttendance />} />
        </Route>
        
        {/* Attendance Module Routes */}
        <Route path="/attendance" element={<AttendanceLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<AttendanceOverview />} />
          <Route path="mark" element={<AttendanceMarking />} />
          <Route path="logs" element={<AttendanceLogs />} />
          <Route path="reports" element={<AttendanceReports />} />
        </Route>

        {/* Student Info Module Routes */}
        <Route path="/student" element={<StudentLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<StudentOverview />} />
          <Route path="list" element={<StudentList />} />
          <Route path="enrollments" element={<StudentEnrollments />} />
          <Route path="reports" element={<StudentReports />} />
        </Route>

        <Route path="/access-denied" element={<AccessDeniedScreen />} />
        
        {/* Fee Module Routes */}
        <Route path="/fees" element={<FeeModule />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<FeeDashboard />} />
          <Route path="records" element={<FeeRecords />} />
          <Route path="payments" element={<Payments />} />
          <Route path="reports" element={<FeeReports />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
