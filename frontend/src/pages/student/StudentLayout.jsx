import React from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';

const StudentLayout = () => {
  const menuItems = [
    { icon: 'dashboard', label: 'Dashboard', path: '/student/dashboard' },
    { icon: 'groups', label: 'Student List', path: '/student/list' },
    { icon: 'school', label: 'Enrollments', path: '/student/enrollments' },
    { icon: 'analytics', label: 'Reports', path: '/student/reports' },
  ];

  return (
    <DashboardLayout 
      menuItems={menuItems}
      userName="Bob Wilson"
      userRole="Faculty Advisor"
      portalName="Student"
      logoChar="S"
    />
  );
};

export default StudentLayout;
