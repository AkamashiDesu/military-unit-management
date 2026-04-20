import React, { useState } from 'react';
import { Moon, Shield, ChevronLeft, ChevronRight, Calendar, ListPlus } from 'lucide-react';
import { NightWatchDay } from '../types';
import { NIGHT_WATCH_SHIFTS } from '../constants';
import { motion, AnimatePresence } from 'motion/react';

interface Props {
  data: NightWatchDay[];
  currentWeekIndex: number;
  onWeekChange: (index: number) => void;
  onUpdateWatch: (day: string, type: 'shift' | 'trucSonKy', index: number, shiftTime?: string) => void;
}

export const NightWatchSchedule: React.FC<Props> = ({ data, currentWeekIndex, onWeekChange, onUpdateWatch }) => {
  const getWeekNumber = (date: Date) => {
    const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
    const dayNum = d.getUTCDay() || 7;
    d.setUTCDate(d.getUTCDate() + 4 - dayNum);
    const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
    return Math.ceil((((d.getTime() - yearStart.getTime()) / 86400000) + 1) / 7);
  };

  const getWeekRange = (index: number) => {
    const today = new Date();
    const day = today.getDay() || 7; // 1-7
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
  
  // Disable right arrow if we are at current week or future
  const canGoNext = currentWeekIndex < 0;

  return (
    <div className="flex flex-col h-full bg-slate-900/40 rounded-lg border border-white/5 overflow-hidden">
      {/* Week Navigator */}
      <div className="flex items-center justify-between p-4 border-b border-white/10 bg-slate-900/60 sticky top-0 z-20">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-military-green/10 rounded border border-military-green/20">
            <Moon className="w-4 h-4 text-military-green" />
          </div>
          <div>
            <h3 className="text-xs uppercase text-military-green font-bold tracking-widest">Lịch Gác Đêm</h3>
            <div className="flex items-center gap-2 mt-1">
              <Calendar className="w-3 h-3 text-slate-500" />
              <p className="text-[10px] text-slate-400 font-mono font-bold uppercase tracking-tight">
                {weekRange.start} - {weekRange.fullEnd}
                {currentWeekIndex > 0 && <span className="ml-2 text-military-green">(DỰ KIẾN TUẦN SAU)</span>}
              </p>
            </div>
          </div>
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
            <tr className="border-b border-white/10 uppercase tracking-widest text-[9px] text-slate-500 font-black bg-slate-900/40">
              <th className="px-4 py-4 min-w-[100px] border-r border-white/5 sticky left-0 z-10 bg-slate-900 text-military-green">Thứ</th>
              {NIGHT_WATCH_SHIFTS.map((shift) => (
                <th key={shift} className="px-4 py-4 min-w-[160px] border-r border-white/5" colSpan={2}>
                  {shift} <br/> <span className="text-[7px] opacity-70">Ủy ban (Tây Thạnh)</span>
                </th>
              ))}
              <th className="px-4 py-4 min-w-[180px] bg-military-green/5 text-military-green border-l border-military-green/20" colSpan={2}>
                Trực đêm Đảng Ủy (Sơn Kỳ) <br/> <span className="text-[7px] opacity-70">(18:00 - 06:00)</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5 font-mono">
            <AnimatePresence mode="wait">
              {data.map((dayData, idx) => (
                <motion.tr 
                  key={`${currentWeekIndex}-${dayData.day}`}
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -10 : 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="divide-x divide-white/5 hover:bg-white/5 transition-colors group"
                >
                  <td className="px-4 py-4 font-black text-military-green bg-slate-900 sticky left-0 z-10 text-xs border-r border-military-green/20">
                    {dayData.day}
                  </td>
                  
                  {NIGHT_WATCH_SHIFTS.map((shiftTime) => {
                    const shift = dayData.shifts.find(s => s.timeRange === shiftTime);
                    return (
                      <React.Fragment key={shiftTime}>
                        <td 
                          onClick={() => onUpdateWatch(dayData.day, 'shift', 0, shiftTime)}
                          className="px-2 py-4 text-slate-400 text-[10px] font-bold group-hover:text-slate-200 transition-colors cursor-pointer hover:bg-white/5"
                        >
                          {shift?.soldiers[0] || '-'}
                        </td>
                        <td 
                          onClick={() => onUpdateWatch(dayData.day, 'shift', 1, shiftTime)}
                          className="px-2 py-4 text-slate-400 text-[10px] font-bold border-r border-white/5 group-hover:text-slate-200 transition-colors cursor-pointer hover:bg-white/5"
                        >
                          {shift?.soldiers[1] || '-'}
                        </td>
                      </React.Fragment>
                    );
                  })}
                  
                  <td 
                    onClick={() => onUpdateWatch(dayData.day, 'trucSonKy', 0)}
                    className="px-2 py-4 bg-military-green/5 text-military-green font-black text-[10px] cursor-pointer hover:bg-military-green/10"
                  >
                    {dayData.trucSonKy[0] || '-'}
                  </td>
                  <td 
                    onClick={() => onUpdateWatch(dayData.day, 'trucSonKy', 1)}
                    className="px-2 py-4 bg-military-green/5 text-military-green font-black text-[10px] cursor-pointer hover:bg-military-green/10"
                  >
                    {dayData.trucSonKy[1] || '-'}
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
      </div>
    </div>
  );
};

