import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRightLeft, Zap } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { componentMetas } from '@/data/pavilion';

export function MortiseTenonModal() {
  const show = useAppStore((s) => s.showMortiseModal);
  const compId = useAppStore((s) => s.selectedMortiseComponent);
  const close = useAppStore((s) => s.closeMortiseModal);

  const meta = compId ? componentMetas[compId] : null;
  const mortise = meta?.mortiseTenon;

  return (
    <AnimatePresence>
      {show && meta && mortise && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50"
            style={{ background: 'rgba(0,0,0,0.7)' }}
            onClick={close}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-[560px] rounded-xl overflow-hidden"
            style={{
              background: 'linear-gradient(180deg, #F5EFE0 0%, #E8D8B8 100%)',
              border: '2px solid #8B5A2B',
              boxShadow: '0 20px 60px rgba(0,0,0,0.6)'
            }}
          >
            <div
              className="px-5 py-3 flex items-center justify-between"
              style={{ background: 'linear-gradient(90deg, #5C3A21, #8B5A2B)' }}
            >
              <div className="flex items-center gap-2">
                <ArrowRightLeft size={18} className="text-[#FFE066]" />
                <h2
                  className="text-[#F5EFE0] font-bold text-lg tracking-wider"
                  style={{ fontFamily: '"Source Han Serif SC", "Noto Serif SC", serif' }}
                >
                  {mortise.type} · 榫卯节点
                </h2>
              </div>
              <button
                className="text-[#F5EFE0] hover:text-white p-1 rounded hover:bg-[#B33A3A]/50 transition-colors"
                onClick={close}
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-5 space-y-5">
              <div className="flex gap-4">
                <div className="flex-1 rounded-lg p-4 text-center" style={{ background: '#E8D5B7', border: '1px solid #C8A878' }}>
                  <div className="text-[#8B5A2B] text-xs mb-1">主体构件</div>
                  <div className="text-[#3A2410] font-bold" style={{ fontFamily: '"Source Han Serif SC", "Noto Serif SC", serif' }}>
                    {meta.name}
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center"
                    style={{ background: 'linear-gradient(135deg, #B33A3A, #8B2A2A)' }}>
                    <ArrowRightLeft size={18} className="text-white" />
                  </div>
                </div>
                <div className="flex-1 rounded-lg p-4 text-center" style={{ background: '#E8D5B7', border: '1px solid #C8A878' }}>
                  <div className="text-[#8B5A2B] text-xs mb-1">连接构件</div>
                  <div className="text-[#3A2410] font-bold" style={{ fontFamily: '"Source Han Serif SC", "Noto Serif SC", serif' }}>
                    {mortise.connectedTo.map((id) => componentMetas[id]?.name || id).join('、')}
                  </div>
                </div>
              </div>

              <div className="rounded-lg p-4" style={{ background: '#FFF8EC', border: '1px dashed #B8935A' }}>
                <div className="flex items-center gap-2 mb-2">
                  <Zap size={16} className="text-[#B33A3A]" />
                  <span className="text-[#5C3A21] text-sm font-bold">受力说明（占位示意）</span>
                </div>
                <p className="text-[#5C3A21] text-sm leading-relaxed" style={{ fontFamily: '"Source Han Serif SC", "Noto Serif SC", serif' }}>
                  {mortise.type}为中国古建筑木结构典型榫卯形式。榫头插入卯口，通过摩擦力与挤压力传递竖向荷载与水平剪力，
                  同时允许一定的转动以适应木材变形和地震作用。节点处应力集中于榫颈位置，施工时需注意榫头留"半线"以防挤裂。
                </p>
                <div className="mt-3 flex gap-2">
                  <span className="px-2 py-1 text-xs rounded" style={{ background: '#D4B896', color: '#3A2410' }}>
                    竖向承载力 ★★★★☆
                  </span>
                  <span className="px-2 py-1 text-xs rounded" style={{ background: '#D4B896', color: '#3A2410' }}>
                    水平抗剪 ★★★☆☆
                  </span>
                  <span className="px-2 py-1 text-xs rounded" style={{ background: '#D4B896', color: '#3A2410' }}>
                    转动自由度 ★★★★☆
                  </span>
                </div>
              </div>

              <div className="h-40 rounded-lg flex items-center justify-center relative overflow-hidden"
                style={{ background: 'linear-gradient(135deg, #3A2410, #1A0F05)', border: '1px solid #5C3A21' }}>
                <div className="absolute inset-0 opacity-20" style={{
                  background: 'radial-gradient(circle at 50% 50%, #B8935A 0%, transparent 70%)'
                }} />
                <div className="text-center relative z-10">
                  <div className="text-[#FFE066] text-sm mb-1" style={{ fontFamily: '"Source Han Serif SC", "Noto Serif SC", serif' }}>
                    拆装示意动画（占位）
                  </div>
                  <div className="flex items-center justify-center gap-8 mt-2">
                    <div className="w-16 h-16 rounded" style={{ background: 'linear-gradient(135deg, #8B5A2B, #5C3A21)', transform: 'translateX(-10px) rotate(-5deg)' }}>
                      <div className="w-full h-full flex items-end justify-center pb-1">
                        <div className="w-3 h-6" style={{ background: '#3A2410', borderRadius: '2px 2px 0 0' }} />
                      </div>
                    </div>
                    <div className="text-[#B8935A] text-2xl">⇄</div>
                    <div className="w-16 h-16 rounded" style={{ background: 'linear-gradient(135deg, #8B5A2B, #5C3A21)', transform: 'translateX(10px) rotate(5deg)' }}>
                      <div className="w-full h-full flex items-start justify-center pt-1">
                        <div className="w-3 h-6" style={{ background: '#1A0F05', borderRadius: '0 0 2px 2px' }} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
