/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Shield, LayoutDashboard, Calendar, History, Search, Bell, Menu } from 'lucide-react';
import { Task, Soldier, EntryExitRecord, DayDuty, DutyRole, TaskAttendance, NightWatchDay } from './types';
import { INITIAL_SOLDIERS, INITIAL_ROSTER, INITIAL_ROLES, INITIAL_NIGHT_WATCH, INITIAL_TASKS } from './constants';
import { SoldierManagement } from './components/SoldierManagement';
import { EntryExitLog } from './components/EntryExitLog';
import { DutyRoster } from './components/DutyRoster';
import { DutyModal } from './components/DutyModal';
import { NightWatchSchedule } from './components/NightWatchSchedule';
import { ActionModal } from './components/ActionModal';
import { SoldierModal } from './components/SoldierModal';
import { SoldierDetailModal } from './components/SoldierDetailModal';
import { TaskManagement } from './components/TaskManagement';
import { TaskModal } from './components/TaskModal';
import { SummaryReport } from './components/SummaryReport';
import { TaskAttendanceModal } from './components/TaskAttendanceModal';
import { QuickSoldierPicker } from './components/QuickSoldierPicker';
import { EmergencyReportModal } from './components/EmergencyReportModal';
import { EmergencyReportDetail } from './components/EmergencyReportDetail';
import { ConfirmModal } from './components/ConfirmModal';
import { motion, AnimatePresence } from 'motion/react';
import { Settings as SettingsIcon, Trash2, Plus as PlusIcon, ClipboardList, ListPlus, ShieldAlert, AlertTriangle, Eye, Edit2, CheckCircle2, X } from 'lucide-react';
import { EmergencyReport } from './types';

const INITIAL_RANKS = [
  'Chỉ Huy Trưởng', 
  'Phó Chỉ Huy Trưởng', 
  'Trợ Lý Huấn Luyện', 
  'Trung Đội Trưởng 1', 
  'Trung Đội Trưởng 2', 
  'Tiểu Đội Trưởng 1', 
  'Tiểu Đội Trưởng 2', 
  'Tiểu Đội Trưởng 3', 
  'Tiểu Đội Trưởng 4', 
  'Tiểu Đội Trưởng 5', 
  'Chiến Sĩ'
];

const INITIAL_UNITS = [
  'Ban Chỉ Huy',
  'Trung Đội 1',
  'Trung Đội 2',
  'Tiểu Đội 1',
  'Tiểu Đội 2',
  'Tiểu Đội 3',
  'Tiểu Đội 4',
  'Tiểu Đội 5'
];

