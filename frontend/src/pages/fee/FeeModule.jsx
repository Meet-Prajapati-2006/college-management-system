import React from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';

export default function FeeModule() {
  const menuItems = [
    { icon: 'dashboard', label: 'Dashboard', path: '/fees/dashboard' },
    { icon: 'receipt_long', label: 'Fee Records', path: '/fees/records' },
    { icon: 'payments', label: 'Payments', path: '/fees/payments' },
    { icon: 'assessment', label: 'Fee Reports', path: '/fees/reports' },
  ];

  return (
    <DashboardLayout 
      menuItems={menuItems}
      userName="Faculty Member"
      userRole="Fee Faculty"
      portalName="Fee"
      logoChar="F"
    />
  );
}
