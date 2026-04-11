import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import AttendanceFacultyDashboard from './pages/AttendanceFacultyDashboard';
import StudentInfoDashboard from './pages/StudentInfoDashboard';
import AdminLayout from './pages/admin/AdminLayout';
import AdminOverview from './pages/admin/AdminOverview';
import AdminStudents from './pages/admin/AdminStudents';
import AdminFaculty from './pages/admin/AdminFaculty';
import AdminCourses from './pages/admin/AdminCourses';
import AdminFees from './pages/admin/AdminFees';
import AdminAttendance from './pages/admin/AdminAttendance';

import AccessDeniedScreen from './pages/AccessDeniedScreen';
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
        
        <Route path="/attendance" element={<AttendanceFacultyDashboard />} />
        <Route path="/student" element={<StudentInfoDashboard />} />
        <Route path="/access-denied" element={<AccessDeniedScreen />} />
        
        <Route element={<FeeModule />}>
          <Route path="/dashboard" element={<FeeDashboard />} />
          <Route path="/fee-records" element={<FeeRecords />} />
          <Route path="/payments" element={<Payments />} />
          <Route path="/fee-reports" element={<FeeReports />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
