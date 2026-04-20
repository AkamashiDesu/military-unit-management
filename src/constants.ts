import { Soldier, DayDuty, DutyRole, NightWatchDay, Task } from './types';

export const INITIAL_SOLDIERS: Soldier[] = [
  { 
    id: '1', 
    name: 'Nhân Nghĩa', 
    rank: 'Chiến Sĩ', 
    unit: 'Tiểu Đội 1', 
    status: 'In',
    birthDate: '2004-05-12',
    idCardNumber: '079204001234',
    idCardDate: '2021-10-20',
    phoneNumber: '0901234567',
    permanentAddress: '123 Đường Chiến Thắng, Phường 15, Quận Tân Bình, TP. HCM',
    note: 'Chiến sĩ mới'
  },
  { 
    id: '2', 
    name: 'Quốc Trung', 
    rank: 'Chiến Sĩ', 
    unit: 'Tiểu Đội 1', 
    status: 'In',
    birthDate: '2004-08-25',
    idCardNumber: '079204005678',
    idCardDate: '2021-11-15',
    phoneNumber: '0902345678',
    permanentAddress: '456 Đường Độc Lập, Phường Tân Thành, Quận Tân Phú, TP. HCM'
  },
  { 
    id: '3', 
    name: 'Minh Tú', 
    rank: 'Tiểu Đội Trưởng 1', 
    unit: 'Tiểu Đội 1', 
    status: 'In',
    birthDate: '2003-03-10',
    idCardNumber: '079203009012',
    idCardDate: '2020-05-20',
    phoneNumber: '0903456789',
    permanentAddress: '789 Đường Hòa Bình, Phường Hiệp Tân, Quận Tân Phú, TP. HCM',
    note: 'Tiểu đội trưởng (at)'
  },
  { 
    id: '4', 
    name: 'Văn Hà', 
    rank: 'Trung Đội Trưởng 1', 
    unit: 'Trung Đội 1', 
    status: 'In',
    birthDate: '2002-12-01',
    idCardNumber: '079202012345',
    idCardDate: '2019-12-10',
    phoneNumber: '0904567890',
    permanentAddress: '101 Đường Lý Thường Kiệt, Quận 10, TP. HCM'
  },
  { 
    id: '5', 
    name: 'Bá Bách', 
    rank: 'Chiến Sĩ', 
    unit: 'Tiểu Đội 2', 
    status: 'In',
    birthDate: '2004-01-15',
    idCardNumber: '079204013579',
    idCardDate: '2022-01-12',
    phoneNumber: '0905678901',
    permanentAddress: '202 Đường Cách Mạng Tháng 8, Quận 3, TP. HCM'
  },
  { 
    id: '6', 
    name: 'Xuân Tân', 
    rank: 'Chiến Sĩ', 
    unit: 'Tiểu Đội 2', 
    status: 'In',
    birthDate: '2004-11-20',
    idCardNumber: '079204024680',
    idCardDate: '2022-03-05',
    phoneNumber: '0906789012',
    permanentAddress: '303 Đường Trường Chinh, Quận Tân Bình, TP. HCM'
  },
  { 
    id: '7', 
    name: 'Thành Nhân', 
    rank: 'Tiểu Đội Trưởng 2', 
    unit: 'Tiểu Đội 2', 
    status: 'In',
    birthDate: '2003-07-30',
    idCardNumber: '079203035791',
    idCardDate: '2020-09-18',
    phoneNumber: '0907890123',
    permanentAddress: '404 Đường Âu Cơ, Quận Tân Phú, TP. HCM',
    note: 'Tiểu đội trưởng (at)'
  },
  { 
    id: '8', 
    name: 'Nguyễn Minh', 
    rank: 'Trung Đội Trưởng 2', 
    unit: 'Trung Đội 2', 
    status: 'In',
    birthDate: '2002-05-14',
    idCardNumber: '079202046802',
    idCardDate: '2019-06-25',
    phoneNumber: '0908901234',
    permanentAddress: '505 Đường Lê Văn Sỹ, Quận 3, TP. HCM'
  },
  { 
    id: '9', 
    name: 'Hoài Phong', 
    rank: 'Chỉ Huy Trưởng', 
    unit: 'Ban Chỉ Huy', 
    status: 'In',
    birthDate: '1995-10-10',
    idCardNumber: '079195000001',
    idCardDate: '2015-05-10',
    phoneNumber: '0909012345',
    permanentAddress: 'Khu tập thể quân đội, Quận Tân Bình, TP. HCM'
  },
  { 
    id: '10', 
    name: 'Hồng Phúc', 
    rank: 'Phó Chỉ Huy Trưởng', 
    unit: 'Ban Chỉ Huy', 
    status: 'In',
    birthDate: '1996-12-12',
    idCardNumber: '079196000002',
    idCardDate: '2016-08-15',
    phoneNumber: '0901122334',
    permanentAddress: '606 Đường 3/2, Quận 10, TP. HCM'
  },
  { 
    id: '11', 
    name: 'Nhật Linh', 
    rank: 'Trợ Lý Huấn Luyện', 
    unit: 'Ban Chỉ Huy', 
    status: 'In',
    birthDate: '1998-04-04',
    idCardNumber: '079198000003',
    idCardDate: '2017-02-28',
    phoneNumber: '0904455667',
    permanentAddress: '707 Đường Cộng Hòa, Quận Tân Bình, TP. HCM'
  },
  { 
    id: '12', 
    name: 'Đăng Quang', 
    rank: 'Phó Chỉ Huy Trưởng', 
    unit: 'Ban Chỉ Huy', 
    status: 'In',
    birthDate: '1997-09-09',
    idCardNumber: '079197000004',
    idCardDate: '2016-11-11',
    phoneNumber: '0907788990',
    permanentAddress: '808 Đường Nam Kỳ Khởi Nghĩa, Quận 1, TP. HCM'
  },
  { id: '13', name: 'Tấn Duy', rank: 'Chiến Sĩ', unit: 'Tiểu Đội 3', status: 'In' },
  { id: '14', name: 'Công Thành', rank: 'Chiến Sĩ', unit: 'Tiểu Đội 3', status: 'In' },
  { id: '15', name: 'Minh Tiến', rank: 'Chiến Sĩ', unit: 'Tiểu Đội 3', status: 'In' },
  { id: '16', name: 'Quốc Lịch', rank: 'Chiến Sĩ', unit: 'Tiểu Đội 4', status: 'In' },
  { id: '17', name: 'Gia Phú', rank: 'Chiến Sĩ', unit: 'Tiểu Đội 4', status: 'In' },
  { id: '18', name: 'Tuấn Kiệt', rank: 'Chiến Sĩ', unit: 'Tiểu Đội 4', status: 'In' },
  { id: '19', name: 'Hoàng Thái', rank: 'Chiến Sĩ', unit: 'Tiểu Đội 5', status: 'In' },
  { id: '20', name: 'Huy Vũ', rank: 'Chiến Sĩ', unit: 'Tiểu Đội 5', status: 'In' },
  { id: '21', name: 'Anh Tuân', rank: 'Chiến Sĩ', unit: 'Tiểu Đội 1', status: 'In' },
  { id: '22', name: 'Ngô Minh', rank: 'Chiến Sĩ', unit: 'Tiểu Đội 2', status: 'In' },
  { id: '23', name: 'Minh Thành', rank: 'Chiến Sĩ', unit: 'Tiểu Đội 3', status: 'In' },
  { id: '24', name: 'Thanh Duy', rank: 'Chiến Sĩ', unit: 'Tiểu Đội 4', status: 'In' },
  { id: '25', name: 'Bình An', rank: 'Chiến Sĩ', unit: 'Tiểu Đội 5', status: 'In' },
  { id: '26', name: 'Trần Hùng', rank: 'Tiểu Đội Trưởng 3', unit: 'Tiểu Đội 3', status: 'In', note: 'Tiểu đội trưởng (at)' },
  { id: '27', name: 'Lê Quý', rank: 'Chiến Sĩ', unit: 'Tiểu Đội 3', status: 'In' },
  { id: '28', name: 'Phạm Duy', rank: 'Chiến Sĩ', unit: 'Tiểu Đội 3', status: 'In' },
  { id: '29', name: 'Võ Minh', rank: 'Chiến Sĩ', unit: 'Tiểu Đội 3', status: 'In' },
  { id: '30', name: 'Đặng Khoa', rank: 'Tiểu Đội Trưởng 4', unit: 'Tiểu Đội 4', status: 'In', note: 'Tiểu đội trưởng (at)' },
  { id: '31', name: 'Ngô Quyền', rank: 'Chiến Sĩ', unit: 'Tiểu Đội 4', status: 'In' },
  { id: '32', name: 'Dương Minh', rank: 'Chiến Sĩ', unit: 'Tiểu Đội 4', status: 'In' },
  { id: '33', name: 'Lý Huỳnh', rank: 'Chiến Sĩ', unit: 'Tiểu Đội 4', status: 'In' },
  { id: '34', name: 'Phan Đình', rank: 'Tiểu Đội Trưởng 5', unit: 'Tiểu Đội 5', status: 'In', note: 'Tiểu đội trưởng (at)' },
  { id: '35', name: 'Đỗ Cao', rank: 'Chiến Sĩ', unit: 'Tiểu Đội 5', status: 'In' },
  { id: '36', name: 'Trịnh Văn', rank: 'Chiến Sĩ', unit: 'Tiểu Đội 5', status: 'In' },
  { id: '37', name: 'Vũ Long', rank: 'Chiến Sĩ', unit: 'Tiểu Đội 5', status: 'In' },
  { id: '38', name: 'Bùi Tiến', rank: 'Chiến Sĩ', unit: 'Tiểu Đội 1', status: 'In' },
  { id: '39', name: 'Đào Anh', rank: 'Chiến Sĩ', unit: 'Tiểu Đội 1', status: 'In' },
  { id: '40', name: 'Huỳnh Văn', rank: 'Chiến Sĩ', unit: 'Tiểu Đội 2', status: 'In' },
  { id: '41', name: 'Nguyễn Hữu', rank: 'Chiến Sĩ', unit: 'Tiểu Đội 2', status: 'In' },
  { id: '42', name: 'Trần Quốc', rank: 'Chiến Sĩ', unit: 'Tiểu Đội 1', status: 'In' },
  { id: '43', name: 'Lê Văn', rank: 'Chiến Sĩ', unit: 'Tiểu Đội 2', status: 'In' },
  { id: '44', name: 'Phạm Hồng', rank: 'Chiến Sĩ', unit: 'Trung Đội 1', status: 'In' },
  { id: '45', name: 'Võ Thành', rank: 'Chiến Sĩ', unit: 'Trung Đội 2', status: 'In' },
];

