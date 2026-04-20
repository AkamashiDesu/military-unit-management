import React from 'react';
import { BarChart, FileText, TrendingUp, Users, ClipboardCheck, Activity } from 'lucide-react';
import { Soldier, DayDuty, Task, DutyRole } from '../types';
import { motion } from 'motion/react';

interface Props {
  soldiers: Soldier[];
  roster: DayDuty[];
  tasks: Task[];
  roles: DutyRole[];
}

export const SummaryReport: React.FC<Props> = ({ soldiers, roster, tasks, roles }) => {
  // 1. Soldier Stats
  const totalSoldiers = soldiers.length;
  const presentSoldiers = soldiers.filter(s => s.status === 'In' || s.status === 'DutyIn').length;
  const presenceRate = totalSoldiers > 0 ? Math.round((presentSoldiers / totalSoldiers) * 100) : 0;

  // 2. Task Stats
  const completedTasks = tasks.filter(t => t.status === 'Completed').length;
  const totalTasks = tasks.length;
  const taskCompletionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
  const averageProgress = totalTasks > 0 
    ? Math.round(tasks.reduce((acc, t) => acc + t.progress, 0) / totalTasks) 
    : 0;

  // 3. Roster Stats
  const totalAssignments = roster.reduce((sum, day) => {
    return sum + Object.values(day.assignments).flat().filter(name => name && name !== 'Nghỉ').length;
  }, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 mb-4">
        <FileText className="w-4 h-4 text-military-green" />
        <h3 className="text-xs uppercase text-military-green font-bold tracking-widest">Báo Cáo Tổng Hợp Tuần</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Presence Card */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel p-4 bg-slate-900/40 border border-white/5"
        >
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-indigo-500/10 rounded border border-indigo-500/20">
              <Users className="w-4 h-4 text-indigo-400" />
            </div>
            <span className="text-[10px] font-black text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded tracking-tighter">QUÂN SỐ</span>
          </div>
          <div className="space-y-3">
            <div>
              <p className="text-2xl font-bold font-mono text-slate-100">{presenceRate}%</p>
              <p className="text-[10px] uppercase font-bold text-slate-500">Tỉ lệ hiện diện</p>
            </div>
            <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden">
              <div className="bg-indigo-500 h-full" style={{ width: `${presenceRate}%` }} />
            </div>
            <p className="text-[10px] text-slate-400">
              Hiện diện: <span className="text-slate-100 font-bold">{presentSoldiers}</span> / Tổng: {totalSoldiers}
            </p>
          </div>
        </motion.div>

        {/* Tasks Card */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-panel p-4 bg-slate-900/40 border border-white/5"
        >
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-emerald-500/10 rounded border border-emerald-500/20">
              <ClipboardCheck className="w-4 h-4 text-emerald-400" />
            </div>
            <span className="text-[10px] font-black text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded tracking-tighter">NHIỆM VỤ</span>
          </div>
          <div className="space-y-3">
            <div>
              <p className="text-2xl font-bold font-mono text-slate-100">{taskCompletionRate}%</p>
              <p className="text-[10px] uppercase font-bold text-slate-500">Hoàn thành</p>
            </div>
            <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden">
              <div className="bg-emerald-500 h-full" style={{ width: `${taskCompletionRate}%` }} />
            </div>
            <p className="text-[10px] text-slate-400">
              TB Tiến độ: <span className="text-slate-100 font-bold">{averageProgress}%</span>
            </p>
          </div>
        </motion.div>

        {/* Roster Card */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-panel p-4 bg-slate-900/40 border border-white/5"
        >
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-tactical-amber/10 rounded border border-tactical-amber/20">
              <Activity className="w-4 h-4 text-tactical-amber" />
            </div>
            <span className="text-[10px] font-black text-tactical-amber bg-tactical-amber/10 px-2 py-0.5 rounded tracking-tighter">TRỰC BAN</span>
          </div>
          <div className="space-y-3">
            <div>
              <p className="text-2xl font-bold font-mono text-slate-100">{totalAssignments}</p>
              <p className="text-[10px] uppercase font-bold text-slate-500">Lượt phân công trong tuần</p>
            </div>
            <div className="flex flex-wrap gap-1">
              {roles.slice(0, 3).map(role => (
                <span key={role.id} className="text-[8px] bg-white/5 border border-white/10 px-1 py-0.5 rounded text-slate-400 uppercase font-bold">
                  {role.name}: {role.count * 7} ca
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Narrative Section */}
      <div className="glass-panel p-4 bg-military-green/5 border border-military-green/20">
        <div className="flex items-center gap-2 mb-2">
          <TrendingUp className="w-3 h-3 text-military-green" />
          <span className="text-[10px] uppercase font-black text-military-green tracking-widest">Đánh giá chung</span>
        </div>
        <p className="text-xs text-slate-300 leading-relaxed italic">
          Đơn vị duy trì quân số ở mức <span className="text-military-green font-bold">{presenceRate}%</span>. 
          Tiến độ hoàn thành nhiệm vụ đạt trung bình <span className="text-emerald-500 font-bold">{averageProgress}%</span>. 
          Lịch trực ban tuần được đảm bảo với <span className="text-tactical-amber font-bold">{totalAssignments}</span> lượt chiến sĩ tham gia điều động. 
          Cần chú trọng đẩy nhanh tiến độ các nhiệm vụ còn đang thực hiện (In Progress).
        </p>
      </div>
    </div>
  );
};
