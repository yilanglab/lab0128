import React, { memo } from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';

const ColorNode = ({ data, isConnectable }: NodeProps) => {
  return (
    <div className="px-4 py-2 shadow-md rounded-md bg-white border-2 border-slate-200">
      <Handle
        type="target"
        position={Position.Top}
        isConnectable={isConnectable}
        className="w-3 h-3 bg-slate-400"
      />
      <div className="flex items-center">
        <div 
          className="rounded-full w-12 h-12 flex justify-center items-center text-xs font-bold text-white mr-2"
          style={{ backgroundColor: data.color as string || '#777' }}
        >
           {data.label as string}
        </div>
        <div>
          <div className="text-lg font-bold text-slate-900">{data.label as string}</div>
          <div className="text-slate-500 text-xs">自定义节点</div>
        </div>
      </div>
      <Handle
        type="source"
        position={Position.Bottom}
        isConnectable={isConnectable}
        className="w-3 h-3 bg-slate-400"
      />
    </div>
  );
};

export default memo(ColorNode);
