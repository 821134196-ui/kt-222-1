import { X, Info, Ruler, Box, Link2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import { componentMetas } from '@/data/pavilion';

const categoryLabel: Record<string, string> = {
  column: '柱类',
  beam: '梁类',
  fang: '枋类',
  dougong: '斗拱',
  purlin: '檩条',
  rafter: '椽子',
  base: '柱础',
  roof: '屋面'
};

export function InfoPanel() {
  const selectedId = useAppStore((s) => s.selectedComponentId);
  const setSelected = useAppStore((s) => s.setSelectedComponent);
  const openMortise = useAppStore((s) => s.openMortiseModal);

  const meta = selectedId ? componentMetas[selectedId] : null;

  return (
    <AnimatePresence>
      {meta && (
        <motion.div
          initial={{ x: 320, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 320, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="absolute top-4 right-4 w-72 rounded-lg overflow-hidden shadow-2xl z-10"
          style={{
            background: 'linear-gradient(180deg, rgba(245, 239, 224, 0.98) 0%, rgba(230, 220, 200, 0.98) 100%)',
            border: '1px solid #8B5A2B',
            boxShadow: '0 8px 30px rgba(0,0,0,0.4)'
          }}
        >
          <div
            className="px-4 py-3 flex items-center justify-between"
            style={{
              background: 'linear-gradient(90deg, #5C3A21 0%, #8B5A2B 100%)'
            }}
          >
            <div className="flex items-center gap-2">
              <Box size={16} className="text-[#FFE066]" />
              <h2
                className="text-[#F5EFE0] font-bold tracking-wider"
                style={{ fontFamily: '"Source Han Serif SC", "Noto Serif SC", serif', fontSize: '16px' }}
              >
                {meta.name}
              </h2>
            </div>
            <button
              className="text-[#F5EFE0] hover:text-white transition-colors p-1 rounded hover:bg-[#B33A3A]/50"
              onClick={() => setSelected(null)}
            >
              <X size={18} />
            </button>
          </div>

          <div className="p-4 space-y-4">
            <div className="flex items-center gap-2 text-[#8B5A2B]">
              <span className="px-2 py-0.5 rounded text-xs font-semibold"
                style={{ background: '#E8D5B7', color: '#5C3A21' }}>
                {categoryLabel[meta.category] || '构件'}
              </span>
              <span className="text-xs">{meta.dynasty === 'song' ? '宋代制式' : meta.dynasty}</span>
            </div>

            <div>
              <div className="flex items-center gap-1.5 text-[#5C3A21] text-xs font-semibold mb-1.5">
                <Info size={13} />
                说明
              </div>
              <p
                className="text-[#3A2410] text-sm leading-relaxed"
                style={{ fontFamily: '"Source Han Serif SC", "Noto Serif SC", serif' }}
              >
                {meta.description}
              </p>
            </div>

            <div>
              <div className="flex items-center gap-1.5 text-[#5C3A21] text-xs font-semibold mb-1.5">
                <Ruler size={13} />
                尺寸 · 材质
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="px-2 py-1.5 rounded" style={{ background: '#E8D5B7' }}>
                  <div className="text-[#8B5A2B]">长 × 宽 × 高</div>
                  <div className="text-[#3A2410] font-semibold text-sm">
                    {meta.dimensions.length} × {meta.dimensions.width} × {meta.dimensions.height}
                    <span className="text-xs font-normal ml-0.5">cm</span>
                  </div>
                </div>
                <div className="px-2 py-1.5 rounded" style={{ background: '#E8D5B7' }}>
                  <div className="text-[#8B5A2B]">材质</div>
                  <div className="text-[#3A2410] font-semibold text-sm">{meta.material}</div>
                </div>
              </div>
            </div>

            {meta.mortiseTenon && (
              <div>
                <div className="flex items-center gap-1.5 text-[#5C3A21] text-xs font-semibold mb-1.5">
                  <Link2 size={13} />
                  榫卯连接
                </div>
                <button
                  className="w-full px-3 py-2 rounded text-sm text-left flex items-center justify-between transition-all hover:brightness-95"
                  style={{
                    background: 'linear-gradient(90deg, #B33A3A 0%, #8B2A2A 100%)',
                    color: '#F5EFE0'
                  }}
                  onClick={() => openMortise(meta.id)}
                >
                  <span style={{ fontFamily: '"Source Han Serif SC", "Noto Serif SC", serif' }}>
                    榫卯类型：{meta.mortiseTenon.type}
                  </span>
                  <span className="text-xs opacity-80">查看详情 →</span>
                </button>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