export const INITIAL_ROLES: DutyRole[] = [
  { id: 'rb', name: 'Trực ban', count: 1 },
  { id: 'vt', name: 'Văn thư', count: 1 },
  { id: 'ttub', name: 'Trực tuần Ủy ban (Tây Thạnh)', count: 2 },
  { id: 'ttsk', name: 'Trực tuần Đảng Ủy (Sơn Kỳ)', count: 2 },
  { id: 'ht', name: 'Hỗ trợ', count: 1 },
];

export const INITIAL_ROSTER: DayDuty[] = [
  { day: 'Thứ 2', assignments: { 'rb': ['Nhân Nghĩa'], 'vt': ['Nguyễn Minh'], 'ttub': ['Hoài Phong', 'Hồng Phúc'], 'ht': ['Tấn Duy'], 'ttsk': ['Thành Nhân', 'Xuân Tân'] } },
  { day: 'Thứ 3', assignments: { 'rb': ['Quốc Trung'], 'vt': ['Nguyễn Minh'], 'ttub': ['Bá Bách', 'Văn Hà'], 'ht': [''], 'ttsk': ['Nhật Linh', 'Đăng Quang'] } },
  { day: 'Thứ 4', assignments: { 'rb': ['Minh Tú'], 'vt': ['Nguyễn Minh'], 'ttub': ['Tấn Duy', 'Nhân Nghĩa'], 'ht': [''], 'ttsk': ['Thành Nhân', 'Xuân Tân'] } },
  { day: 'Thứ 5', assignments: { 'rb': ['Văn Hà'], 'vt': ['Nguyễn Minh'], 'ttub': ['Nhật Linh', 'Hồng Phúc'], 'ht': [''], 'ttsk': ['Quốc Trung', 'Đăng Quang'] } },
  { day: 'Thứ 6', assignments: { 'rb': ['Bá Bách'], 'vt': ['Nguyễn Minh'], 'ttub': ['Tấn Duy', 'Hoài Phong'], 'ht': [''], 'ttsk': ['Minh Tú', 'Văn Hà'] } },
  { day: 'Thứ 7', assignments: { 'rb': ['Xuân Tân'], 'vt': ['Nguyễn Minh'], 'ttub': ['Quốc Trung', 'Đăng Quang'], 'ht': [''], 'ttsk': ['Hồng Phúc', 'Thành Nhân'] } },
  { day: 'Chủ nhật', assignments: { 'rb': ['Thành Nhân'], 'vt': ['Nguyễn Minh'], 'ttub': ['Minh Tú', 'Nhật Linh'], 'ht': [''], 'ttsk': ['Bá Bách', 'Hoài Phong'] } },
];

