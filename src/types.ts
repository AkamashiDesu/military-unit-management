export type DayOfWeek = 'Thứ 2' | 'Thứ 3' | 'Thứ 4' | 'Thứ 5' | 'Thứ 6' | 'Thứ 7' | 'Chủ nhật';

export interface Soldier {
  id: string;
  name: string;
  rank: string;
  unit: string;
  status: 'In' | 'Out' | 'DutyIn' | 'DutyOut';
  avatar?: string;
  phoneNumber?: string;
  birthDate?: string;
  permanentAddress?: string;
  idCardNumber?: string;
  idCardDate?: string;
  note?: string;
}

export interface EntryExitRecord {
  id: string;
  soldierId: string;
  soldierName: string;
  timeOut?: string;
  timeIn?: string;
  reason: string;
  destination: string;
  associatedTaskId?: string;
}

export interface DutyRole {
  id: string;
  name: string;
  count: number; // How many soldiers for this role
}

export interface DayDuty {
  day: DayOfWeek;
  assignments: {
    [roleId: string]: string[]; // Array of soldier names
  };
}

export interface NightWatchShift {
  timeRange: string;
  soldiers: string[];
}

export interface NightWatchDay {
  day: DayOfWeek;
  shifts: NightWatchShift[];
  trucSonKy: string[]; // 18h - 06h
}

export type TaskFrequency = 'Daily' | 'Weekly' | 'Monthly' | 'Once';
export type TaskStatus = 'Pending' | 'In Progress' | 'Completed' | 'Overdue';
export type TaskCategory = 'General' | 'Training';

export interface TaskAttendance {
  soldierId: string;
  status: 'Present' | 'Absent';
  reason?: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  category: TaskCategory;
  frequency: TaskFrequency;
  deadline: string;
  assignedTo: string[]; // Array of soldier IDs
  status: TaskStatus;
  createdAt: string;
  progress: number; // 0 to 100
  attendance?: TaskAttendance[];
  requireReporting?: boolean;
}

export interface EmergencyReport {
  id: string;
  timestamp: string;
  commanderName: string;
  presenceCount: number;
  totalCount: number;
  note: string;
  details: {
    soldierId: string;
    soldierName: string;
    rank: string;
    unit: string;
    status: 'In' | 'Out';
    reason?: string;
  }[];
}
