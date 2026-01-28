'use client';

import React, { useCallback, useState } from 'react';
import {
  ReactFlow,
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  Connection,
  Edge,
  Node,
  BackgroundVariant,
  Panel,
} from '@xyflow/react';
import ColorNode from './ColorNode';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Plus, Trash2 } from 'lucide-react';

const nodeTypes = {
  colorNode: ColorNode,
};

const initialNodes: Node[] = [
  { id: '1', position: { x: 0, y: 0 }, data: { label: '开始', color: '#10b981' }, type: 'colorNode' },
  { id: '2', position: { x: 0, y: 150 }, data: { label: '处理', color: '#3b82f6' }, type: 'colorNode' },
];

const initialEdges: Edge[] = [
  { id: 'e1-2', source: '1', target: '2', animated: true },
];

export default function FlowCanvas() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [edgeType, setEdgeType] = useState('default');

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge({ ...params, type: edgeType, animated: true }, eds)),
    [setEdges, edgeType],
  );

  const addNode = useCallback(() => {
    const id = `${nodes.length + 1}`;
    const newNode: Node = {
      id,
      position: { x: Math.random() * 400, y: Math.random() * 400 },
      data: { 
        label: `节点 ${id}`, 
        color: '#' + Math.floor(Math.random()*16777215).toString(16) 
      },
      type: 'colorNode',
    };
    setNodes((nds) => nds.concat(newNode));
  }, [nodes, setNodes]);

  const clearCanvas = useCallback(() => {
    setNodes([]);
    setEdges([]);
  }, [setNodes, setEdges]);

  return (
    <div className="w-full h-[800px] border rounded-xl overflow-hidden shadow-sm bg-background">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        fitView
      >
        <Controls />
        <MiniMap zoomable pannable className="bg-background border-border" maskColor="rgba(0,0,0,0.1)" />
        <Background variant={BackgroundVariant.Dots} gap={12} size={1} />
        
        <Panel position="top-right">
           <Card className="w-64 shadow-lg backdrop-blur-sm bg-background/90">
             <CardHeader className="p-4 pb-2">
               <CardTitle className="text-sm font-medium">工具箱</CardTitle>
             </CardHeader>
             <CardContent className="p-4 pt-2 grid gap-4">
               <div className="grid gap-2">
                 <Button size="sm" onClick={addNode} className="w-full justify-start">
                   <Plus className="w-4 h-4 mr-2" /> 添加节点
                 </Button>
                 <Button size="sm" variant="outline" onClick={clearCanvas} className="w-full justify-start text-destructive hover:text-destructive hover:bg-destructive/10">
                   <Trash2 className="w-4 h-4 mr-2" /> 清空画布
                 </Button>
               </div>
               
               <Separator />
               
               <div className="grid gap-2">
                 <Label className="text-xs text-muted-foreground">连线类型</Label>
                 <Select value={edgeType} onValueChange={setEdgeType}>
                   <SelectTrigger className="h-8">
                     <SelectValue placeholder="选择类型" />
                   </SelectTrigger>
                   <SelectContent>
                     <SelectItem value="default">贝塞尔曲线（默认）</SelectItem>
                     <SelectItem value="straight">直线</SelectItem>
                     <SelectItem value="step">阶梯</SelectItem>
                     <SelectItem value="smoothstep">平滑阶梯</SelectItem>
                   </SelectContent>
                 </Select>
               </div>
             </CardContent>
           </Card>
        </Panel>

        <Panel position="bottom-center" className="bg-foreground text-background px-4 py-2 rounded-full text-sm opacity-80 pointer-events-none">
           交互式 React Flow 实验场
        </Panel>
      </ReactFlow>
    </div>
  );
}
