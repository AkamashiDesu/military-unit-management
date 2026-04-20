import fs from 'fs';
import path from 'path';

const walkSync = (dir: string, callback: (filepath: string) => void) => {
  const files = fs.readdirSync(dir);
  files.forEach((file) => {
    var filepath = path.join(dir, file);
    const stats = fs.statSync(filepath);
    if (stats.isDirectory()) walkSync(filepath, callback);
    else if (stats.isFile() && filepath.endsWith('.tsx')) callback(filepath);
  });
};

const replaceMap: Record<string, string> = {
  // Backgrounds
  'bg-bg-dark': 'bg-slate-50',
  'bg-slate-900/40': 'bg-slate-100',
  'bg-slate-900/30': 'bg-white',
  'bg-slate-900': 'bg-white',
  'bg-black/40': 'bg-white',
  'bg-black/20': 'bg-slate-100',
  'bg-black/30': 'bg-slate-100',
  'bg-black/60': 'bg-white/80',
  'bg-black/80': 'bg-white',
  'bg-black/95': 'bg-white/95',
  'bg-[#0a0f0d]': 'bg-slate-50',
  
  // Borders
  'bg-white/5': 'bg-black/5',
  'bg-white/10': 'bg-black/10',
  'bg-white/20': 'bg-black/10',
  'border-white/5': 'border-black/5',
  'border-white/10': 'border-slate-200',
  'border-white/20': 'border-slate-200',
  'border-white/30': 'border-slate-300',
  'border-white/50': 'border-slate-400',
  
  // Text colors
  'text-slate-100': 'text-slate-900',
  'text-slate-200': 'text-slate-800',
  'text-slate-300': 'text-slate-700',
  'text-slate-400': 'text-slate-600',
  
  // Hovers
  'hover:bg-white/5': 'hover:bg-black/5',
  'hover:bg-white/10': 'hover:bg-black/10',
  'hover:border-white/30': 'hover:border-slate-300',
  
  // Only generic text-white to text-slate-800 if not in a green/red bg button
  // Let's rely on specific replace for those or leave text-white alone in general unless specifically hovered
  'hover:text-white': 'hover:text-slate-900',
  'group-hover:text-slate-200': 'group-hover:text-slate-800',
  'group-hover:text-white': 'group-hover:text-slate-900',
};

walkSync('src', (filepath) => {
  let content = fs.readFileSync(filepath, 'utf8');
  for (const [oldClass, newClass] of Object.entries(replaceMap)) {
    // Regex boundary to match exactly the class name
    const regex = new RegExp(`(?<=[\\"\\'\\\\s\\\\\`])${oldClass.replace(/[-/\\\\^$*+?.()|[\\]{}]/g, '\\\\$&')}(?=[\\"\\'\\\\s\\\\\`])`, 'g');
    content = content.replace(regex, newClass);
  }
  fs.writeFileSync(filepath, content);
});
console.log('Class replacement done');
