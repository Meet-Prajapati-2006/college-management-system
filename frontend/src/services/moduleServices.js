import apiClient from './apiClient';

export const feeService = {
  getAllFees: () => {
    return apiClient('/fees');
  },
  
  addFee: (feeData) => {
    return apiClient('/fees', {
      method: 'POST',
      body: JSON.stringify(feeData),
    });
  },
  
  updateFee: (id, feeData) => {
    return apiClient(`/fees/${id}`, {
      method: 'PUT',
      body: JSON.stringify(feeData),
    });
  },
};

export const attendanceService = {
  getAllAttendance: () => {
    return apiClient('/attendance');
  },
  
  markAttendance: (attendanceData) => {
    return apiClient('/attendance', {
      method: 'POST',
      body: JSON.stringify(attendanceData),
    });
  },
};

export const studentService = {
  getAllStudents: () => {
    return apiClient('/student-info/students');
  },
  
  addStudent: (studentData) => {
    return apiClient('/student-info/students', {
      method: 'POST',
      body: JSON.stringify(studentData),
    });
  },
};

export const adminService = {
  getOverview: () => apiClient('/admin/overview'),
  getUsers: () => apiClient('/admin/users'),
  getFees: () => apiClient('/admin/fees'),
  getAttendance: () => apiClient('/admin/attendance'),
  getStudents: () => apiClient('/admin/students'),
};
