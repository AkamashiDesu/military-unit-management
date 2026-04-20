import React from 'react';
import { DayDuty, DutyRole } from '../types';
import { Edit2, ChevronLeft, ChevronRight, Calendar, ListPlus } from 'lucide-react';

interface Props {
  data: DayDuty[];
  roles: DutyRole[];
  currentWeekIndex: number;
  onWeekChange: (index: number) => void;
  onEditDay: (dayDuty: DayDuty) => void;
  onUpdateAssignment: (day: string, roleId: string, index: number, soldierName: string) => void;
}

export const DutyRoster: React.FC<Props> = ({ data, roles, currentWeekIndex, onWeekChange, onEditDay, onUpdateAssignment }) => {
  const getWeekNumber = (date: Date) => {
    const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
    const dayNum = d.getUTCDay() || 7;
    d.setUTCDate(d.getUTCDate() + 4 - dayNum);
    const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
    return Math.ceil((((d.getTime() - yearStart.getTime()) / 86400000) + 1) / 7);
  };

  const getWeekRange = (index: number) => {
    const today = new Date();
    const day = today.getDay() || 7;
    const monday = new Date(today);
    monday.setDate(today.getDate() - day + 1 + (index * 7));
    
    const sunday = new Date(monday);
    sunday.setDate(monday.getDate() + 6);
    
    return {
      start: monday.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit' }),
      end: sunday.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit' }),
      fullEnd: sunday.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' }),
      weekNum: getWeekNumber(monday)
    };
  };

  const weekRange = getWeekRange(currentWeekIndex);
  const currentWeek = getWeekRange(0);
  const canGoNext = currentWeekIndex < 0;

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 px-2 gap-4">
        <div>
          <h3 className="text-xs uppercase text-military-green font-bold tracking-widest">Bảng Trực Tuần</h3>
          <p className="text-[10px] text-slate-500 uppercase font-bold mt-1 inline-flex items-center gap-2">
            Phân công trực ban & chỉ huy (06:00 - 18:00)
            <span className="text-military-green font-mono">[{weekRange.start} - {weekRange.fullEnd}]</span>
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button 
            onClick={() => onWeekChange(currentWeekIndex - 1)}
            className="p-1.5 rounded bg-white/5 border border-white/10 text-slate-500 hover:text-white hover:bg-white/10 transition-all"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          
          <button 
            onClick={() => onWeekChange(0)}
            className={`px-4 py-1.5 rounded text-left transition-all border flex flex-col justify-center min-w-[140px] ${
              currentWeekIndex === 0 
                ? 'bg-military-green text-white border-military-green' 
                : 'bg-military-green/10 border-military-green/30 text-military-green hover:bg-military-green/20'
            }`}
          >
            <span className="text-[10px] font-black uppercase tracking-widest leading-tight">Tuần Hiện Tại</span>
            <span className={`text-[8px] font-bold opacity-80 leading-tight ${currentWeekIndex === 0 ? 'text-white' : 'text-military-green'}`}>
              Tuần {currentWeek.weekNum} ({currentWeek.start} - {currentWeek.end})
            </span>
          </button>
          
          <button 
            disabled={!canGoNext}
            onClick={() => onWeekChange(currentWeekIndex + 1)}
            className={`p-1.5 rounded border transition-all ${
              canGoNext 
                ? 'bg-white/5 border-white/10 text-slate-500 hover:text-white hover:bg-white/10' 
                : 'bg-black/20 border-white/5 text-slate-700 cursor-not-allowed'
            }`}
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          {currentWeekIndex === 0 && (
            <button 
              onClick={() => onWeekChange(1)}
              className="flex items-center gap-2 ml-2 px-3 py-1.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 text-[10px] font-black uppercase tracking-widest hover:bg-emerald-500/20 transition-all shadow-lg shadow-emerald-500/5"
            >
              <ListPlus className="w-3 h-3" />
              Đặt lịch tuần sau
            </button>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-x-auto custom-scrollbar">
        <table className="w-full text-center border-collapse">
          <thead>
            <tr className="border-b border-white/20 divide-x divide-white/10 uppercase tracking-widest text-[10px] text-military-green font-black">
              <th className="px-4 py-4 min-w-[120px] bg-slate-900/50">Thời gian</th>
              {roles.map(role => (
                <th key={role.id} className="px-4 py-4" colSpan={role.count}>
                  {role.name}
                </th>
              ))}
              <th className="px-4 py-4 min-w-[80px]">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {data.map((dayDuty) => (
              <tr key={dayDuty.day} className="divide-x divide-white/5 group hover:bg-white/5 transition-colors">
                <td className="px-1 py-1 font-black text-slate-100 bg-white/5 border-r border-white/10 text-xs">
                  {dayDuty.day}
                </td>
                
                {roles.map(role => {
                  const assignment = dayDuty.assignments[role.id] || [];
                  const cells = [];
                  for (let i = 0; i < role.count; i++) {
                    cells.push(
                      <td 
                        key={`${role.id}-${i}`} 
                        onClick={() => onUpdateAssignment(dayDuty.day, role.id, i, assignment[i] || '')}
                        className={`px-2 py-3 font-bold text-sm cursor-pointer hover:bg-white/10 transition-colors relative group/cell ${
                        role.id === 'rb' ? 'bg-military-green/5 text-military-green' : 'text-slate-300'
                      }`}>
                        {assignment[i] || '-'}
                        <div className="absolute inset-0 border border-military-green/0 group-hover/cell:border-military-green/30 transition-all pointer-events-none" />
                      </td>
                    );
                  }
                  return cells;
                })}

                <td className="px-2 py-3">
                  <button 
                    onClick={() => onEditDay(dayDuty)}
                    className="p-1.5 rounded bg-white/5 border border-white/10 text-slate-500 hover:text-white transition-colors opacity-0 group-hover:opacity-100"
                  >
                    <Edit2 className="w-3 h-3" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};


