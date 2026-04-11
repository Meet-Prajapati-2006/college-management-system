import { create } from 'zustand';

// Generate some dummy initial data out of thin air, but mapping roughly to the UI
const initialFeeRecords = [
  { id: '#FEE-001', studentName: 'Jackson Teller', amount: 2400, date: '2023-10-24', status: 'Verified', department: 'Academic Year 2024 - Q3' },
  { id: '#FEE-002', studentName: 'Tara Knowles', amount: 450, date: '2023-10-23', status: 'Processing', department: 'Special Lab Assessment Fee' },
  { id: '#FEE-003', studentName: 'Opie Winston', amount: 85.5, date: '2023-10-22', status: 'Verified', department: 'Library Late Fine' },
  { id: '#FEE-004', studentName: 'Gemma Teller', amount: 1100, date: '2023-10-22', status: 'Bounced', department: 'Sports & Infrastructure' },
];

const initialPayments = [
  { id: '#PAY-901', method: 'Bank Transfer', amount: 2400, date: '2023-10-24', status: 'Paid' },
  { id: '#PAY-902', method: 'Credit Card', amount: 450, date: '2023-10-23', status: 'Pending' },
  { id: '#PAY-903', method: 'Cash', amount: 85.5, date: '2023-10-22', status: 'Paid' },
  { id: '#PAY-904', method: 'Bank Transfer', amount: 1100, date: '2023-10-22', status: 'Failed' },
];

export const useFeeStore = create((set) => ({
  totalFees: 42850,
  pendingPayments: 18,
  recentTransactions: [
    {
      id: '#FEE-8829-01',
      title: 'Academic Year 2024 - Q3',
      subtitle: 'Standard Ledger Entry',
      amount: '$2,400.00',
      date: 'Oct 24, 2023',
      status: 'Verified',
    },
    {
      id: '#FEE-8829-02',
      title: 'Special Lab Assessment Fee',
      subtitle: 'Technical Department',
      amount: '$450.00',
      date: 'Oct 23, 2023',
      status: 'Processing',
    },
    {
      id: '#FEE-8828-94',
      title: 'Library Late Fine Collective',
      subtitle: 'Internal Resource Dept',
      amount: '$85.50',
      date: 'Oct 22, 2023',
      status: 'Verified',
    },
    {
      id: '#FEE-8828-93',
      title: 'Sports & Infrastructure Fund',
      subtitle: 'External Facility Grant',
      amount: '$1,100.00',
      date: 'Oct 22, 2023',
      status: 'Bounced',
    }
  ],
  feeRecords: initialFeeRecords,
  payments: initialPayments,
  
  addFeeRecord: (record) => set((state) => ({ 
    feeRecords: [record, ...state.feeRecords],
    totalFees: state.totalFees + Number(record.amount)
  })),
  updateFeeRecord: (id, record) => set((state) => ({
    feeRecords: state.feeRecords.map(r => r.id === id ? { ...r, ...record } : r)
  })),
  deleteFeeRecord: (id) => set((state) => ({
    feeRecords: state.feeRecords.filter(r => r.id !== id)
  })),

  addPayment: (payment) => set((state) => ({ 
    payments: [payment, ...state.payments],
    pendingPayments: payment.status === 'Pending' ? state.pendingPayments + 1 : state.pendingPayments
  })),
  updatePayment: (id, updates) => set((state) => ({
    payments: state.payments.map(p => p.id === id ? { ...p, ...updates } : p)
  }))
}));
