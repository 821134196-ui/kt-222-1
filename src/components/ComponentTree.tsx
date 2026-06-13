import { useState } from 'react';
import { ChevronRight, ChevronDown, Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { TreeNode } from '@/types';
import { useAppStore } from '@/store/useAppStore';

interface TreeNodeItemProps {
  node: TreeNode;
  depth: number;
}

function TreeNodeItem({ node, depth }: TreeNodeItemProps) {
  const [expanded, setExpanded] = useState(depth < 2);
  const selectedId = useAppStore((s) => s.selectedComponentId);
  const setSelected = useAppStore((s) => s.setSelectedComponent);
  const isSelected = selectedId === node.id;

  const hasChildren = node.children && node.children.length > 0;

  return (
    <div>
      <div
        className={`flex items-center gap-1 py-1.5 px-2 cursor-pointer transition-all duration-200 rounded-sm
          ${isSelected ? 'bg-[#B33A3A]/30 text-[#FFE066]' : 'text-[#F5EFE0] hover:bg-[#5C3A21]/60'}
        `}
        style={{ paddingLeft: `${depth * 16 + 8}px` }}
        onClick={() => {
          if (node.isGroup) {
            setExpanded(!expanded);
          } else {
            setSelected(node.id);
          }
        }}
      >
        {hasChildren ? (
          expanded ? (
            <ChevronDown size={14} className="text-[#B8935A] flex-shrink-0" />
          ) : (
            <ChevronRight size={14} className="text-[#B8935A] flex-shrink-0" />
          )
        ) : (
          <span className="w-3.5 flex-shrink-0" />
        )}
        {node.isGroup ? (
          <Layers size={14} className="text-[#B8935A] flex-shrink-0" />
        ) : (
          <span className="w-2 h-2 rounded-full bg-[#B33A3A] flex-shrink-0" />
        )}
        <span className="text-sm truncate" style={{ fontFamily: '"Source Han Serif SC", "Noto Serif SC", serif' }}>
          {node.name}
        </span>
      </div>
      <AnimatePresence>
        {hasChildren && expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            {node.children!.map((child) => (
              <TreeNodeItem key={child.id} node={child} depth={depth + 1} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

interface ComponentTreeProps {
  tree: TreeNode[];
}

export function ComponentTree({ tree }: ComponentTreeProps) {
  return (
    <div className="absolute top-4 left-4 bottom-24 w-64 rounded-lg overflow-hidden shadow-2xl z-10"
      style={{
        background: 'linear-gradient(180deg, #3A2410 0%, #2A1A0A 100%)',
        border: '1px solid #5C3A21',
        boxShadow: '0 4px 20px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.05)'
      }}
    >
      <div
        className="px-4 py-3 border-b"
        style={{
          background: 'linear-gradient(90deg, #5C3A21 0%, #4A2E18 100%)',
          borderColor: '#6B4A2E'
        }}
      >
        <h2
          className="text-[#F5EFE0] font-bold tracking-wider"
          style={{ fontFamily: '"Source Han Serif SC", "Noto Serif SC", serif', fontSize: '15px' }}
        >
          构件谱系
        </h2>
        <p className="text-[#B8935A] text-xs mt-0.5">点击构件查看详情</p>
      </div>
      <div className="p-2 overflow-y-auto h-[calc(100%-72px)] scrollbar-thin">
        {tree.map((node) => (
          <TreeNodeItem key={node.id} node={node} depth={0} />
        ))}
      </div>
    </div>
  );
}
