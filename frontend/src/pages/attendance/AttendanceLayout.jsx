import React from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';

const AttendanceLayout = () => {
  const menuItems = [
    { icon: 'dashboard', label: 'Dashboard', path: '/attendance/dashboard' },
    { icon: 'edit_calendar', label: 'Mark Session', path: '/attendance/mark' },
    { icon: 'groups', label: 'Student Logs', path: '/attendance/logs' },
    { icon: 'analytics', label: 'Reports', path: '/attendance/reports' },
  ];

  return (
    <DashboardLayout 
      menuItems={menuItems}
      userName="Jane Smith"
      userRole="Attendance Faculty"
      portalName="Attendance"
      logoChar="A"
    />
  );
};

export default AttendanceLayout;