export const NIGHT_WATCH_SHIFTS = [
  '18h - 21h', '21h - 23h', '23h - 1h', '1h-2h', '2h - 3h', '3h - 4h', '4h-5h', '5h-6h'
];

export const INITIAL_NIGHT_WATCH: NightWatchDay[] = [
  {
    day: 'Thứ 2',
    shifts: NIGHT_WATCH_SHIFTS.map(time => ({ timeRange: time, soldiers: ['Công Thành', 'Minh Tiến'] })),
    trucSonKy: ['Quốc Trung', 'Đăng Quang']
  },
  {
    day: 'Thứ 3',
    shifts: NIGHT_WATCH_SHIFTS.map(time => ({ timeRange: time, soldiers: ['Nguyễn Minh', 'Quốc Lịch'] })),
    trucSonKy: ['Minh Tú', 'Văn Hà']
  },
  {
    day: 'Thứ 4',
    shifts: NIGHT_WATCH_SHIFTS.map(time => ({ timeRange: time, soldiers: ['Gia Phú', 'Tuấn Kiệt'] })),
    trucSonKy: ['Hoài Phong', 'Hồng Phúc']
  },
  {
    day: 'Thứ 5',
    shifts: NIGHT_WATCH_SHIFTS.map(time => ({ timeRange: time, soldiers: ['Hoàng Thái', 'Huy Vũ'] })),
    trucSonKy: ['Nhật Linh', 'Đăng Quang']
  },
  {
    day: 'Thứ 6',
    shifts: NIGHT_WATCH_SHIFTS.map(time => ({ timeRange: time, soldiers: ['Anh Tuân', 'Ngô Minh'] })),
    trucSonKy: ['Tấn Duy', 'Hoài Phong']
  },
  {
    day: 'Thứ 7',
    shifts: NIGHT_WATCH_SHIFTS.map(time => ({ timeRange: time, soldiers: ['Minh Thành', 'Thanh Duy'] })),
    trucSonKy: ['Hồng Phúc', 'Thành Nhân']
  },
  {
    day: 'Chủ nhật',
    shifts: NIGHT_WATCH_SHIFTS.map(time => ({ timeRange: time, soldiers: ['Bình An', 'Xuân Tân'] })),
    trucSonKy: ['Bá Bách', 'Hoài Phong']
  }
];