export default function App() {
  const [view, setView] = useState<'dashboard' | 'soldiers' | 'roster' | 'watch' | 'tasks' | 'settings'>('dashboard');
  const [soldiers, setSoldiers] = useState<Soldier[]>(INITIAL_SOLDIERS);
  const [logs, setLogs] = useState<EntryExitRecord[]>([]);
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
  const [roster, setRoster] = useState<Record<number, DayDuty[]>>({ 0: INITIAL_ROSTER });
  const [rosterWeekIndex, setRosterWeekIndex] = useState(0);
  const [nightWatch, setNightWatch] = useState<Record<number, NightWatchDay[]>>({ 0: INITIAL_NIGHT_WATCH });
  const [watchWeekIndex, setWatchWeekIndex] = useState(0);
  const [ranks, setRanks] = useState<string[]>(INITIAL_RANKS);
  const [editingRank, setEditingRank] = useState<string | null>(null);
  const [tempRankName, setTempRankName] = useState('');
  
  const [dutyRoles, setDutyRoles] = useState<DutyRole[]>(INITIAL_ROLES);
  const [editingRole, setEditingRole] = useState<string | null>(null);
  const [tempRoleName, setTempRoleName] = useState('');
  const [tempRoleCount, setTempRoleCount] = useState(1);
  const [emergencyReports, setEmergencyReports] = useState<EmergencyReport[]>([]);
  const [isEmergencyModalOpen, setIsEmergencyModalOpen] = useState(false);
  const [reportDetail, setReportDetail] = useState<{ isOpen: boolean, data: EmergencyReport | null }>({ isOpen: false, data: null });
  const [newRankName, setNewRankName] = useState('');
  const [newRoleName, setNewRoleName] = useState('');
  const [newRoleCount, setNewRoleCount] = useState(1);
  const [selectedSoldiers, setSelectedSoldiers] = useState<{ id: string, name: string }[]>([]);
  const [editingSoldier, setEditingSoldier] = useState<{ isOpen: boolean, data: Soldier | null }>({ isOpen: false, data: null });
  const [editingTask, setEditingTask] = useState<{ isOpen: boolean, data: Task | null }>({ isOpen: false, data: null });
  const [attendanceTask, setAttendanceTask] = useState<{ isOpen: boolean, data: Task | null }>({ isOpen: false, data: null });
  const [detailSoldier, setDetailSoldier] = useState<{ isOpen: boolean, data: Soldier | null }>({ isOpen: false, data: null });
  const [confirmDeleteTaskId, setConfirmDeleteTaskId] = useState<string | null>(null);
  const [confirmDeleteSoldierId, setConfirmDeleteSoldierId] = useState<string | null>(null);
  const [confirmDeleteSoldierIds, setConfirmDeleteSoldierIds] = useState<string[] | null>(null);
  const [pendingVaoTasks, setPendingVaoTasks] = useState<Task[]>([]);
  const [editingRosterDay, setEditingRosterDay] = useState<{ isOpen: boolean, data: DayDuty | null }>({ isOpen: false, data: null });
  const [quickPicker, setQuickPicker] = useState<{
    isOpen: boolean;
    type: 'duty' | 'watch';
    day: any;
    roleId?: string;
    index: number;
    shiftTime?: string;
  }>({ isOpen: false, type: 'duty', day: 'Thứ 2', index: 0 });

  const checkConflict = (soldierName: string, day: string, type: 'duty' | 'watch', shiftTime?: string) => {
    if (soldierName === 'Cơ động' || soldierName === 'Nghỉ' || !soldierName) return null;

    // Check Duty Roster for that day
    const dayRoster = (roster[rosterWeekIndex] || []).find(d => d.day === day);
    
    // Check Night Watch for that day
    const dayWatch = (nightWatch[watchWeekIndex] || []).find(w => w.day === day);

    if (type === 'duty') {
      // 1. Check if on night duty
      if (dayWatch) {
        const isOnNightShift = dayWatch.shifts.some(s => s.soldiers.includes(soldierName));
        const isOnSonKy = dayWatch.trucSonKy.includes(soldierName);
        if (isOnNightShift || isOnSonKy) return `Đã có lịch gác đêm ${day}`;
      }
      // 2. Check if already has another role in roster (Optional, depends on if roles can overlap)
      if (dayRoster) {
        const rolesCount = Object.values(dayRoster.assignments).flat().filter(name => name === soldierName).length;
        if (rolesCount > 0) return `Đã được phân công nhiệm vụ khác trong ngày ${day}`;
      }
    } else {
      // type === 'watch'
      // 1. Check if on day duty
      if (dayRoster) {
        const isOnDuty = Object.values(dayRoster.assignments).flat().includes(soldierName);
        if (isOnDuty) return `Đang trực trong ngày ${day}`;
      }
      // 2. Check other watch shifts
      if (dayWatch) {
        const isOnSonKy = dayWatch.trucSonKy.includes(soldierName);
        if (isOnSonKy) return `Đang trực Đảng Ủy (Sơn Kỳ) (18h-06h) ${day}`;
        
        const otherShifts = dayWatch.shifts.filter(s => s.timeRange !== shiftTime);
        const isOnOtherShift = otherShifts.some(s => s.soldiers.includes(soldierName));
        if (isOnOtherShift) return `Đã có ca gác khác trong đêm ${day}`;

        // Check if already in the SAME shift (for the second slot)
        const sameShift = dayWatch.shifts.find(s => s.timeRange === shiftTime);
        const inSameShiftCount = sameShift?.soldiers.filter(name => name === soldierName).length || 0;
        if (inSameShiftCount > 0) return `Đã được chọn cho ca gác này`;
      }
    }
    return null;
  };

  const handleAddRole = () => {
    if (newRoleName) {
      const newRole: DutyRole = {
        id: Math.random().toString(36).substr(2, 5),
        name: newRoleName,
        count: newRoleCount
      };
      setDutyRoles([...dutyRoles, newRole]);
      setNewRoleName('');
      setNewRoleCount(1);
    }
  };

  const handleRemoveRole = (roleId: string) => {
    setDutyRoles(dutyRoles.filter(r => r.id !== roleId));
  };

  const handleRosterSubmit = (assignments: DayDuty['assignments']) => {
    if (editingRosterDay.data) {
      setRoster(prevMap => {
        const currentData = prevMap[rosterWeekIndex] || INITIAL_ROSTER.map(d => ({ ...d, assignments: {} }));
        const newData = currentData.map(d => d.day === editingRosterDay.data!.day ? { ...d, assignments } : d);
        return { ...prevMap, [rosterWeekIndex]: newData };
      });
    }
    setEditingRosterDay({ isOpen: false, data: null });
  };

  const handleAttendanceSubmit = (taskId: string, attendance: TaskAttendance[]) => {
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, attendance } : t));
    setAttendanceTask({ isOpen: false, data: null });
  };

  const handleEmergencySubmit = (data: Omit<EmergencyReport, 'id' | 'timestamp' | 'presenceCount' | 'totalCount' | 'details'>) => {
    const newReport: EmergencyReport = {
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toISOString(),
      commanderName: data.commanderName,
      presenceCount: soldiers.filter(s => s.status === 'In' || s.status === 'DutyIn').length,
      totalCount: soldiers.length,
      note: data.note,
      details: soldiers.map(s => {
        const lastLog = s.status === 'Out' ? logs.findLast(l => l.soldierId === s.id && !l.timeIn) : null;
        return {
          soldierId: s.id,
          soldierName: s.name,
          rank: s.rank,
          unit: s.unit,
          status: s.status,
          reason: lastLog?.reason
        };
      })
    };
    setEmergencyReports([newReport, ...emergencyReports]);
    setIsEmergencyModalOpen(false);
  };

  const handleTaskSubmit = (data: Omit<Task, 'id' | 'createdAt' | 'status' | 'progress' | 'attendance'>) => {
    if (editingTask.data) {
      setTasks(prev => prev.map(t => t.id === editingTask.data!.id ? { ...t, ...data } : t));
    } else {
      const newTask: Task = {
        ...data,
        id: Math.random().toString(36).substr(2, 9),
        status: 'Pending',
        progress: 0,
        createdAt: new Date().toISOString()
      };
      setTasks(prev => [newTask, ...prev]);
    }
    setEditingTask({ isOpen: false, data: null });
  };

  const handleUpdateTaskStatus = (taskId: string, status: Task['status'], progress: number) => {
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status, progress } : t));
  };

  const handleDeleteTask = (taskId: string) => {
    setConfirmDeleteTaskId(taskId);
  };

  const handleQuickDutyUpdate = (day: string, roleId: string, index: number, currentName: string) => {
    setQuickPicker({ isOpen: true, type: 'duty', day, roleId, index });
  };

  const handleQuickWatchUpdate = (day: string, type: 'shift' | 'trucSonKy', index: number, shiftTime?: string) => {
    setQuickPicker({ isOpen: true, type: 'watch', day, roleId: type, index, shiftTime });
  };

  const handleQuickSelect = (soldierName: string) => {
    if (quickPicker.type === 'duty') {
      const { day, roleId, index } = quickPicker;
      setRoster(prevMap => {
        const currentData = prevMap[rosterWeekIndex] || INITIAL_ROSTER.map(d => ({ ...d, assignments: {} }));
        const newData = currentData.map(d => {
          if (d.day === day) {
            const assignments = { ...d.assignments };
            const roleAssignments = [...(assignments[roleId!] || [])];
            roleAssignments[index] = soldierName;
            assignments[roleId!] = roleAssignments;
            return { ...d, assignments };
          }
          return d;
        });
        return { ...prevMap, [rosterWeekIndex]: newData };
      });
    } else {
      const { day, roleId: watchType, index, shiftTime } = quickPicker;
      setNightWatch(prevMap => {
        const currentData = prevMap[watchWeekIndex] || INITIAL_NIGHT_WATCH.map(d => ({ ...d, shifts: d.shifts.map(s => ({ ...s, soldiers: ['', ''] })), trucSonKy: ['', ''] }));
        const newData = currentData.map(w => {
          if (w.day === day) {
            if (watchType === 'shift') {
              return {
                ...w,
                shifts: w.shifts.map(s => {
                  if (s.timeRange === shiftTime) {
                    const soldiers = [...s.soldiers];
                    soldiers[index] = soldierName;
                    return { ...s, soldiers };
                  }
                  return s;
                })
              };
            } else {
              const trucSonKy = [...w.trucSonKy];
              trucSonKy[index] = soldierName;
              return { ...w, trucSonKy };
            }
          }
          return w;
        });
        return { ...prevMap, [watchWeekIndex]: newData };
      });
    }
    setQuickPicker({ ...quickPicker, isOpen: false });
  };

  const handleAddField = () => {
    if (newRankName && !ranks.includes(newRankName)) {
      setRanks([...ranks, newRankName]);
      setNewRankName('');
    }
  };

  const handleRemoveField = (rankToRemove: string) => {
    setRanks(ranks.filter(r => r !== rankToRemove));
  };

  const handleUpdateRank = (oldRank: string) => {
    if (tempRankName && !ranks.includes(tempRankName)) {
      setRanks(ranks.map(r => r === oldRank ? tempRankName : r));
      setEditingRank(null);
    } else if (tempRankName === oldRank) {
      setEditingRank(null);
    }
  };

  const handleUpdateRole = (roleId: string) => {
    if (tempRoleName) {
      setDutyRoles(dutyRoles.map(r => r.id === roleId ? { ...r, name: tempRoleName, count: tempRoleCount } : r));
      setEditingRole(null);
    }
  };

  const handleToggleStatus = (id: string, name?: string) => {
    const soldier = soldiers.find(s => s.id === id);
    if (!soldier) return;

    if (soldier.status === 'In') {
      setSelectedSoldiers([{ id: soldier.id, name: soldier.name }]);
    } else {
      // Báo vào - No reason needed
      setSoldiers(prev => prev.map(s => s.id === id ? { ...s, status: 'In' } : s));
      setLogs(prev => prev.map(log => {
        if (log.soldierId === id && !log.timeIn) {
          return { ...log, timeIn: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }) };
        }
        return log;
      }));
    }
  };

  const handleSoldierSubmit = (data: Omit<Soldier, 'status'>) => {
    if (editingSoldier.data) {
      // Update
      setSoldiers(prev => prev.map(s => s.id === data.id ? { ...s, ...data } : s));
    } else {
      // Create
      const newSoldier: Soldier = {
        ...data,
        id: Math.random().toString(36).substr(2, 9),
        status: 'In'
      };
      setSoldiers(prev => [...prev, newSoldier]);
    }
    setEditingSoldier({ isOpen: false, data: null });
  };

  const handleDeleteSoldier = (id: string) => {
    setConfirmDeleteSoldierId(id);
  };

  const handleMultiDeleteSoldiers = (ids: string[]) => {
    setConfirmDeleteSoldierIds(ids);
  };

  const handleConfirmDeleteSoldier = () => {
    if (confirmDeleteSoldierId) {
      const soldierToDelete = soldiers.find(s => s.id === confirmDeleteSoldierId);
      if (!soldierToDelete) return;

      const soldierName = soldierToDelete.name;

      // 1. Remove from soldiers list
      setSoldiers(prev => prev.filter(s => s.id !== confirmDeleteSoldierId));

      // 2. Remove from tasks
      setTasks(prev => prev.map(task => ({
        ...task,
        assignedTo: task.assignedTo.filter(id => id !== confirmDeleteSoldierId)
      })).filter(task => task.assignedTo.length > 0));

      // 3. Remove from roster (DayDuty)
      setRoster(prevMap => {
        const newMap = { ...prevMap };
        Object.keys(newMap).forEach(weekKey => {
          const weekIndex = parseInt(weekKey);
          if (newMap[weekIndex]) {
            newMap[weekIndex] = newMap[weekIndex].map(dayDuty => ({
              ...dayDuty,
              assignments: Object.fromEntries(
                Object.entries(dayDuty.assignments).map(([roleId, names]) => [
                  roleId,
                  (names as string[]).filter(name => name !== soldierName)
                ])
              )
            }));
          }
        });
        return newMap;
      });

      // 4. Remove from nightWatch
      setNightWatch(prevMap => {
        const newMap = { ...prevMap };
        Object.keys(newMap).forEach(weekKey => {
          const weekIndex = parseInt(weekKey);
          if (newMap[weekIndex]) {
            newMap[weekIndex] = newMap[weekIndex].map(nightDay => ({
              ...nightDay,
              shifts: nightDay.shifts.map(shift => ({
                ...shift,
                soldiers: shift.soldiers.filter(name => name !== soldierName)
              })),
              trucSonKy: nightDay.trucSonKy.filter(name => name !== soldierName)
            }));
          }
        });
        return newMap;
      });

      setConfirmDeleteSoldierId(null);
    }
  };

  const handleConfirmMultiDeleteSoldiers = () => {
    if (confirmDeleteSoldierIds) {
      const soldiersToDelete = soldiers.filter(s => confirmDeleteSoldierIds.includes(s.id));
      const soldierNames = soldiersToDelete.map(s => s.name);

      // 1. Remove from soldiers list
      setSoldiers(prev => prev.filter(s => !confirmDeleteSoldierIds.includes(s.id)));

      // 2. Remove from tasks
      setTasks(prev => prev.map(task => ({
        ...task,
        assignedTo: task.assignedTo.filter(id => !confirmDeleteSoldierIds.includes(id))
      })).filter(task => task.assignedTo.length > 0));

      // 3. Remove from roster (DayDuty)
      setRoster(prevMap => {
        const newMap = { ...prevMap };
        Object.keys(newMap).forEach(weekKey => {
          const weekIndex = parseInt(weekKey);
          if (newMap[weekIndex]) {
            newMap[weekIndex] = newMap[weekIndex].map(dayDuty => ({
              ...dayDuty,
              assignments: Object.fromEntries(
                Object.entries(dayDuty.assignments).map(([roleId, names]) => [
                  roleId,
                  (names as string[]).filter(name => !soldierNames.includes(name))
                ])
              )
            }));
          }
        });
        return newMap;
      });

      // 4. Remove from nightWatch
      setNightWatch(prevMap => {
        const newMap = { ...prevMap };
        Object.keys(newMap).forEach(weekKey => {
          const weekIndex = parseInt(weekKey);
          if (newMap[weekIndex]) {
            newMap[weekIndex] = newMap[weekIndex].map(nightDay => ({
              ...nightDay,
              shifts: nightDay.shifts.map(shift => ({
                ...shift,
                soldiers: shift.soldiers.filter(name => !soldierNames.includes(name))
              })),
              trucSonKy: nightDay.trucSonKy.filter(name => !soldierNames.includes(name))
            }));
          }
        });
        return newMap;
      });

      setConfirmDeleteSoldierIds(null);
    }
  };

  const handleMultiBaoRa = (ids: string[]) => {
    const selected = soldiers
      .filter(s => ids.includes(s.id) && s.status === 'In')
      .map(s => ({ id: s.id, name: s.name }));
    
    if (selected.length > 0) {
      setSelectedSoldiers(selected);
    }
  };

  const handleMultiBaoVao = (ids: string[]) => {
    // 1. Find tasks associated with these soldiers in current logs
    const activeLogs = logs.filter(l => ids.includes(l.soldierId) && !l.timeIn && l.associatedTaskId);
    const associatedTaskIds = Array.from(new Set(activeLogs.map(l => l.associatedTaskId as string)));
    const relatedTasks = tasks.filter(t => associatedTaskIds.includes(t.id) && t.status !== 'Completed');

    if (relatedTasks.length > 0) {
      setPendingVaoTasks(relatedTasks);
    }

    // 2. Báo vào - update status and logs
    setSoldiers(prev => prev.map(s => ids.includes(s.id) ? { ...s, status: 'In' } : s));
    
    setLogs(prev => prev.map(log => {
      if (ids.includes(log.soldierId) && !log.timeIn) {
        return { ...log, timeIn: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }) };
      }
      return log;
    }));
  };

  const handleCompleteTaskFromBaoVao = (taskId: string, completed: boolean) => {
    if (completed) {
      setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status: 'Completed', progress: 100 } : t));
    }
    setPendingVaoTasks(prev => prev.filter(t => t.id !== taskId));
  };

  const getActiveDuties = () => {
    const weekDays: any[] = ['Chủ nhật', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'];
    const todayName = weekDays[new Date().getDay()];
    const duties: Record<string, string[]> = {};

    // Check Roster
    const dayRoster = (roster[rosterWeekIndex] || []).find(d => d.day === todayName);
    if (dayRoster) {
      Object.entries(dayRoster.assignments).forEach(([roleId, names]) => {
        const roleName = dutyRoles.find(r => r.id === roleId)?.name || 'Trực';
        (names as string[]).forEach(name => {
          if (name && name !== 'Nghỉ' && name !== 'Cơ động') {
            if (!duties[name]) duties[name] = [];
            duties[name].push(roleName);
          }
        });
      });
    }

    // Check Night Watch
    const dayWatch = (nightWatch[watchWeekIndex] || []).find(w => w.day === todayName);
    if (dayWatch) {
      dayWatch.shifts.forEach(shift => {
        shift.soldiers.forEach(name => {
          if (name && name !== 'Nghỉ' && name !== 'Cơ động') {
            if (!duties[name]) duties[name] = [];
            duties[name].push(`Gác ${shift.timeRange}`);
          }
        });
      });
      dayWatch.trucSonKy.forEach(name => {
        if (name && name !== 'Nghỉ' && name !== 'Cơ động') {
          if (!duties[name]) duties[name] = [];
          duties[name].push(`Trực Đảng Ủy (Sơn Kỳ)`);
        }
      });
    }

    return duties;
  };

  const activeDuties = getActiveDuties();

  const handleBaoRaSubmit = (reason: string, destination: string, isSuddenTask?: boolean, taskId?: string) => {
    if (selectedSoldiers.length === 0) return;
    
    const ids = selectedSoldiers.map(s => s.id);
    const names = selectedSoldiers.map(s => s.name);
    
    setSoldiers(prev => prev.map(s => {
      if (ids.includes(s.id)) {
        let newStatus: 'Out' | 'DutyIn' | 'DutyOut' = 'Out';
        const isOnDuty = reason === 'Công tác' || reason === 'Nhiệm vụ đột xuất' || reason === 'Trực Đảng Ủy (Sơn Kỳ)';
        
        if (isOnDuty) {
          const destLower = destination.toLowerCase();
          // Nếu đi Ủy ban hoặc Đảng ủy thì là Nhiệm vụ ngoài (DutyOut)
          // Chỉ khi ở trong "doanh trại" mới tính là Nhiệm vụ tại chỗ (DutyIn)
          if (destLower.includes('doanh trai')) {
            newStatus = 'DutyIn';
          } else {
            newStatus = 'DutyOut';
          }
        }
        return { ...s, status: newStatus };
      }
      return s;
    }));
    
    const newLogs: EntryExitRecord[] = selectedSoldiers.map(s => ({
      id: Math.random().toString(36).substr(2, 9),
      soldierId: s.id,
      soldierName: s.name,
      timeOut: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
      reason,
      destination,
      associatedTaskId: taskId
    }));
    
    setLogs(prev => [...newLogs, ...prev]);

    // If it's a sudden task, create it in the task list
    if (isSuddenTask) {
      const newTask: Task = {
        id: Math.random().toString(36).substr(2, 9),
        title: destination,
        description: `Nhiệm vụ đột xuất: ${destination}. Giao cho các chiến sĩ: ${names.join(', ')} thực hiện.`,
        category: 'General',
        frequency: 'Once',
        deadline: 'Hôm nay',
        assignedTo: ids,
        status: 'In Progress',
        createdAt: new Date().toISOString(),
        progress: 10,
        attendance: ids.map(id => ({ soldierId: id, status: 'Present' })),
        requireReporting: true
      };
      setTasks(prev => [newTask, ...prev]);
    }

    setSelectedSoldiers([]);
  };

  const navItems = [
    { id: 'dashboard', label: 'Tổng quan', icon: LayoutDashboard },
    { id: 'soldiers', label: 'Chiến sĩ', icon: Shield },
    { id: 'roster', label: 'Trực tuần', icon: Calendar },
    { id: 'watch', label: 'Gác đêm', icon: History },
    { id: 'tasks', label: 'Nhiệm vụ', icon: ClipboardList },
    { id: 'settings', label: 'Thiết lập', icon: SettingsIcon },
  ];

  return (
    <div className="h-screen flex flex-col p-2 sm:p-5 box-border gap-2 sm:gap-4 overflow-hidden">
      {/* Header */}
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b-2 border-military-green pb-3 gap-2">
        <div className="flex items-center gap-4">
          <div className="tactical-header text-military-green border-military-green">
            BCH ĐƠN VỊ 1
          </div>
          <div className="hidden sm:block text-[10px] text-slate-500 uppercase tracking-[0.2em] font-bold opacity-70">
            Hệ thống Quản lý Quân số & Công tác
          </div>
        </div>

        <div className="text-left sm:text-right w-full sm:w-auto flex justify-between sm:block items-center">
          <div className="sm:hidden text-[10px] text-slate-500 uppercase tracking-[0.2em] font-bold opacity-70">
            Hệ thống QLQS
          </div>
          <div>
            <div className="font-mono text-xl sm:text-2xl text-emerald-500 font-bold tracking-tighter">
              {new Date().toLocaleTimeString('vi-VN', { hour12: false })}
            </div>
            <div className="text-[9px] sm:text-[10px] uppercase opacity-50 font-bold tracking-widest hidden sm:block">
              {new Date().toLocaleDateString('vi-VN', { day: '2-digit', month: 'long', year: 'numeric' })}
            </div>
          </div>
        </div>
      </header>

      <div className="flex-1 grid grid-cols-1 md:grid-cols-[240px_1fr] lg:grid-cols-[280px_1fr_280px] gap-2 sm:gap-4 overflow-hidden">
        {/* Left Aside: Roster Navigation and Status */}
        <aside className="hidden md:flex glass-panel p-4 flex-col gap-6 overflow-hidden">
          <div className="flex flex-col gap-1">
            <h3 className="text-xs uppercase text-military-green mb-4 font-bold tracking-widest border-b border-military-green/30 pb-2">
              ĐIỀU HƯỚNG
            </h3>
            <nav className="flex flex-col gap-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setView(item.id as any)}
                  className={`flex items-center gap-3 px-3 py-2 rounded transition-all font-bold text-xs uppercase tracking-wider ${
                    view === item.id 
                      ? 'bg-military-green/20 text-military-green border border-military-green/50' 
                      : 'text-slate-500 hover:text-slate-200'
                  }`}
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="flex-1 overflow-hidden flex flex-col">
            <h3 className="text-xs uppercase text-military-green mb-4 font-bold tracking-widest border-b border-military-green/30 pb-2">
              DANH SÁCH NHANH
            </h3>
            <div className="flex-1 overflow-y-auto space-y-2 pr-2 custom-scrollbar">
              {soldiers.map(s => {
                const isPresent = s.status === 'In' || s.status === 'DutyIn';
                const isDutyOut = s.status === 'DutyOut';
                const label = s.status === 'In' ? 'Tại chỗ' : 
                             s.status === 'DutyIn' ? 'N.Vụ Tại Chỗ' :
                             s.status === 'DutyOut' ? 'N.Vụ Ngoài' : 'Vắng';
                
                const dotClass = s.status === 'In' ? 'dot-active' : 
                                s.status === 'DutyIn' ? 'dot-duty-in' :
                                s.status === 'DutyOut' ? 'dot-duty-out' : 'dot-away';
                
                const tagClass = s.status === 'In' ? 'bg-military-green/20 text-military-green' :
                                s.status === 'DutyIn' ? 'bg-blue-500/20 text-blue-400' :
                                s.status === 'DutyOut' ? 'bg-purple-500/20 text-purple-400' :
                                'bg-tactical-amber/20 text-tactical-amber';
                
                const duties = activeDuties[s.name] || [];

                return (
                  <div key={s.id} className="flex flex-col gap-1 py-2 border-b border-white/5">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <div className="relative">
                          <div className="w-6 h-6 rounded-full overflow-hidden bg-slate-800 border border-white/10 flex items-center justify-center">
                            {s.avatar ? (
                              <img src={s.avatar} alt={s.name} className="w-full h-full object-cover" />
                            ) : (
                              <span className="text-[10px] font-black text-white/20">{s.name.charAt(0)}</span>
                            )}
                          </div>
                          <span className={`status-dot absolute -bottom-0.5 -right-0.5 w-2 h-2 ${dotClass}`} />
                        </div>
                        <div className="flex flex-col">
                          <span className={`text-sm font-medium leading-none ${isPresent ? 'text-slate-300' : 'text-slate-500'}`}>{s.name}</span>
                        </div>
                      </div>
                      <span className={`tag ${tagClass}`}>
                        {label}
                      </span>
                    </div>
                    {duties.length > 0 && (
                      <div className="flex flex-wrap gap-1 ml-4">
                        {duties.map((duty, idx) => (
                          <span key={idx} className="text-[7px] bg-military-green/10 text-military-green px-1 py-0.5 rounded font-black uppercase tracking-tighter border border-military-green/10">
                            {duty}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-auto p-4 bg-slate-900/50 rounded border border-white/5">
            <div className="text-[10px] opacity-50 mb-1 font-bold">QUÂN SỐ HIỆN TẠI</div>
            <div className="text-2xl font-bold font-mono">
              {soldiers.filter(s => s.status === 'In' || s.status === 'DutyIn').length} / {soldiers.length}
            </div>
            <div className="w-full bg-slate-800 h-1 mt-2 rounded-full overflow-hidden">
               <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${(soldiers.filter(s => s.status === 'In').length / soldiers.length) * 100}%` }}
                className="bg-military-green h-full" 
              />
            </div>
          </div>
        </aside>

        {/* Main View Area */}
        <main className="flex flex-col gap-4 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="flex-1 overflow-hidden flex flex-col glass-panel p-4"
              key={view}
            >
              {view === 'dashboard' && (
                <div className="flex-1 flex flex-col gap-6 overflow-y-auto pr-2 custom-scrollbar">
                  <div className="flex justify-between items-center bg-red-500/10 border border-red-500/20 p-4 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-red-500/20 rounded">
                        <AlertTriangle className="w-5 h-5 text-red-500" />
                      </div>
                      <div>
                        <h4 className="text-xs font-black uppercase text-red-500 tracking-widest">Báo cáo quân số đột xuất</h4>
                        <p className="text-[10px] text-slate-400 font-bold uppercase mt-1">Sử dụng khi có lệnh kiểm tra đột xuất từ chỉ huy</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => setIsEmergencyModalOpen(true)}
                      className="px-4 py-2 bg-red-600 text-white text-[10px] font-black uppercase tracking-widest rounded-lg hover:bg-red-500 transition-all shadow-lg shadow-red-600/20 active:scale-95"
                    >
                      Kích hoạt báo cáo
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <StatCard label="Trung đội hiện diện" value={soldiers.filter(s => s.status === 'In' || s.status === 'DutyIn').length} color="indigo" />
                    <StatCard 
                      label="Nhiệm vụ đang thực hiện" 
                      value={tasks.filter(t => t.status === 'In Progress').length} 
                      color="emerald" 
                    />
                  </div>

                  <SummaryReport 
                    soldiers={soldiers}
                    roster={roster[0] || INITIAL_ROSTER}
                    tasks={tasks}
                    roles={dutyRoles}
                  />

                  <div className="flex-1 min-h-[400px]">
                    <SoldierManagement 
                      soldiers={soldiers.slice(0, 10)} 
                      onToggleStatus={handleToggleStatus} 
                      onMultiBaoRa={handleMultiBaoRa}
                      onMultiBaoVao={handleMultiBaoVao}
                      activeDuties={activeDuties}
                      onEdit={(s) => setEditingSoldier({ isOpen: true, data: s })}
                      onAdd={() => setEditingSoldier({ isOpen: true, data: null })}
                      onDetail={(s) => setDetailSoldier({ isOpen: true, data: s })}
                      onDelete={handleDeleteSoldier}
                      onMultiDelete={handleMultiDeleteSoldiers}
                    />
                  </div>

                  {emergencyReports.length > 0 && (
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 px-2">
                        <History className="w-4 h-4 text-red-500" />
                        <h3 className="text-xs uppercase text-red-500 font-bold tracking-widest">Lịch sử báo cáo đột xuất</h3>
                      </div>
                      <div className="space-y-3">
                        {emergencyReports.map(report => (
                          <div 
                            key={report.id} 
                            onClick={() => setReportDetail({ isOpen: true, data: report })}
                            className="glass-panel p-4 bg-red-500/5 border border-red-500/10 hover:border-red-500/30 transition-all cursor-pointer group"
                          >
                            <div className="flex justify-between items-start mb-2">
                              <div>
                                <div className="flex items-center gap-2">
                                  <p className="text-xs font-black text-red-500 uppercase tracking-wider">{report.commanderName}</p>
                                  <Eye className="w-3 h-3 text-red-500/40 group-hover:text-red-500 transition-colors" />
                                </div>
                                <p className="text-[10px] text-slate-500 mt-0.5">{new Date(report.timestamp).toLocaleString('vi-VN')}</p>
                              </div>
                              <div className="text-right">
                                <p className="text-lg font-black font-mono text-red-500 leading-none">{report.presenceCount}/{report.totalCount}</p>
                                <p className="text-[9px] text-slate-500 font-bold uppercase mt-1">Kết quả</p>
                              </div>
                            </div>
                            <p className="text-[10px] text-slate-300 italic border-t border-white/5 pt-2 mt-2 truncate">
                              " {report.note} "
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {view === 'soldiers' && (
                <div className="flex-1 overflow-hidden">
                   <SoldierManagement 
                    soldiers={soldiers} 
                    onToggleStatus={handleToggleStatus} 
                    onMultiBaoRa={handleMultiBaoRa}
                    onMultiBaoVao={handleMultiBaoVao}
                    activeDuties={activeDuties}
                    onEdit={(s) => setEditingSoldier({ isOpen: true, data: s })}
                    onAdd={() => setEditingSoldier({ isOpen: true, data: null })}
                    onDetail={(s) => setDetailSoldier({ isOpen: true, data: s })}
                    onDelete={handleDeleteSoldier}
                    onMultiDelete={handleMultiDeleteSoldiers}
                   />
                </div>
              )}

              {view === 'roster' && (
                <div className="flex-1 overflow-auto custom-scrollbar">
                  <DutyRoster 
                    data={roster[rosterWeekIndex] || INITIAL_ROSTER.map(d => ({ ...d, assignments: {} }))} 
                    roles={dutyRoles} 
                    currentWeekIndex={rosterWeekIndex}
                    onWeekChange={setRosterWeekIndex}
                    onEditDay={(d) => setEditingRosterDay({ isOpen: true, data: d })}
                    onUpdateAssignment={handleQuickDutyUpdate}
                  />
                </div>
              )}

              {view === 'watch' && (
                <div className="flex-1 overflow-auto custom-scrollbar">
                  <NightWatchSchedule 
                    data={nightWatch[watchWeekIndex] || INITIAL_NIGHT_WATCH.map(d => ({ ...d, shifts: d.shifts.map(s => ({ ...s, soldiers: ['', ''] })), trucSonKy: ['', ''] }))} 
                    currentWeekIndex={watchWeekIndex}
                    onWeekChange={setWatchWeekIndex}
                    onUpdateWatch={handleQuickWatchUpdate}
                  />
                </div>
              )}

              {view === 'tasks' && (
                <div className="flex-1 overflow-hidden">
                  <TaskManagement
                    tasks={tasks}
                    soldiers={soldiers}
                    onAdd={() => setEditingTask({ isOpen: true, data: null })}
                    onEdit={(t) => setEditingTask({ isOpen: true, data: t })}
                    onDelete={handleDeleteTask}
                    onTakeAttendance={(t) => setAttendanceTask({ isOpen: true, data: t })}
                    onUpdateStatus={handleUpdateTaskStatus}
                  />
                </div>
              )}

              {view === 'settings' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  key="settings"
                  className="flex-1 overflow-y-auto pr-2 custom-scrollbar space-y-6"
                >
                  <div className="glass-panel p-6">
                    <h3 className="text-xs uppercase text-military-green mb-6 font-bold tracking-widest border-b border-military-green/30 pb-2">
                       Quản lý Chức vụ / Cấp bậc Dân quân
                    </h3>
                    
                    <div className="flex gap-2 mb-6">
                      <input 
                        type="text" 
                        value={newRankName}
                        onChange={(e) => setNewRankName(e.target.value)}
                        placeholder="Nhập chức vụ mới..."
                        className="flex-1 bg-black/40 border border-white/10 rounded px-3 py-2 text-sm text-slate-200 outline-none focus:border-military-green transition-all"
                      />
                      <button 
                        onClick={handleAddField}
                        className="bg-military-green text-white px-4 py-2 rounded text-xs font-black uppercase tracking-widest flex items-center gap-2 hover:opacity-90 transition-all"
                      >
                        <PlusIcon className="w-4 h-4" />
                        Thêm
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                      {ranks.map(rank => (
                        <div key={rank} className="flex justify-between items-center bg-white/5 border border-white/10 p-3 rounded group hover:border-military-green/50 transition-all">
                          {editingRank === rank ? (
                            <div className="flex flex-1 gap-2">
                              <input 
                                type="text"
                                autoFocus
                                value={tempRankName}
                                onChange={(e) => setTempRankName(e.target.value)}
                                className="flex-1 bg-black/60 border border-military-green/50 rounded px-2 py-1 text-sm text-white outline-none"
                              />
                              <button onClick={() => handleUpdateRank(rank)} className="text-emerald-500 hover:text-emerald-400 p-1">
                                <CheckCircle2 className="w-4 h-4" />
                              </button>
                              <button onClick={() => setEditingRank(null)} className="text-slate-500 hover:text-white p-1">
                                <X className="w-4 h-4" />
                              </button>
                            </div>
                          ) : (
                            <>
                              <span className="text-sm font-bold text-slate-300">{rank}</span>
                              <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-all">
                                <button 
                                  onClick={() => { setEditingRank(rank); setTempRankName(rank); }}
                                  className="p-1 text-slate-500 hover:text-military-green"
                                >
                                  <Edit2 className="w-4 h-4" />
                                </button>
                                <button 
                                  onClick={() => handleRemoveField(rank)}
                                  className="p-1 text-slate-500 hover:text-red-500"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="glass-panel p-6">
                    <h3 className="text-xs uppercase text-military-green mb-6 font-bold tracking-widest border-b border-military-green/30 pb-2">
                       Quản lý Các Vị trí Trực (Cột trong bảng)
                    </h3>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-6">
                      <input 
                        type="text" 
                        value={newRoleName}
                        onChange={(e) => setNewRoleName(e.target.value)}
                        placeholder="Tên vị trí (VD: Trực ban)..."
                        className="sm:col-span-1 bg-black/40 border border-white/10 rounded px-3 py-2 text-sm text-slate-200 outline-none focus:border-military-green transition-all"
                      />
                      <input 
                        type="number" 
                        min="1"
                        max="5"
                        value={newRoleCount}
                        onChange={(e) => setNewRoleCount(parseInt(e.target.value))}
                        className="bg-black/40 border border-white/10 rounded px-3 py-2 text-sm text-slate-200 outline-none focus:border-military-green transition-all"
                      />
                      <button 
                        onClick={handleAddRole}
                        className="bg-military-green text-white px-4 py-2 rounded text-xs font-black uppercase tracking-widest flex items-center gap-2 justify-center hover:opacity-90 transition-all"
                      >
                        <PlusIcon className="w-4 h-4" />
                        Thêm vị trí
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                      {dutyRoles.map(role => (
                        <div key={role.id} className="flex justify-between items-center bg-white/5 border border-white/10 p-3 rounded group hover:border-military-green/50 transition-all">
                          {editingRole === role.id ? (
                            <div className="flex flex-col flex-1 gap-2">
                              <input 
                                type="text"
                                autoFocus
                                value={tempRoleName}
                                onChange={(e) => setTempRoleName(e.target.value)}
                                className="w-full bg-black/60 border border-military-green/50 rounded px-2 py-1 text-sm text-white outline-none"
                              />
                              <div className="flex items-center gap-2">
                                <input 
                                  type="number"
                                  min="1"
                                  max="5"
                                  value={tempRoleCount}
                                  onChange={(e) => setTempRoleCount(parseInt(e.target.value))}
                                  className="w-16 bg-black/60 border border-military-green/50 rounded px-2 py-1 text-sm text-white outline-none"
                                />
                                <div className="flex-1" />
                                <button onClick={() => handleUpdateRole(role.id)} className="text-emerald-500 hover:text-emerald-400 p-1">
                                  <CheckCircle2 className="w-4 h-4" />
                                </button>
                                <button onClick={() => setEditingRole(null)} className="text-slate-500 hover:text-white p-1">
                                  <X className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          ) : (
                            <>
                              <div className="flex flex-col">
                                <span className="text-sm font-bold text-slate-300">{role.name}</span>
                                <span className="text-[10px] text-slate-500 uppercase">Số lượng: {role.count}</span>
                              </div>
                              <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-all">
                                <button 
                                  onClick={() => { setEditingRole(role.id); setTempRoleName(role.name); setTempRoleCount(role.count); }}
                                  className="p-1 text-slate-500 hover:text-military-green"
                                >
                                  <Edit2 className="w-4 h-4" />
                                </button>
                                <button 
                                  onClick={() => handleRemoveRole(role.id)}
                                  className="p-1 text-slate-500 hover:text-red-500"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Right Aside: Logs and Alerts */}
        <aside className="hidden lg:flex glass-panel p-4 flex-col gap-6 overflow-hidden">
          <div className="flex-1 flex flex-col overflow-hidden">
            <h3 className="text-xs uppercase text-military-green mb-4 font-bold tracking-widest border-b border-military-green/30 pb-2">
              NHẬT KÝ CHIẾN THUẬT
            </h3>
            <div className="flex-1 overflow-hidden">
               <EntryExitLog records={logs} />
            </div>
          </div>

          <div className="mt-auto p-4 bg-tactical-amber/5 border border-tactical-amber/20 rounded">
            <div className="text-xs font-bold text-tactical-amber mb-2 tracking-tighter flex items-center gap-2">
              <Bell className="w-3 h-3" />
              CẢNH BÁO NHIỆM VỤ
            </div>
            <p className="text-[11px] leading-relaxed opacity-80 text-slate-300">
              Duy trì sẵn sàng chiến đấu. Kiểm tra quân tư trang và vũ khí trước 05:00 sáng mai.
            </p>
          </div>
        </aside>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden glass-panel flex justify-around items-center px-2 py-2 flex-shrink-0 mt-2 z-50">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id as any)}
            className={`flex flex-col items-center justify-center gap-1 p-2 rounded transition-all min-w-[50px] ${
              view === item.id 
                ? 'text-military-green' 
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <item.icon className="w-5 h-5" />
            <span className="text-[8px] uppercase font-bold tracking-wider">{item.label}</span>
          </button>
        ))}
      </nav>

       <ActionModal
        isOpen={selectedSoldiers.length > 0}
        soldierNames={selectedSoldiers.map(s => s.name)}
        soldierIds={selectedSoldiers.map(s => s.id)}
        tasks={tasks}
        onClose={() => setSelectedSoldiers([])}
        onSubmit={handleBaoRaSubmit}
      />

      <SoldierModal
        isOpen={editingSoldier.isOpen}
        soldier={editingSoldier.data}
        rankOptions={ranks}
        unitOptions={INITIAL_UNITS}
        onClose={() => setEditingSoldier({ isOpen: false, data: null })}
        onSubmit={handleSoldierSubmit}
      />

      <SoldierDetailModal
        isOpen={detailSoldier.isOpen}
        soldier={detailSoldier.data}
        onClose={() => setDetailSoldier({ isOpen: false, data: null })}
        onEdit={(s) => {
          setDetailSoldier({ isOpen: false, data: null });
          setEditingSoldier({ isOpen: true, data: s });
        }}
        activeDuties={detailSoldier.data ? (activeDuties[detailSoldier.data.name] || []) : []}
      />

      <TaskModal
        isOpen={editingTask.isOpen}
        task={editingTask.data}
        soldiers={soldiers}
        onClose={() => setEditingTask({ isOpen: false, data: null })}
        onSubmit={handleTaskSubmit}
      />

      <DutyModal
        isOpen={editingRosterDay.isOpen}
        dayDuty={editingRosterDay.data}
        roles={dutyRoles}
        soldiers={soldiers}
        onClose={() => setEditingRosterDay({ isOpen: false, data: null })}
        onSubmit={handleRosterSubmit}
        conflictCheck={(name) => checkConflict(name, editingRosterDay.data?.day || '', 'duty')}
      />

      <TaskAttendanceModal
        isOpen={attendanceTask.isOpen}
        task={attendanceTask.data}
        soldiers={soldiers}
        onClose={() => setAttendanceTask({ isOpen: false, data: null })}
        onSubmit={handleAttendanceSubmit}
      />

      <QuickSoldierPicker
        isOpen={quickPicker.isOpen}
        soldiers={soldiers}
        title={quickPicker.type === 'duty' ? "Phân công trực" : "Sắp lịch gác"}
        subtitle={quickPicker.type === 'duty' ? `${quickPicker.day} - ${dutyRoles.find(r => r.id === quickPicker.roleId)?.name}` : `${quickPicker.day} - ${quickPicker.shiftTime || 'Trực Đảng Ủy (Sơn Kỳ)'}`}
        onClose={() => setQuickPicker({ ...quickPicker, isOpen: false })}
        onSelect={handleQuickSelect}
        conflictCheck={(name) => checkConflict(name, quickPicker.day, quickPicker.type, quickPicker.shiftTime)}
      />

      <EmergencyReportModal
        isOpen={isEmergencyModalOpen}
        soldiers={soldiers}
        onClose={() => setIsEmergencyModalOpen(false)}
        onSubmit={handleEmergencySubmit}
      />

      <EmergencyReportDetail
        isOpen={reportDetail.isOpen}
        report={reportDetail.data}
        onClose={() => setReportDetail({ isOpen: false, data: null })}
      />

      <ConfirmModal
        isOpen={!!confirmDeleteTaskId}
        title="Xác nhận xóa"
        message="Bạn có chắc chắn muốn xóa nhiệm vụ này không? Hành động này không thể hoàn tác."
        onConfirm={() => {
          if (confirmDeleteTaskId) {
            setTasks(prev => prev.filter(t => t.id !== confirmDeleteTaskId));
            setConfirmDeleteTaskId(null);
          }
        }}
        onCancel={() => setConfirmDeleteTaskId(null)}
      />

      <ConfirmModal
        isOpen={!!confirmDeleteSoldierId}
        title="Xác nhận xóa chiến sĩ"
        message={`Bạn có chắc chắn muốn xóa chiến sĩ "${soldiers.find(s => s.id === confirmDeleteSoldierId)?.name}" khỏi danh sách? Hành động này không thể hoàn tác.`}
        onConfirm={handleConfirmDeleteSoldier}
        onCancel={() => setConfirmDeleteSoldierId(null)}
      />

      <ConfirmModal
        isOpen={!!confirmDeleteSoldierIds}
        title="Xác nhận xóa nhiều chiến sĩ"
        message={`Bạn có chắc chắn muốn xóa ${confirmDeleteSoldierIds?.length} chiến sĩ đã chọn khỏi danh sách? Hành động này không thể hoàn tác.`}
        onConfirm={handleConfirmMultiDeleteSoldiers}
        onCancel={() => setConfirmDeleteSoldierIds(null)}
      />

      {pendingVaoTasks.length > 0 && (
        <ConfirmModal
          isOpen={true}
          title="Xác nhận hoàn thành nhiệm vụ"
          message={`Nhiệm vụ "${pendingVaoTasks[0].title}" đã hoàn thành chưa?`}
          onConfirm={() => handleCompleteTaskFromBaoVao(pendingVaoTasks[0].id, true)}
          onCancel={() => handleCompleteTaskFromBaoVao(pendingVaoTasks[0].id, false)}
          confirmText="Đã hoàn thành"
          cancelText="Chưa xong"
        />
      )}
    </div>
  );
}

function StatCard({ label, value, color }: { label: string, value: string | number, color: 'indigo' | 'emerald' | 'amber' | 'rose' }) {
  return (
    <div className="p-4 rounded border border-white/5 bg-slate-900/30">
      <p className="text-[10px] font-bold uppercase tracking-wider mb-1 text-military-green opacity-70">{label}</p>
      <p className="text-2xl font-bold font-mono text-slate-100">{value}</p>
    </div>
  );
}


