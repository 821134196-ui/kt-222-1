import { Link } from 'react-router-dom';
import { Home, GitCompare, GraduationCap, BookOpen } from 'lucide-react';

export function TopNav() {
  const navItems = [
    { to: '/', icon: Home, label: '主视图' },
    { to: '/compare', icon: GitCompare, label: '朝代对比' },
    { to: '/quiz', icon: GraduationCap, label: '知识测验' }
  ];

  return (
    <div
      className="absolute top-0 left-0 right-0 h-14 flex items-center justify-between px-6 z-20"
      style={{
        background: 'linear-gradient(180deg, rgba(13,8,5,0.95) 0%, rgba(13,8,5,0) 100%)',
        pointerEvents: 'none'
      }}
    >
      <div className="flex items-center gap-3 pointer-events-auto">
        <div
          className="w-9 h-9 rounded flex items-center justify-center"
          style={{
            background: 'linear-gradient(135deg, #B33A3A 0%, #8B2A2A 100%)',
            boxShadow: '0 2px 8px rgba(179, 58, 58, 0.4)'
          }}
        >
          <BookOpen size={18} className="text-[#FFE066]" />
        </div>
        <div>
          <h1
            className="text-[#F5EFE0] font-bold tracking-wider leading-none"
            style={{ fontFamily: '"Source Han Serif SC", "Noto Serif SC", serif', fontSize: '17px' }}
          >
            营造法式 · 古建筑木结构
          </h1>
          <p className="text-[#B8935A] text-xs mt-0.5">3D 拆解教学系统</p>
        </div>
      </div>

      <div className="flex items-center gap-1 pointer-events-auto">
        {navItems.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded text-sm transition-all duration-200"
            style={{
              color: '#F5EFE0',
              background: 'rgba(92, 58, 33, 0.3)',
              border: '1px solid rgba(139, 90, 43, 0.5)'
            }}
          >
            <item.icon size={14} />
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