export const INITIAL_TASKS: Task[] = [
  {
    id: 't1',
    title: 'Dọn dẹp doanh trại',
    description: 'Vệ sinh khu vực nhà ở và sân tập',
    category: 'General',
    frequency: 'Daily',
    deadline: '17:00 Today',
    assignedTo: ['1', '2'],
    status: 'In Progress',
    createdAt: '2026-04-19',
    progress: 45
  },
  {
    id: 't2',
    title: 'Bảo dưỡng vũ khí',
    description: 'Kiểm tra và lau chùi súng trường',
    category: 'General',
    frequency: 'Weekly',
    deadline: 'Saturday',
    assignedTo: ['3', '4', '8'],
    status: 'Pending',
    createdAt: '2026-04-18',
    progress: 0
  },
  {
    id: 't3',
    title: 'Huấn luyện chiến thuật',
    description: 'Tập trận giả định tại thao trường X',
    category: 'Training',
    frequency: 'Monthly',
    deadline: '28th of Month',
    assignedTo: ['5', '6', '7'],
    status: 'In Progress',
    createdAt: '2026-04-05',
    progress: 75
  },
  {
    id: 't4',
    title: 'Lịch tập huấn',
    description: 'Chương trình huấn luyện kỹ năng quân sự định kỳ',
    category: 'Training',
    frequency: 'Weekly',
    deadline: 'Thứ 6',
    assignedTo: ['9', '10', '11', '12'],
    status: 'Pending',
    createdAt: '2026-04-19',
    progress: 0
  }
];
