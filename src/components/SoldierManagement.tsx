import React, { useState } from 'react';
import { User, LogIn, LogOut, Edit2, Plus, Search, CheckSquare, Square, Send, Trash2 } from 'lucide-react';
import { Soldier } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface Props {
  soldiers: Soldier[];
  onToggleStatus: (id: string) => void;
  onMultiBaoRa: (ids: string[]) => void;
  onMultiBaoVao: (ids: string[]) => void;
  onEdit: (soldier: Soldier) => void;
  onAdd: () => void;
  onDetail?: (soldier: Soldier) => void;
  onDelete?: (id: string) => void;
  onMultiDelete?: (ids: string[]) => void;
  activeDuties?: Record<string, string[]>;
}

export const SoldierManagement: React.FC<Props> = ({ 
  soldiers, 
  onToggleStatus, 
  onMultiBaoRa, 
  onMultiBaoVao, 
  onEdit, 
  onAdd, 
  onDetail, 
  onDelete,
  onMultiDelete,
  activeDuties = {} 
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<'list' | 'hierarchy'>('list');

  const removeAccents = (str: string) => {
    return str.normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D');
  };

  const filteredSoldiers = soldiers.filter(soldier => {
    const normalizedQuery = removeAccents(searchQuery.toLowerCase());
    const name = removeAccents(soldier.name.toLowerCase());
    const rank = removeAccents(soldier.rank.toLowerCase());
    const unit = removeAccents(soldier.unit.toLowerCase());

    return name.includes(normalizedQuery) || 
           rank.includes(normalizedQuery) || 
           unit.includes(normalizedQuery);
  });

  const hierarchyGroups = [
    {
      name: 'Ban Chỉ Huy',
      squads: [
        { name: 'Ban Chỉ Huy', soldiers: filteredSoldiers.filter(s => s.unit === 'Ban Chỉ Huy') }
      ]
    },
    {
      name: 'Trung Đội 1',
      squads: [
        { name: 'Trung Đội Bộ', soldiers: filteredSoldiers.filter(s => s.unit === 'Trung Đội 1') },
        { name: 'Tiểu Đội 1', soldiers: filteredSoldiers.filter(s => s.unit === 'Tiểu Đội 1') },
        { name: 'Tiểu Đội 2', soldiers: filteredSoldiers.filter(s => s.unit === 'Tiểu Đội 2') },
      ]
    },
    {
      name: 'Trung Đội 2',
      squads: [
        { name: 'Trung Đội Bộ', soldiers: filteredSoldiers.filter(s => s.unit === 'Trung Đội 2') },
        { name: 'Tiểu Đội 3', soldiers: filteredSoldiers.filter(s => s.unit === 'Tiểu Đội 3') },
        { name: 'Tiểu Đội 4', soldiers: filteredSoldiers.filter(s => s.unit === 'Tiểu Đội 4') },
        { name: 'Tiểu Đội 5', soldiers: filteredSoldiers.filter(s => s.unit === 'Tiểu Đội 5') },
      ]
    }
  ].filter(group => group.squads.some(s => s.soldiers.length > 0));

  const toggleSelect = (id: string, status: string) => {
    setSelectedIds(prev => {
      const isAlreadySelected = prev.includes(id);
      if (isAlreadySelected) return prev.filter(i => i !== id);
      
      // If selecting a new one, check if it's the same category (Present/In vs Non-Present)
      if (prev.length > 0) {
        const firstSelected = soldiers.find(s => s.id === prev[0]);
        const isFirstPresent = firstSelected?.status === 'In';
        const isCurrentPresent = status === 'In';
        
        if (isFirstPresent !== isCurrentPresent) {
          // Cannot mix present and non-present, replace with new selection
          return [id];
        }
      }
      return [...prev, id];
    });
  };

  const handleBulkAction = () => {
    if (selectedIds.length === 0) return;
    const firstSelected = soldiers.find(s => s.id === selectedIds[0]);
    if (firstSelected?.status === 'In') {
      onMultiBaoRa(selectedIds);
    } else {
      onMultiBaoVao(selectedIds);
    }
    setSelectedIds([]);
  };

  const selectedType = selectedIds.length > 0 
    ? (soldiers.find(s => s.id === selectedIds[0])?.status === 'In' ? 'Out' : 'In') 
    : null;

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 px-2 gap-4">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-4 border-b border-white/5 mb-2">
            <button 
              onClick={() => setViewMode('list')}
              className={`pb-2 text-[10px] uppercase font-black tracking-widest transition-all border-b-2 ${
                viewMode === 'list' 
                  ? 'text-military-green border-military-green' 
                  : 'text-slate-500 border-transparent hover:text-slate-300'
              }`}
            >
              Danh sách Quân số
            </button>
            <button 
              onClick={() => setViewMode('hierarchy')}
              className={`pb-2 text-[10px] uppercase font-black tracking-widest transition-all border-b-2 ${
                viewMode === 'hierarchy' 
                  ? 'text-military-green border-military-green' 
                  : 'text-slate-500 border-transparent hover:text-slate-300'
              }`}
            >
              Sơ đồ Đại đội
            </button>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="w-3 h-3 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                placeholder="Tìm tên, cấp bậc, đơn vị..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-black/20 border border-white/5 rounded-full pl-8 pr-4 py-1.5 text-[10px] text-slate-300 outline-none focus:border-military-green/50 focus:bg-black/40 transition-all w-64 uppercase tracking-tighter"
              />
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {selectedIds.length > 0 && (
            <div className="flex items-center gap-2 mr-2 border-r border-white/10 pr-2">
              <motion.button 
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                onClick={handleBulkAction}
                className={`flex items-center gap-2 border px-3 py-1.5 rounded text-[10px] font-black uppercase tracking-widest transition-all animate-pulse ${
                  selectedType === 'Out' 
                    ? 'bg-tactical-amber/20 text-tactical-amber border-tactical-amber/30 hover:bg-tactical-amber/30'
                    : 'bg-emerald-500/20 text-emerald-500 border-emerald-500/30 hover:bg-emerald-500/30'
                }`}
              >
                <Send className="w-3 h-3" />
                Báo {selectedType === 'Out' ? 'ra' : 'vào'} ({selectedIds.length})
              </motion.button>

              <motion.button 
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                onClick={() => { onMultiDelete?.(selectedIds); setSelectedIds([]); }}
                className="flex items-center gap-2 bg-red-500/20 text-red-500 border border-red-500/30 px-3 py-1.5 rounded text-[10px] font-black uppercase tracking-widest hover:bg-red-500/30 transition-all"
              >
                <Trash2 className="w-3 h-3" />
                Xóa ({selectedIds.length})
              </motion.button>
            </div>
          )}
          <button 
            onClick={onAdd}
            className="flex items-center gap-2 bg-military-green/20 text-military-green border border-military-green/30 px-3 py-1.5 rounded text-[10px] font-black uppercase tracking-widest hover:bg-military-green/30 transition-all"
          >
            <Plus className="w-3 h-3" />
            Thêm chiến sĩ
          </button>
        </div>
      </div>
      
      {viewMode === 'list' ? (
        <div className="flex-1 overflow-auto custom-scrollbar">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-military-green text-[10px] uppercase tracking-widest">
                <th className="px-4 py-3 font-bold w-10">
                  <Square className="w-4 h-4 opacity-20" />
                </th>
                <th className="px-4 py-3 font-bold">Họ tên</th>
                <th className="px-4 py-3 font-bold">Cấp bậc</th>
                <th className="px-4 py-3 font-bold">Đơn vị</th>
                <th className="px-4 py-3 font-bold">Trạng thái</th>
                <th className="px-4 py-3 font-bold">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              <AnimatePresence mode="popLayout">
                {filteredSoldiers.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-8 text-center text-slate-500 italic text-xs">
                      Không tìm thấy chiến sĩ phù hợp với từ khóa "{searchQuery}"
                    </td>
                  </tr>
                ) : (
                  filteredSoldiers.map((soldier) => {
                    const isSelected = selectedIds.includes(soldier.id);
                    
                    return (
                      <motion.tr 
                        key={soldier.id}
                        layout
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className={`group hover:bg-white/5 transition-colors cursor-pointer ${isSelected ? 'bg-military-green/5' : ''}`}
                        onClick={() => toggleSelect(soldier.id, soldier.status)}
                      >
                        <td className="px-4 py-3">
                          {isSelected ? (
                            <CheckSquare className="w-4 h-4 text-military-green" />
                          ) : (
                            <Square className="w-4 h-4 text-white/10 group-hover:text-white/30" />
                          )}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <div 
                              onClick={(e) => { e.stopPropagation(); onDetail?.(soldier); }}
                              className="w-8 h-8 rounded-full overflow-hidden bg-slate-800 border border-white/10 flex items-center justify-center flex-shrink-0 cursor-pointer hover:ring-2 hover:ring-military-green transition-all"
                            >
                              {soldier.avatar ? (
                                <img src={soldier.avatar} alt={soldier.name} className="w-full h-full object-cover" />
                              ) : (
                                <span className="text-xs font-black text-white/20">{soldier.name.charAt(0)}</span>
                              )}
                            </div>
                            <div className="flex flex-col">
                              <div className="font-bold text-slate-200 text-sm tracking-tight">{soldier.name}</div>
                              {soldier.birthDate && (
                                <div className="text-[9px] text-slate-500 font-mono italic">
                                  {new Date(soldier.birthDate).toLocaleDateString('vi-VN')}
                                </div>
                              )}
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex flex-col">
                            <span className="text-slate-500 text-xs font-mono">{soldier.rank}</span>
                            {soldier.phoneNumber && (
                              <span className="text-[9px] text-military-green opacity-70 font-mono">{soldier.phoneNumber}</span>
                            )}
                          </div>
                        </td>
                        <td className="px-4 py-3 text-slate-500 text-xs">{soldier.unit}</td>
                        <td className="px-4 py-3">
                          <div className="flex flex-col gap-1.5">
                            <div className="flex items-center gap-2">
                              <span className={`status-dot ${
                                soldier.status === 'In' ? 'dot-active' : 
                                soldier.status === 'DutyIn' ? 'dot-duty-in' :
                                soldier.status === 'DutyOut' ? 'dot-duty-out' : 'dot-away'
                              }`} />
                              <span className={`text-[10px] uppercase font-bold tracking-tighter ${
                                soldier.status === 'In' ? 'text-emerald-500' : 
                                soldier.status === 'DutyIn' ? 'text-blue-400' :
                                soldier.status === 'DutyOut' ? 'text-purple-400' : 'text-tactical-amber'
                              }`}>
                                {soldier.status === 'In' ? 'Tại doanh trại' : 
                                 soldier.status === 'DutyIn' ? 'Nhiệm vụ tại doanh trại' :
                                 soldier.status === 'DutyOut' ? 'Nhiệm vụ ngoài doanh trại' : 'Vắng mặt'}
                              </span>
                            </div>
                            
                            {activeDuties[soldier.name] && activeDuties[soldier.name].length > 0 && (
                              <div className="flex flex-wrap gap-1">
                                {activeDuties[soldier.name].map((duty, idx) => (
                                  <span key={idx} className="text-[8px] px-1.5 py-0.5 rounded bg-military-green/10 text-military-green border border-military-green/20 font-black uppercase tracking-tighter shadow-sm animate-pulse">
                                    {duty}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        </td>
                        <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => onToggleStatus(soldier.id)}
                              className={`px-3 py-1 rounded text-[10px] font-black uppercase tracking-widest transition-all border ${
                                soldier.status === 'In'
                                  ? 'text-tactical-amber border-tactical-amber/30 hover:bg-tactical-amber/10'
                                  : soldier.status === 'DutyIn'
                                  ? 'text-blue-400 border-blue-400/30 hover:bg-blue-400/10'
                                  : soldier.status === 'DutyOut'
                                  ? 'text-purple-400 border-purple-400/30 hover:bg-purple-400/10'
                                  : 'text-emerald-500 border-emerald-500/30 hover:bg-emerald-500/10'
                              }`}
                            >
                              {soldier.status === 'In' ? 'Báo ra' : 'Báo vào'}
                            </button>
                            <button 
                              onClick={() => onEdit(soldier)}
                              className="p-1.5 rounded bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:border-white/30 transition-all"
                            >
                              <Edit2 className="w-3 h-3" />
                            </button>
                            <button 
                              onClick={() => onDelete?.(soldier.id)}
                              className="p-1.5 rounded bg-red-500/10 border border-red-500/20 text-red-500 hover:bg-red-500/20 transition-all"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                        </td>
                      </motion.tr>
                    );
                  })
                )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto px-2 custom-scrollbar">
          <div className="space-y-8 pb-8">
            {hierarchyGroups.map((group) => (
              <div key={group.name} className="relative border-l-2 border-white/5 pl-6 ml-2">
                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-slate-900 border-2 border-military-green flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-military-green" />
                </div>
                <h4 className="text-xs uppercase font-black text-military-green tracking-[0.2em] mb-4 flex items-center gap-4">
                  {group.name}
                  <div className="h-px flex-1 bg-gradient-to-r from-military-green/30 to-transparent" />
                </h4>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {group.squads.map((squad) => (
                    <div key={squad.name} className="glass-panel p-4 bg-white/[0.02] border-white/5 hover:border-military-green/30 transition-all group/squad">
                      <div className="flex items-center justify-between mb-3 pb-2 border-b border-white/5">
                        <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider group-hover/squad:text-military-green transition-colors">{squad.name}</span>
                        <span className="text-[9px] font-mono text-slate-600 font-bold">{squad.soldiers.length} quân</span>
                      </div>
                      
                      <div className="space-y-2">
                        {squad.soldiers.map((s) => (
                          <div 
                            key={s.id}
                            onClick={() => onDetail?.(s)}
                            className="flex items-center justify-between p-2 rounded bg-white/5 hover:bg-military-green/10 transition-all cursor-pointer group/soldier"
                          >
                            <div className="flex items-center gap-3">
                              <div className="w-6 h-6 rounded-full overflow-hidden bg-slate-800 border border-white/10">
                                {s.avatar ? (
                                  <img src={s.avatar} alt={s.name} className="w-full h-full object-cover" />
                                ) : (
                                  <span className="text-[8px] flex h-full items-center justify-center font-black text-white/20">{s.name.charAt(0)}</span>
                                )}
                              </div>
                              <div className="flex flex-col">
                                <span className={`text-[11px] font-bold tracking-tight transition-colors ${
                                  s.status === 'In' ? 'text-slate-200' : 'text-slate-500'
                                }`}>
                                  {s.name}
                                </span>
                                <span className="text-[8px] uppercase text-slate-500 font-bold tracking-tighter opacity-60">{s.rank}</span>
                              </div>
                            </div>
                            
                            <div className="flex items-center gap-2">
                              {activeDuties[s.name] && activeDuties[s.name].length > 0 && (
                                <div className="p-0.5 rounded bg-military-green shadow-lg shadow-military-green/50" title="Đang làm nhiệm vụ" />
                              )}
                              <span className={`w-1.5 h-1.5 rounded-full ${
                                s.status === 'In' ? 'bg-emerald-500 shadow-[0_0_5px_rgba(16,185,129,0.5)]' : 
                                s.status === 'DutyIn' ? 'bg-blue-400' :
                                s.status === 'DutyOut' ? 'bg-purple-400' : 'bg-tactical-amber'
                              }`} />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};



