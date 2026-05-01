
export type UserRole = 'admin' | 'staff';

export interface User {
  username: string;
  role: UserRole;
}

export type VoucherType = 'Payment' | 'Received';

export interface VoucherEntry {
  id: string;
  account: string;
  narration: string;
  billNo: string;
  amount: number;
  mode: string;
  referenceNo: string;
  vocType: string;
  tdsApplicable: 'Yes' | 'No';
  tdsType?: string;
}

export interface Voucher {
  id: string;
  group: string;
  voucherNo: string;
  date: string;
  type: VoucherType;
  narration: string;
  remarks: string;
  accountHead: string;
  closingBal: number;
  entries: VoucherEntry[];
  totalDebit: number;
  totalCredit: number;
  createdAt: string;
}

export const ACCOUNTS = [
  'Cash',
  'Bank Account',
  'Salary Expense',
  'Travel Expense',
  'Office Rent',
  'Sales Revenue',
  'Consulting Income',
  'TDS Payable',
  'GST Payable'
];

export const TDS_TYPES = [
  '194C - Contractor',
  '194J - Professional',
  '194H - Commission',
  '194I - Rent'
];
